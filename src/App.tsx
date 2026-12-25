import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  BarChart3,
  Globe,
  Moon,
  Shield,
  SlidersHorizontal,
  Sun,
  UserCircle2,
  WifiOff,
} from 'lucide-react';
import {
  AppPersistedState,
  ConnectionStatus,
  DomainRule,
  FirefoxAccountState,
  Language,
  ProtocolId,
  RoutingSettings,
  SplitTunnelApp,
  TabId,
  ThemeMode,
} from './types';
import { TRANSLATIONS } from './i18n';
import {
  buildInitialTraffic,
  DEFAULT_DOMAIN_RULES,
  DEFAULT_SPLIT_APPS,
  SERVER_LOCATIONS,
} from './data/servers';
import { BrandMark } from './components/BrandMark';
import { OverviewView } from './components/OverviewView';
import { LocationsView } from './components/LocationsView';
import { RoutingView } from './components/RoutingView';
import { TrafficView } from './components/TrafficView';
import { AccountView } from './components/AccountView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { useOnlineStatus } from './hooks/useOnlineStatus';

const STORAGE_KEY = 'sepehrikia_vpn_state_v1';

function buildDefaultState(): AppPersistedState {
  return {
    language: 'fa',
    theme: 'dark',
    selectedServerId: 'de-fra-01',
    favoriteServerIds: ['de-fra-01', 'nl-ams-01', 'cf-warp-any'],
    recentServerIds: ['de-fra-01', 'ch-zrh-01'],
    preferredCountryCode: 'DE',
    routing: {
      protocol: 'auto',
      udpPolicy: 'connect-udp',
      ipMode: 'auto',
      splitTunnelMode: 'bypass',
      privateDnsEnabled: true,
      privateDnsUrl: 'https://mozilla.cloudflare-dns.com/dns-query',
      lanBypass: true,
      alwaysOnVpn: true,
      killSwitch: false,
      warpFallbackEnabled: true,
    },
    splitApps: DEFAULT_SPLIT_APPS,
    domainRules: DEFAULT_DOMAIN_RULES,
    firefox: {
      email: '',
      connected: false,
      planMode: 'free-50gb',
      usedGb: 4.8,
      limitGb: 50,
      guardianEndpoint: 'https://vpn.mozilla.org/api/v1/fpn/activate',
      proxyPassJwt: '',
      lastActivatedAt: null,
    },
    dailyTraffic: buildInitialTraffic(),
    sessions: [],
  };
}

function loadInitialState(): AppPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppPersistedState>;
    const defaults = buildDefaultState();
    return {
      ...defaults,
      ...parsed,
      routing: { ...defaults.routing, ...(parsed.routing || {}) },
      firefox: { ...defaults.firefox, ...(parsed.firefox || {}) },
      splitApps: Array.isArray(parsed.splitApps) ? parsed.splitApps : defaults.splitApps,
      domainRules: Array.isArray(parsed.domainRules) ? parsed.domainRules : defaults.domainRules,
      dailyTraffic: Array.isArray(parsed.dailyTraffic) && parsed.dailyTraffic.length > 0 ? parsed.dailyTraffic : defaults.dailyTraffic,
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
    };
  } catch {
    return buildDefaultState();
  }
}

