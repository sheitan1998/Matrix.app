import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { syncCatalogChunk } from "../../shared/nexusCatalog.ts";

const STATE_KEY = "nexus-catalog-sync";
const BOOTSTRAP_PAGES = 8;
const BACKGROUND_PAGES = 8;
const REFRESH_PAGES = 2;
const PAGE_SIZE = 48;

const toClient = (row) => ({
  id: row.id,
  external_id: row.external_id,
  slug: row.slug,
  title: row.title,
  description: row.description || "",
  instructions: row.instructions || "",
  url: row.url,
  thumb: row.thumb || "",
  category: row.category || "Casual",
  categories: row.categories || [],
  tags: row.tags || [],
  format: row.format || "landscape",
  compatibility: row.compatibility || "desktop",
  duration: row.duration || "long",
  difficulty: row.difficulty || "easy",
  width: row.width || 0,
  height: row.height || 0,
});

const escapeRegex = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function readState(base44) {
  try {
    const rows = await base44.asServiceRole.entities.GameCatalogCache.filter({ key: STATE_KEY }, null, 1);
    const row = Array.isArray(rows) ? rows[0] : rows?.items?.[0];
    if (!row) return { id: null, fetched_at: 0, sync_page: 1, complete: false, total: 0, stall_count: 0 };
    return {
      id: row.id,
      fetched_at: Date.parse(row.fetched_at) || 0,
      sync_page: Number(row.sync_page) || 1,
      complete: Boolean(row.complete),
      total: Number(row.total) || 0,
      stall_count: Number(row.stall_count) || 0,
    };
  } catch (error) {
    console.warn(`[gameCatalog] etat de synchronisation illisible: ${error?.message || error}`);
    return { id: null, fetched_at: 0, sync_page: 1, complete: false, total: 0, stall_count: 0 };
  }
}

async function saveState(base44, state) {
  try {
    const entities = base44.asServiceRole.entities.GameCatalogCache;
    const payload = {
      key: STATE_KEY,
      total: Number(state.total) || 0,
      source: "gamemonetize-feed",
      fetched_at: new Date(state.fetched_at || Date.now()).toISOString(),
      sync_page: Number(state.sync_page) || 1,
      complete: Boolean(state.complete),
      stall_count: Number(state.stall_count) || 0,
    };
    if (state.id) {
      await entities.update(state.id, payload);
      return state.id;
    }
    const created = await entities.create(payload);
    return created?.id || null;
  } catch (error) {
    console.warn(`[gameCatalog] etat de synchronisation non enregistre: ${error?.message || error}`);
    return state.id || null;
  }
}

/**
 * Récupère une tranche du flux puis enregistre la position suivante.
 * Le verrou (fetched_at) est posé avant l'appel réseau pour éviter
 * deux synchronisations simultanées.
 */
async function runSync(base44, pages, startPage, full = false) {
  const state = await readState(base44);
  const from = startPage || state.sync_page || 1;
  // Mode complet (passe mensuelle) : on enchaîne toutes les pages restantes,
  // y compris lors d'une nouvelle passe sur un catalogue déjà complet.
  const chunkSize = full ? pages : state.complete && !startPage ? Math.min(pages, REFRESH_PAGES) : pages;

  const lockId = await saveState(base44, {
    id: state.id,
    fetched_at: Date.now(),
    sync_page: from,
    complete: state.complete,
    total: state.total,
    stall_count: state.stall_count,
  });

  try {
    const result = await syncCatalogChunk(base44, { startPage: from, pages: chunkSize });
    const advanced = result.lastPage >= from;
    const stallCount = advanced ? 0 : (state.stall_count || 0) + 1;
    const total = await base44.asServiceRole.entities.NexusCatalogGame.count();
    const nextPage = result.complete ? 1 : result.lastPage + 1;
    await saveState(base44, {
      id: lockId || state.id,
      fetched_at: Date.now(),
      sync_page: nextPage,
      complete: result.complete,
      total,
      stall_count: stallCount,
    });
    console.log(`[gameCatalog] pages ${from}-${result.lastPage}: ${result.created} créés, ${result.updated} mis à jour, total ${total}`);
    return { ...result, advanced, stall_count: stallCount, next_page: nextPage, total };
  } catch (error) {
    console.error(`[gameCatalog] synchronisation interrompue: ${error?.message || error}`);
    const stallCount = (state.stall_count || 0) + 1;
    await saveState(base44, {
      id: lockId || state.id,
      fetched_at: Date.now(),
      sync_page: from,
      complete: state.complete,
      total: state.total,
      stall_count: stallCount,
    });
    return {
      fetched: 0, created: 0, updated: 0, lastPage: from - 1,
      complete: false, advanced: false, stall_count: stallCount, next_page: from,
    };
  }
}

