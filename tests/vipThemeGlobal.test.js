import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const css = read('src/index.css');

test('every wallpaper rule excludes the Boutique Matrix', () => {
  const selectors = css.match(/html\[[^{]*data-matrix-bg="image"\][^{]*\{/g) ?? [];
  assert.ok(selectors.length >= 4);
  for (const selector of selectors) {
    assert.match(selector, /:not\(\[data-matrix-shop\]\)/, selector);
  }
});

test('shop flags itself and restores the global theme on exit', () => {
  const shop = read('src/components/shop/ShopBackground.jsx');
  assert.match(shop, /setAttribute\("data-matrix-shop"/);
  assert.match(shop, /removeAttribute\("data-matrix-shop"\)/);
  assert.match(shop, /applyTheme\(loadPrefs\(\)\)/);
  assert.match(read('src/context/ThemeContext.jsx'), /inShop \? "none" : image/);
});

test('VIP pages use transparent roots and drop their own wallpapers', () => {
  assert.match(css, /\.vip-page:not\(#a\)/);
  assert.match(css, /\.vip-own-bg/);
  const pages = [
    'src/pages/MatrixAI.jsx',
    'src/pages/Progression.jsx',
    'src/pages/Notifications.jsx',
    'src/components/messaging/MessageOverlay.jsx',
    'src/components/video/ProjectEditor.jsx',
    'src/components/profile/ProfileContent.jsx',
    'src/pages/prospecteurs/Prospecteurs.jsx',
    'src/pages/prospecteurs/BestCreator.jsx',
    'src/pages/prospecteurs/RechercheJoueur.jsx',
  ];
  for (const page of pages) assert.match(read(page), /vip-page/, page);
  assert.match(read('src/pages/prospecteurs/BestCreator.jsx'), /vip-own-bg/);
  assert.match(read('src/pages/prospecteurs/Prospecteurs.jsx'), /vip-own-bg/);
});

test('ad edit modals are portaled and page roots never get a backdrop-filter', () => {
  const rule = css.match(/html\[data-matrix-bg="image"\]:not\(\[data-matrix-shop\]\) :is\(\s*\[style\*="rgba\(18, 9, 28"[\s\S]*?\{/)[0];
  assert.match(rule, /:not\(\.vip-page\)/);
  for (const file of ['CreateAdModal', 'CreateCreatorModal']) {
    const src = read(`src/components/prospecteurs/${file}.jsx`);
    assert.match(src, /createPortal\(/, file);
    assert.match(src, /data-matrix-modal/, file);
  }
});

test('Best Serveur and Best Creator profiles link to API/Webhook and guides', () => {
  const app = read('src/App.jsx');
  assert.match(app, /\/servers\/:slug\/api/);
  assert.match(app, /\/createur\/:slug\/api/);
  assert.match(read('src/pages/prospecteurs/ServerProfile.jsx'), /\/guides-serveurs/);
  assert.match(read('src/pages/prospecteurs/CreatorAdProfile.jsx'), /\/guides-createurs/);
});
