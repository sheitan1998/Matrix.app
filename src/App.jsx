import { Toaster } from "@/components/ui/toaster"
import { Toaster as SonnerToaster } from "sonner"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { useState, useEffect, lazy, Suspense } from 'react';
import PageLoader from '@/components/PageLoader';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import ParamRedirect from '@/components/ParamRedirect';
import RouteSEO from '@/components/seo/RouteSEO';
import MatrixPreloader from '@/components/preloader/MatrixPreloader';
import ImageAltEnforcer from '@/components/seo/ImageAltEnforcer';
import LanguageBridge from '@/components/profile/LanguageBridge';
import AuthGate from '@/components/AuthGate';
import ParentalGate from '@/components/parental/ParentalGate';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import Mfa from '@/pages/Mfa';
import OAuthCallback from '@/pages/OAuthCallback';
import OAuthConsent from '@/pages/OAuthConsent';
// Layout & app shell — eager (rendered immediately after auth)
import MainLayout from '@/components/layout/MainLayout';
import AppSidebarLayout from '@/components/layout/AppSidebarLayout';
import BottomTabs from '@/components/layout/BottomTabs';
import AnimatedRoutes from '@/components/layout/AnimatedRoutes';
import GlobalProfileButton from '@/components/profile/GlobalProfileButton';
import GlobalNotificationButton from '@/components/profile/GlobalNotificationButton';
import GlobalMessageButton from '@/components/messaging/GlobalMessageButton';
import TwitchLayout from '@/components/twitch/TwitchLayout';
import TutoGamingLayout from '@/components/tuto-gaming/TutoGamingLayout';
import { ProgressionProvider } from '@/context/ProgressionContext';
import { MiniPlayerProvider } from '@/context/MiniPlayerContext';
import { NotificationProvider } from '@/context/NotificationContext';
import { VoiceProvider } from '@/context/VoiceContext';
import { CallProvider } from '@/context/CallContext';
import PersistentVoicePanel from '@/components/community/PersistentVoicePanel';
import { usePresence } from '@/hooks/usePresence';
import { useSessionTracker } from '@/hooks/useSessionTracker';