export default async function (req) {
  try {
    const body = await req.json().catch(() => ({}));
    const base44 = createClientFromRequest(req);
    const action = body.action || "catalog";

    if (action === "game") {
      const slug = String(body.slug || "").trim();
      if (!slug) return Response.json({ error: "slug is required" }, { status: 400 });

      const page = await base44.asServiceRole.entities.NexusCatalogGame.filter({ slug }, { limit: 1 });
      const game = page?.items?.[0];
      if (!game) return Response.json({ error: "Not found" }, { status: 404 });

      const similarPage = await base44.asServiceRole.entities.NexusCatalogGame.filter(
        { category: game.category, slug: { $ne: slug } },
        { sort: "-sort_index", limit: 8 }
      );

      return Response.json({
        game: toClient(game),
        similar: (similarPage?.items || []).map(toClient),
      });
    }

    if (action === "sync") {
      // Synchronisation déclenchée par le workflow planifié (administrateur uniquement).
      const user = await base44.auth.me().catch((error) => (error.status === 401 ? null : Promise.reject(error)));
      if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
      if (user.role !== "admin") return Response.json({ error: "Forbidden" }, { status: 403 });

      // full = passe mensuelle : toutes les pages restantes, sans limite de rafraîchissement.
      const full = body.full === true;
      const maxPages = full ? 60 : 20;
      const pages = Math.min(Math.max(Number(body.pages) || BACKGROUND_PAGES, 1), maxPages);
      const result = await runSync(base44, pages, null, full);
      const total = await base44.asServiceRole.entities.NexusCatalogGame.count();
      return Response.json({ ok: Boolean(result), result, total });
    }

    if (action !== "catalog") return Response.json({ error: "Unknown action" }, { status: 400 });

    let stored = await base44.asServiceRole.entities.NexusCatalogGame.count();
    if (stored === 0) {
      // Premier appel : on remplit immédiatement une première tranche du catalogue.
      await runSync(base44, BOOTSTRAP_PAGES, 1);
      stored = await base44.asServiceRole.entities.NexusCatalogGame.count();
    }
    // Le rafraîchissement régulier est assuré uniquement par la synchronisation
    // mensuelle (workflow planifié) : plus aucune synchronisation à la visite.

    if (stored === 0) {
      return Response.json({ games: [], total: 0, has_more: false, next_cursor: null, error: "Catalogue indisponible" });
    }

    const query = { is_active: true };
    const category = String(body.category || "Tous");
    if (category && category !== "Tous") query.categories = { $in: [category] };
    if (body.format && body.format !== "all") query.format = String(body.format);
    if (body.compatibility && body.compatibility !== "all") query.compatibility = String(body.compatibility);
    if (body.duration && body.duration !== "all") query.duration = String(body.duration);
    if (body.difficulty && body.difficulty !== "all") query.difficulty = String(body.difficulty);

    const search = String(body.search || "").trim().slice(0, 60);
    if (search) {
      const rx = { $regex: escapeRegex(search), $options: "i" };
      query.$or = [{ title: rx }, { tags: rx }];
    }

    const sort = body.sort === "alpha" ? "title" : "sort_index";
    const limit = Math.min(Math.max(Number(body.limit) || PAGE_SIZE, 12), 96);
    const page = Math.max(Math.floor(Number(body.page) || 1), 1);
    const options = { sort, limit };
    if (body.cursor) options.cursor = String(body.cursor);

    // Pagination numérotée : le filtre positionnel accepte un décalage, ce qui
    // permet d'ouvrir directement n'importe quelle page sans rejouer les précédentes.
    const result = body.cursor
      ? await base44.asServiceRole.entities.NexusCatalogGame.filter(query, options)
      : page > 1
        ? await base44.asServiceRole.entities.NexusCatalogGame.filter(query, sort, limit, (page - 1) * limit)
        : await base44.asServiceRole.entities.NexusCatalogGame.filter(query, options);
    const items = Array.isArray(result) ? result : (result?.items || []);
    const total = await base44.asServiceRole.entities.NexusCatalogGame.count(query);
    const totalPages = Math.max(1, Math.ceil(total / limit));

    return Response.json({
      games: items.map(toClient),
      total,
      page,
      page_size: limit,
      total_pages: totalPages,
      stored_total: stored,
      has_more: page < totalPages,
      next_cursor: result?.next_cursor || null,
      updated_at: new Date().toISOString(),
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}