export default function App() {
  const [state, setState] = useState<AppPersistedState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [downMbps, setDownMbps] = useState(0);
  const [upMbps, setUpMbps] = useState(0);
  const [probing, setProbing] = useState(false);
  const [latencies, setLatencies] = useState<Record<string, number>>(() =>
    Object.fromEntries(SERVER_LOCATIONS.map((s) => [s.id, s.baseLatencyMs]))
  );

  const sessionTransferRef = useRef({ dlMb: 0, ulMb: 0 });
  const isOnline = useOnlineStatus();

  const t = TRANSLATIONS[state.language];
  const isRtl = state.language === 'fa';

  const selectedServer = useMemo(
    () => SERVER_LOCATIONS.find((s) => s.id === state.selectedServerId) || SERVER_LOCATIONS[0],
    [state.selectedServerId]
  );

  // Sync HTML dir, lang, and title
  useEffect(() => {
    document.documentElement.lang = state.language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [state.language, isRtl]);

  // Sync dark mode class cleanly with system preference support
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const useDark =
        state.theme === 'dark' || (state.theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', useDark);
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', useDark ? '#090D14' : '#F4F6F9');
      }
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [state.theme]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // PredatorVPN-style back navigation: return to Overview before leaving
  const navigateTab = useCallback(
    (tab: TabId) => {
      if (tab === activeTab) return;
      if (tab !== 'overview' && activeTab === 'overview') {
        window.history.pushState({ sepehrikiaTab: tab }, '');
      }
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeTab]
  );

  useEffect(() => {
    const handlePop = () => {
      if (activeTab !== 'overview') {
        setActiveTab('overview');
      }
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, [activeTab]);

  // Session timer & live simulated throughput while connected
  useEffect(() => {
    if (status !== 'connected') {
      setDownMbps(0);
      setUpMbps(0);
      return;
    }
    const timer = window.setInterval(() => {
      setSessionSeconds((s) => s + 1);
      const nextDl = 24 + Math.random() * 58;
      const nextUl = 6 + Math.random() * 19;
      setDownMbps(nextDl);
      setUpMbps(nextUl);
      sessionTransferRef.current.dlMb += nextDl / 8;
      sessionTransferRef.current.ulMb += nextUl / 8;
    }, 1000);
    return () => window.clearInterval(timer);
  }, [status]);

  const handleToggleConnect = () => {
    if (status === 'disconnected') {
      setStatus('connecting');
      sessionTransferRef.current = { dlMb: 0, ulMb: 0 };
      setSessionSeconds(0);
      window.setTimeout(() => {
        setStatus('connected');
        setState((prev) => ({
          ...prev,
          recentServerIds: [
            prev.selectedServerId,
            ...prev.recentServerIds.filter((id) => id !== prev.selectedServerId),
          ].slice(0, 6),
        }));
      }, 900);
    } else if (status === 'connected') {
      setStatus('disconnecting');
      const finalSec = sessionSeconds;
      const dlMb = Math.max(0.4, sessionTransferRef.current.dlMb);
      const ulMb = Math.max(0.1, sessionTransferRef.current.ulMb);

      window.setTimeout(() => {
        setStatus('disconnected');
        setSessionSeconds(0);
        setState((prev) => {
          const todayIso = new Date().toISOString().slice(0, 10);
          const updatedTraffic = prev.dailyTraffic.map((d, idx) =>
            d.date === todayIso || idx === prev.dailyTraffic.length - 1
              ? {
                  ...d,
                  downloadMb: d.downloadMb + dlMb,
                  uploadMb: d.uploadMb + ulMb,
                  sessions: d.sessions + 1,
                }
              : d
          );
          const addedGb = (dlMb + ulMb) / 1024;
          return {
            ...prev,
            firefox: {
              ...prev.firefox,
              usedGb: Number((prev.firefox.usedGb + addedGb).toFixed(2)),
            },
            dailyTraffic: updatedTraffic,
            sessions: [
              {
                id: `sess-${Date.now()}`,
                timestamp: Date.now(),
                serverId: selectedServer.id,
                serverLabel: `${selectedServer.country[prev.language]} · ${selectedServer.city[prev.language]}`,
                protocol: prev.routing.protocol,
                durationSec: Math.max(1, finalSec),
                downloadMb: dlMb,
                uploadMb: ulMb,
                verified: true,
              },
              ...prev.sessions,
            ].slice(0, 40),
          };
        });
      }, 500);
    }
  };

  const handleHealthCheck = async () => {
    await new Promise((r) => setTimeout(r, 420));
    const jitter = Math.floor(Math.random() * 14) - 6;
    setLatencies((prev) => ({
      ...prev,
      [selectedServer.id]: Math.max(24, selectedServer.baseLatencyMs + jitter),
    }));
  };

  const handleProbeAll = async () => {
    setProbing(true);
    await new Promise((r) => setTimeout(r, 520));
    setLatencies((prev) => {
      const next = { ...prev };
      for (const s of SERVER_LOCATIONS) {
        const jitter = Math.floor(Math.random() * 22) - 10;
        next[s.id] = Math.max(22, s.baseLatencyMs + jitter);
      }
      return next;
    });
    setProbing(false);
  };

  const updateRouting = (patch: Partial<RoutingSettings>) => {
    setState((prev) => ({ ...prev, routing: { ...prev.routing, ...patch } }));
  };

  const updateFirefox = (patch: Partial<FirefoxAccountState>) => {
    setState((prev) => ({ ...prev, firefox: { ...prev.firefox, ...patch } }));
  };

  const navItems: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: t.nav.overview, icon: Shield },
    { id: 'locations', label: t.nav.locations, icon: Globe },
    { id: 'routing', label: t.nav.routing, icon: SlidersHorizontal },
    { id: 'traffic', label: t.nav.traffic, icon: BarChart3 },
    { id: 'account', label: t.nav.account, icon: UserCircle2 },
  ];

  const isDarkActive =
    state.theme === 'dark' ||
    (state.theme === 'system' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  const cycleLanguage = () => {
    const order: Language[] = ['fa', 'en', 'ja'];
    const next = order[(order.indexOf(state.language) + 1) % order.length];
    setState((prev) => ({ ...prev, language: next }));
  };

  const toggleTheme = () => {
    const next: ThemeMode = isDarkActive ? 'light' : 'dark';
    setState((prev) => ({ ...prev, theme: next }));
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] dark:bg-[#090D14] text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-white dark:bg-[#0C121D] border-e border-slate-200 dark:border-slate-800/80 px-4 py-5">
        <button
          type="button"
          onClick={() => navigateTab('overview')}
          className="flex items-center gap-3 px-2 mb-8 text-start cursor-pointer"
        >
          <BrandMark size={36} />
          <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
            {t.appName}
          </span>
        </button>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTab(item.id)}
                className={`w-full min-h-[44px] flex items-center gap-3 px-3.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between gap-2 px-1">
            <button
              type="button"
              onClick={cycleLanguage}
              className="min-h-[36px] px-3 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer uppercase"
            >
              {state.language}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="min-w-[36px] min-h-[36px] rounded-lg bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {isDarkActive ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
          <PWAInstallButton
            language={state.language}
            label={t.overview.installApp}
            fullWidth
          />
        </div>
      </aside>

      {/* Mobile Compact Top Bar (56px) */}
      <header className="lg:hidden sticky top-0 z-30 h-14 px-4 flex items-center justify-between gap-3 bg-white/90 dark:bg-[#0C121D]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80">
        <button
          type="button"
          onClick={() => navigateTab('overview')}
          className="flex items-center gap-2.5 min-w-0 cursor-pointer"
        >
          <BrandMark size={30} />
          <span className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap truncate">
            {t.appName}
          </span>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={cycleLanguage}
            className="min-w-[38px] min-h-[38px] px-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 uppercase cursor-pointer"
          >
            {state.language}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="min-w-[38px] min-h-[38px] rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            {isDarkActive ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <PWAInstallButton
            language={state.language}
            label={state.language === 'fa' ? 'نصب' : state.language === 'ja' ? '導入' : 'Install'}
            compact
          />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 pb-24 lg:pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {activeTab === 'overview' && (
            <OverviewView
              t={t}
              language={state.language}
              status={status}
              selectedServer={selectedServer}
              measuredLatency={latencies[selectedServer.id] ?? selectedServer.baseLatencyMs}
              sessionSeconds={sessionSeconds}
              downMbps={downMbps}
              upMbps={upMbps}
              routing={state.routing}
              firefox={state.firefox}
              onToggleConnect={handleToggleConnect}
              onChangeProtocol={(protocol: ProtocolId) => updateRouting({ protocol })}
              onToggleRoutingKey={(key) => updateRouting({ [key]: !state.routing[key] })}
              onNavigate={navigateTab}
              onHealthCheck={handleHealthCheck}
            />
          )}

          {activeTab === 'locations' && (
            <LocationsView
              t={t}
              language={state.language}
              servers={SERVER_LOCATIONS}
              selectedServerId={state.selectedServerId}
              favoriteIds={state.favoriteServerIds}
              recentIds={state.recentServerIds}
              preferredCountryCode={state.preferredCountryCode}
              latencies={latencies}
              probing={probing}
              onSelectServer={(id) => {
                setState((prev) => ({ ...prev, selectedServerId: id }));
                navigateTab('overview');
              }}
              onToggleFavorite={(id) =>
                setState((prev) => ({
                  ...prev,
                  favoriteServerIds: prev.favoriteServerIds.includes(id)
                    ? prev.favoriteServerIds.filter((f) => f !== id)
                    : [...prev.favoriteServerIds, id],
                }))
              }
              onSetPreferredCountry={(code) =>
                setState((prev) => ({ ...prev, preferredCountryCode: code }))
              }
              onProbeAll={handleProbeAll}
            />
          )}

          {activeTab === 'routing' && (
            <RoutingView
              t={t}
              language={state.language}
              routing={state.routing}
              splitApps={state.splitApps}
              domainRules={state.domainRules}
              onUpdateRouting={updateRouting}
              onToggleApp={(id) =>
                setState((prev) => ({
                  ...prev,
                  splitApps: prev.splitApps.map((a) =>
                    a.id === id ? { ...a, selected: !a.selected } : a
                  ),
                }))
              }
              onReplaceApps={(apps: SplitTunnelApp[]) =>
                setState((prev) => ({ ...prev, splitApps: apps }))
              }
              onAddRule={(rule: Omit<DomainRule, 'id'>) =>
                setState((prev) => ({
                  ...prev,
                  domainRules: [
                    { ...rule, id: `rule-${Date.now()}` },
                    ...prev.domainRules,
                  ],
                }))
              }
              onDeleteRule={(id) =>
                setState((prev) => ({
                  ...prev,
                  domainRules: prev.domainRules.filter((r) => r.id !== id),
                }))
              }
            />
          )}

          {activeTab === 'traffic' && (
            <TrafficView
              t={t}
              dailyTraffic={state.dailyTraffic}
              sessions={state.sessions}
              firefox={state.firefox}
              onClearHistory={() => setState((prev) => ({ ...prev, sessions: [] }))}
            />
          )}

          {activeTab === 'account' && (
            <AccountView
              t={t}
              state={state}
              selectedServer={selectedServer}
              onUpdateFirefox={updateFirefox}
              onChangeLanguage={(lang) => setState((prev) => ({ ...prev, language: lang }))}
              onChangeTheme={(theme) => setState((prev) => ({ ...prev, theme }))}
              onRestoreState={(newState) => setState(newState)}
            />
          )}
        </div>
      </main>

      {/* Mobile Fixed Bottom Thumb-Zone Navigation (64px) */}
      <nav
        aria-label="Primary"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0C121D]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800/80 pb-safe"
      >
        <div className="grid grid-cols-5 h-16 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTab(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  active
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium leading-none truncate max-w-[68px]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Offline Banner */}
      {!isOnline && (
        <div className="fixed bottom-20 lg:bottom-5 start-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-medium text-white shadow-lg">
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>{t.account.offlineNotice}</span>
        </div>
      )}

      {/* Subtle status announcer for screen readers */}
      <div className="sr-only" aria-live="polite">
        <Activity className="hidden" />
        {t.status[status]}
      </div>
    </div>
  );
}