// Pages — lazy-loaded (code-split per route for instant initial bundle)
const Playlists = lazy(() => import('@/pages/Playlists'));
const Landing = lazy(() => import('@/pages/Landing'));
const Home = lazy(() => import('@/pages/Home'));
const Trending = lazy(() => import('@/pages/Trending'));
const LiveHub = lazy(() => import('@/pages/LiveHub'));
const Subscriptions = lazy(() => import('@/pages/Subscriptions'));
const Category = lazy(() => import('@/pages/Category'));
const Search = lazy(() => import('@/pages/Search'));
const Watch = lazy(() => import('@/pages/Watch'));
const Live = lazy(() => import('@/pages/Live'));
const Channel = lazy(() => import('@/pages/Channel'));
const TrixStore = lazy(() => import('@/pages/TrixStore'));
const Upload = lazy(() => import('@/pages/Upload'));
const StudioSetup = lazy(() => import('@/pages/StudioSetup'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Community = lazy(() => import('@/pages/community/Community'));
const Shorts = lazy(() => import('@/pages/Shorts'));
const Marketplace = lazy(() => import('@/pages/marketplace/Marketplace'));
const MarketHome = lazy(() => import('@/pages/marketplace/MarketHome'));
const MarketSubscription = lazy(() => import('@/pages/marketplace/MarketSubscription'));
const ListingDetail = lazy(() => import('@/pages/marketplace/ListingDetail'));
const NexusGame = lazy(() => import('@/pages/NexusGame'));
const NexusGameDetail = lazy(() => import('@/pages/nexus/NexusGameDetail'));
const Prospecteurs = lazy(() => import('@/pages/prospecteurs/Prospecteurs'));
const BestCreator = lazy(() => import('@/pages/prospecteurs/BestCreator'));
const CategoryServers = lazy(() => import('@/pages/prospecteurs/CategoryServers'));
const ServerGuides = lazy(() => import('@/pages/prospecteurs/ServerGuides'));
const ServerGuideDetail = lazy(() => import('@/pages/prospecteurs/ServerGuideDetail'));
const CreatorGuides = lazy(() => import('@/pages/prospecteurs/CreatorGuides'));
const CreatorGuideDetail = lazy(() => import('@/pages/prospecteurs/CreatorGuideDetail'));
const ServerProfile = lazy(() => import('@/pages/prospecteurs/ServerProfile'));
const CommunitySubscription = lazy(() => import('@/pages/community/CommunitySubscription'));
const Wallet = lazy(() => import('@/pages/Wallet'));
const CaseOpening = lazy(() => import('@/pages/CaseOpening'));
const VideoStudio = lazy(() => import('@/pages/VideoStudio'));
const Progression = lazy(() => import('@/pages/Progression'));
const Notifications = lazy(() => import('@/pages/Notifications'));
const Outils = lazy(() => import('@/pages/Outils'));
const MonProfil = lazy(() => import('@/pages/MonProfil'));
const BoutiqueMatrix = lazy(() => import('@/pages/BoutiqueMatrix'));
const AffiliateDashboard = lazy(() => import('@/pages/AffiliateDashboard'));
const BoutiqueNexus = lazy(() => import('@/pages/BoutiqueNexus'));
const NexusInvite = lazy(() => import('@/pages/NexusInvite'));
const CreatorProfile = lazy(() => import('@/pages/CreatorProfile'));
const AdminPanel = lazy(() => import('@/pages/AdminPanel'));
const LiveBotRoute = lazy(() => import('@/pages/live/LiveBotRoute'));
const MatrixAI = lazy(() => import('@/pages/MatrixAI'));
const RechercheJoueur = lazy(() => import('@/pages/prospecteurs/RechercheJoueur'));
const CreatorSearch = lazy(() => import('@/pages/prospecteurs/CreatorSearch'));
const CreatorDetail = lazy(() => import('@/pages/prospecteurs/CreatorDetail'));
const CreatorAdProfile = lazy(() => import('@/pages/prospecteurs/CreatorAdProfile'));
const ServerApiPage = lazy(() => import('@/pages/prospecteurs/ServerApiPage'));
const CreatorApiPage = lazy(() => import('@/pages/prospecteurs/CreatorApiPage'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const TutoGamingHub = lazy(() => import('@/pages/tuto-gaming/TutoGamingHub'));
const OpenGameDetail = lazy(() => import('@/pages/tuto-gaming/OpenGameDetail'));
const GameDetailPage = lazy(() => import('@/pages/tuto-gaming/GameDetailPage'));
const QuestDetailPage = lazy(() => import('@/pages/tuto-gaming/QuestDetailPage'));
const WikiEntryDetailPage = lazy(() => import('@/pages/tuto-gaming/WikiEntryDetailPage'));
const FarmingSimulator25 = lazy(() => import('@/pages/tuto-gaming/FarmingSimulator25'));
const FarmingSimCategory = lazy(() => import('@/pages/tuto-gaming/FarmingSimCategory'));
const FarmingMods = lazy(() => import('@/pages/tuto-gaming/FarmingMods'));
const Minecraft = lazy(() => import('@/pages/tuto-gaming/Minecraft'));
const FortniteMaps = lazy(() => import('@/pages/tuto-gaming/FortniteMaps'));
const FarmingModPage = lazy(() => import('@/pages/entity/FarmingModPage'));
const FortniteCosmeticPage = lazy(() => import('@/pages/entity/FortniteCosmeticPage'));
const FortniteMapPage = lazy(() => import('@/pages/entity/FortniteMapPage'));
const RocketLeagueItemPage = lazy(() => import('@/pages/entity/RocketLeagueItemPage'));
const FortniteShop = lazy(() => import('@/pages/fortnite/FortniteShop'));
const FortniteCosmetics = lazy(() => import('@/pages/fortnite/FortniteCosmetics'));
const FortniteStats = lazy(() => import('@/pages/fortnite/FortniteStats'));
const Dofus = lazy(() => import('@/pages/tuto-gaming/Dofus'));
const DofusQuestListingPage = lazy(() => import('@/pages/tuto-gaming/DofusQuestListingPage'));
const DofusQuestListingDetail = lazy(() => import('@/pages/tuto-gaming/DofusQuestListingDetail'));
const DofusItemDetail = lazy(() => import('@/pages/tuto-gaming/DofusItemDetail'));
const DofusSectionPage = lazy(() => import('@/pages/tuto-gaming/DofusSectionPage'));
const DofusMonsterDetail = lazy(() => import('@/pages/tuto-gaming/DofusMonsterDetail'));
const DofusSetDetail = lazy(() => import('@/pages/tuto-gaming/DofusSetDetail'));
const DofusHavenbagDetail = lazy(() => import('@/pages/tuto-gaming/DofusHavenbagDetail'));
const DonjonDropSimulation = lazy(() => import('@/pages/tuto-gaming/DonjonDropSimulation'));
const GTA6 = lazy(() => import('@/pages/tuto-gaming/GTA6'));
const GTA6CategoryPage = lazy(() => import('@/pages/tuto-gaming/GTA6CategoryPage'));
const GTA6ItemPage = lazy(() => import('@/pages/tuto-gaming/GTA6ItemPage'));
const Rust = lazy(() => import('@/pages/tuto-gaming/Rust'));
const Valheim = lazy(() => import('@/pages/tuto-gaming/Valheim'));
const Valorant = lazy(() => import('@/pages/tuto-gaming/Valorant'));
const RocketLeague = lazy(() => import('@/pages/tuto-gaming/RocketLeague'));
const DynamicPage = lazy(() => import('@/pages/DynamicPage'));
const TwitchHome = lazy(() => import('@/pages/twitch/TwitchHome'));
const TwitchWatch = lazy(() => import('@/pages/twitch/TwitchWatch'));
const TwitchSearch = lazy(() => import('@/pages/twitch/TwitchSearch'));
const TwitchCategoryPage = lazy(() => import('@/pages/twitch/TwitchCategoryPage'));
const TwitchCallback = lazy(() => import('@/pages/twitch/TwitchCallback'));
const TwitchChannelPage = lazy(() => import('@/pages/twitch/TwitchChannelPage'));

function LegacyRedirect({ to }) {
  const params = useParams();
  const target = to.replace(/:(\w+)/g, (_, key) => encodeURIComponent(params[key] || ''));
  return <Navigate to={target} replace />;
}
function CanonicalFarmingRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/farming${search}`} replace />;
}

function NexusGameRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/nexus-game${search}`} replace />;
}

// Updater — eager (runs on startup)
import UpdateModal from '@/components/UpdateModal';
import { checkForUpdates } from '@/lib/updater';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings } = useAuth();
  const [updateInfo, setUpdateInfo] = useState(null);
  usePresence();
  useSessionTracker();

  // Setup automatic update checking
  useEffect(() => {
    const checkUpdates = async () => {
      try {
        const update = await checkForUpdates();
        if (update?.available) {
          console.log("Mise à jour disponible:", update);
          setUpdateInfo(update);
        }
      } catch (error) {
        console.error("Erreur lors de la vérification des mises à jour:", error);
      }
    };

    // Vérifier les mises à jour au démarrage
    checkUpdates();

    // Puis vérifier toutes les heures
    const intervalId = setInterval(checkUpdates, 60 * 60 * 1000);
    return () => clearInterval(intervalId);
  }, []);

  if (isLoadingPublicSettings || isLoadingAuth) {
    // Squelette statique léger : la structure apparaît immédiatement, sans blocage.
    return <PageLoader />;
  }

  return (
    <>
      <RouteSEO />
      <ImageAltEnforcer />
      <LanguageBridge />
      <ProgressionProvider>
      <NotificationProvider>
      <MiniPlayerProvider>
      <VoiceProvider>
      <CallProvider>
      <AnimatedRoutes>
      <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/mfa" element={<Mfa />} />
        <Route path="/oauth/callback" element={<OAuthCallback />} />
        <Route path="/oauth" element={<Navigate to="/oauth/callback" replace />} />
        <Route path="/oauth/consent" element={<OAuthConsent />} />
        <Route path="/nexus/invite/:code" element={<NexusInvite />} />
        {/* Espace enfant : rendu par ParentalGate quand le profil enfant est actif */}
        <Route path="/enfant/*" element={<Navigate to="/" replace />} />
        {/* 301 redirects — old URLs → new URLs */}
        <Route path="/prospecteurs" element={<Navigate to="/best-serveurs" replace />} />
        <Route path="/prospecteurs/category/:slug" element={<ParamRedirect to="/best-serveurs/category" param="slug" />} />
        <Route path="/community" element={<Navigate to="/nexus" replace />} />
        <Route path="/tuto-gaming/fortnite" element={<Navigate to="/fortnite-maps" replace />} />
        <Route path="/fortnite" element={<Navigate to="/fortnite-maps" replace />} />
        {/* New routes */}
        <Route path="/fortnite-map" element={<Navigate to="/fortnite-maps" replace />} />
        <Route path="/creator/:username" element={<CreatorProfile />} />
        <Route path="/page/:slug" element={<DynamicPage />} />
        <Route path="/" element={<Landing />} />
        <Route element={<TutoGamingLayout />}>
          <Route path="/farming" element={<FarmingSimulator25 />} />
          <Route path="/fortnite-maps" element={<FortniteMaps />} />
          <Route path="/fortnite-maps/:mapCode" element={<LegacyRedirect to="/tuto-gaming/fortnite/maps/:mapCode" />} />
          <Route path="/fortnite-shop" element={<FortniteShop />} />
          <Route path="/fortnite-cosmetics" element={<FortniteCosmetics />} />
          <Route path="/fortnite-cosmetics/:cosmeticId" element={<LegacyRedirect to="/tuto-gaming/fortnite/cosmetiques/:cosmeticId" />} />
          <Route path="/fortnite-stats" element={<FortniteStats />} />
          <Route path="/dofus" element={<Dofus />} />
          <Route path="/dofus/items/:slugId" element={<DofusItemDetail />} />
          <Route path="/dofus/quetes" element={<DofusQuestListingPage />} />
          <Route path="/dofus/quetes/:slug" element={<DofusQuestListingDetail />} />
          <Route path="/dofus/quete/:slug" element={<DofusQuestListingDetail />} />
          <Route path="/dofus/succes/:slug" element={<DofusQuestListingDetail />} />
          <Route path="/dofus/succes" element={<DofusSectionPage section="achievements" />} />
          <Route path="/dofus/challenges" element={<DofusSectionPage section="challenges" />} />
          <Route path="/dofus/havresac" element={<DofusSectionPage section="havenbag" />} />
          <Route path="/dofus/havresac/:slug" element={<DofusHavenbagDetail />} />
          <Route path="/dofus/monstres" element={<Navigate to="/dofus?tab=catalogue&category=monsters" replace />} />
          <Route path="/dofus/monstres/:slug" element={<DofusMonsterDetail />} />
          <Route path="/dofus/panoplies" element={<Navigate to="/dofus?tab=catalogue&category=sets" replace />} />
          <Route path="/dofus/panoplies/:slug" element={<DofusSetDetail />} />
          <Route path="/tuto-gaming/dofus/monstres/:slug" element={<ParamRedirect to="/dofus/monstres" />} />
          <Route path="/tuto-gaming/dofus/panoplies/:slug" element={<ParamRedirect to="/dofus/panoplies" />} />
          <Route path="/tuto-gaming/dofus/havre-sac/:slug" element={<ParamRedirect to="/dofus/havresac" />} />
          <Route path="/tuto-gaming/dofus/havresac/:slug" element={<ParamRedirect to="/dofus/havresac" />} />
          <Route path="/dofus/quetes-par-succes" element={<Navigate to="/dofus/quetes" replace />} />
          <Route path="/dofus/quetes-par-succes/:slug" element={<DofusQuestListingDetail />} />
          <Route path="/dofus/donjon-drop" element={<DonjonDropSimulation />} />
          <Route path="/dofus/donjon-drop/:slug/simuler" element={<DonjonDropSimulation />} />
          <Route path="/dofus/donjon-drop/:slug" element={<DonjonDropSimulation />} />
          <Route path="/dofus/simulateur" element={<Navigate to="/dofus?tab=simulation" replace />} />
          <Route path="/rocket-league" element={<RocketLeague />} />
          <Route path="/tuto-gaming/dofus" element={<Navigate to="/dofus" replace />} />
          <Route path="/tuto-gaming/rocket-league" element={<Navigate to="/rocket-league" replace />} />
          <Route path="/tuto-gaming" element={<TutoGamingHub />} />
          <Route path="/jeu/:slug" element={<OpenGameDetail />} />
          <Route path="/minecraft" element={<Minecraft />} />
          <Route path="/farming-simulator/mods/:modSlug" element={<FarmingModPage />} />
          <Route path="/tuto-gaming/fortnite/cosmetiques/:cosmeticId" element={<FortniteCosmeticPage />} />
          <Route path="/tuto-gaming/fortnite/maps/:mapCode" element={<FortniteMapPage />} />
          <Route path="/tuto-gaming/rocket-league/items/:itemSlug" element={<RocketLeagueItemPage />} />
          <Route path="/tuto-gaming/:gameSlug" element={<GameDetailPage />} />
          <Route path="/tuto-gaming/:gameSlug/quest/:questId" element={<QuestDetailPage />} />
          <Route path="/tuto-gaming/:gameSlug/wiki/:entryId" element={<WikiEntryDetailPage />} />
          <Route path="/tuto-gaming/farming-simulator-25" element={<CanonicalFarmingRedirect />} />
          <Route path="/tuto-gaming/farming-simulator-25/mods" element={<FarmingMods />} />
          <Route path="/tuto-gaming/farming-simulator-25/:categoryId" element={<FarmingSimCategory />} />
          <Route path="/gta-6" element={<GTA6 />} />
          <Route path="/gta-6/:category" element={<GTA6CategoryPage />} />
          <Route path="/gta-6/:category/:itemId" element={<GTA6ItemPage />} />
          <Route path="/rust" element={<Rust />} />
          <Route path="/valheim" element={<Valheim />} />
          <Route path="/valorant" element={<Valorant />} />
        </Route>
        {/* Matrix AI : lecture libre pour les visiteurs, l'envoi exige une connexion */}
        <Route element={<AppSidebarLayout />}>
          <Route path="/matrix-ai" element={<MatrixAI />} />
          <Route path="/best-serveurs" element={<Prospecteurs />} />
          <Route path="/best-creator" element={<BestCreator />} />
          <Route path="/best-serveurs/category/:slug" element={<CategoryServers />} />
          <Route path="/guides-serveurs" element={<ServerGuides />} />
          <Route path="/guides-serveurs/:slug" element={<ServerGuideDetail />} />
          <Route path="/guides-createurs" element={<CreatorGuides />} />
          <Route path="/guides-createurs/:slug" element={<CreatorGuideDetail />} />
          <Route path="/best-creator/guides" element={<Navigate to="/guides-createurs" replace />} />
          <Route path="/best-serveurs/guides" element={<Navigate to="/guides-serveurs" replace />} />
          <Route path="/servers/:slug" element={<ServerProfile />} />
          <Route path="/servers/:slug/api" element={<ServerApiPage />} />
          <Route path="/createur/:slug" element={<CreatorAdProfile />} />
          <Route path="/createur/:slug/api" element={<CreatorApiPage />} />
          {/* Consultation libre sans connexion */}
          <Route path="/video-studio" element={<VideoStudio />} />
          <Route path="/nexus-game" element={<NexusGame />} />
          <Route path="/nexus-game/:gameSlug" element={<NexusGameDetail />} />
          <Route path="/casino" element={<NexusGameRedirect />} />
          <Route path="/roulette" element={<Navigate to="/nexus-game?game=roulette" replace />} />
          <Route path="/outils" element={<Outils />} />
          <Route path="/boutique-matrix" element={<BoutiqueMatrix />} />
        </Route>
        <Route element={<ProtectedRoute unauthenticatedElement={<AuthGate />} />}>
          <Route path="/nexus" element={<Community />} />
          <Route path="/auth/twitch/callback" element={<TwitchCallback />} />
          <Route path="/profile" element={<Navigate to="/mon-profil" replace />} />
          {/* App pages with Sidebar */}
          <Route element={<AppSidebarLayout />}>
            <Route path="/shorts" element={<Shorts />} />
            <Route path="/market" element={<MarketHome />} />
            <Route path="/market/browse" element={<Marketplace />} />
            <Route path="/market/subscription" element={<MarketSubscription />} />
            <Route path="/market/:id" element={<ListingDetail />} />
            <Route path="/community/subscription" element={<CommunitySubscription />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/case-opening" element={<CaseOpening />} />
            <Route path="/trix-store" element={<TrixStore />} />
            <Route path="/playlists" element={<Playlists />} />
            <Route path="/progression" element={<Progression />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/live-bot" element={<LiveBotRoute />} />
            <Route path="/mon-profil" element={<MonProfil />} />
            <Route path="/boutique-nexus" element={<BoutiqueNexus />} />
            <Route path="/affiliate" element={<AffiliateDashboard />} />
            <Route path="/recherche-joueur" element={<RechercheJoueur />} />
            <Route path="/recherche-createur" element={<CreatorSearch />} />
            <Route path="/profil-createur/:id" element={<CreatorDetail />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Route>
          {/* Twitch — sidebar hidden on watch pages (fullscreen) */}
          <Route element={<TwitchLayout />}>
            <Route path="/twitch" element={<TwitchHome />} />
            <Route path="/twitch/search" element={<TwitchSearch />} />
            <Route path="/twitch/category/:gameId" element={<TwitchCategoryPage />} />
            <Route path="/twitch/watch/:channelLogin" element={<TwitchWatch />} />
            <Route path="/twitch/channel/:login" element={<TwitchChannelPage />} />
          </Route>
          {/* Streaming — sidebar hidden on watch pages (fullscreen) */}
          <Route element={<MainLayout />}>
            <Route path="/stream" element={<Home />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/live" element={<LiveHub />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
            <Route path="/category/:slug" element={<Category />} />
            <Route path="/search" element={<Search />} />
            <Route path="/watch/:id" element={<Watch />} />
            <Route path="/live/:id" element={<Live />} />
            <Route path="/channel/:id" element={<Channel />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/studio" element={<StudioSetup />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      </Suspense>
      </AnimatedRoutes>
      <GlobalProfileButton />
      <GlobalNotificationButton />
      <GlobalMessageButton />
      <BottomTabs />
      <PersistentVoicePanel />
      </CallProvider>
      </VoiceProvider>
      </MiniPlayerProvider>
      </NotificationProvider>
      </ProgressionProvider>

      {/* Update Modal - affiche une modale quand une mise à jour est disponible */}
      {updateInfo && (
        <UpdateModal
          update={updateInfo}
          onClose={() => setUpdateInfo(null)}
          onInstalled={() => {
            // Fermer la modale après installation (redémarrage automatique)
            setUpdateInfo(null);
          }}
        />
      )}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ParentalGate>
            <AuthenticatedApp />
          </ParentalGate>
        </Router>
        <MatrixPreloader />
        <Toaster />
        <SonnerToaster theme="dark" position="bottom-right" richColors />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App