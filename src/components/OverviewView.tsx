import React, { useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Globe,
  Power,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  ConnectionStatus,
  FirefoxAccountState,
  Language,
  ProtocolId,
  RoutingSettings,
  ServerLocation,
  TabId,
} from '../types';
import { Translations } from '../i18n';
import { COUNTRY_FLAG_MAP, NETWORK_BACKDROP_URL, PROTOCOL_OPTIONS } from '../data/servers';

interface OverviewViewProps {
  t: Translations;
  language: Language;
  status: ConnectionStatus;
  selectedServer: ServerLocation;
  measuredLatency: number;
  sessionSeconds: number;
  downMbps: number;
  upMbps: number;
  routing: RoutingSettings;
  firefox: FirefoxAccountState;
  onToggleConnect: () => void;
  onChangeProtocol: (protocol: ProtocolId) => void;
  onToggleRoutingKey: (key: 'alwaysOnVpn' | 'killSwitch' | 'warpFallbackEnabled') => void;
  onNavigate: (tab: TabId) => void;
  onHealthCheck: () => Promise<void>;
}

function formatDuration(totalSec: number): string {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  t,
  language,
  status,
  selectedServer,
  measuredLatency,
  sessionSeconds,
  downMbps,
  upMbps,
  routing,
  firefox,
  onToggleConnect,
  onChangeProtocol,
  onToggleRoutingKey,
  onNavigate,
  onHealthCheck,
}) => {
  const [checking, setChecking] = useState(false);
  const [healthDone, setHealthDone] = useState(false);

  const isRtl = language === 'fa';
  const Chevron = isRtl ? ChevronLeft : ChevronRight;
  const isConnected = status === 'connected';
  const isTransitioning = status === 'connecting' || status === 'disconnecting';

  const heroTitle = isConnected
    ? t.overview.heroTitleConnected
    : status === 'connecting'
    ? t.overview.heroTitleConnecting
    : t.overview.heroTitleDisconnected;

  const quotaPct =
    firefox.planMode === 'promo-unlimited'
      ? 100
      : Math.min(100, Math.round((firefox.usedGb / firefox.limitGb) * 100));

  const handleHealth = async () => {
    setChecking(true);
    setHealthDone(false);
    await onHealthCheck();
    setChecking(false);
    setHealthDone(true);
    setTimeout(() => setHealthDone(false), 2600);
  };

  return (
    <div className="space-y-6">
      {/* Main Connection Stage */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0B111A] border border-slate-800/80 text-white">
        <img
          src={NETWORK_BACKDROP_URL}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#090D14]/65 via-[#090D14]/75 to-[#090D14]/95 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            {/* Left / Center Control Anchor */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-start flex-1">
              <p className="text-xs font-medium text-slate-300 tracking-wide mb-2">
                {t.overview.previewModeBadge}
                <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
                <span className={isConnected ? 'text-emerald-400' : 'text-slate-300'}>
                  {t.status[status]}
                </span>
              </p>

              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                {heroTitle}
              </h1>

              <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-lg leading-relaxed">
                {t.overview.heroSubNotice}
              </p>

              {/* Selected Server Quick Row */}
              <button
                type="button"
                onClick={() => onNavigate('locations')}
                className="mt-6 w-full max-w-md min-h-[60px] flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/70 transition-colors text-start cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl leading-none shrink-0" aria-hidden="true">
                    {COUNTRY_FLAG_MAP[selectedServer.countryCode] || '🌐'}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">
                      {selectedServer.country[language]} — {selectedServer.city[language]}
                    </div>
                    <div className="text-xs text-slate-400 font-mono-num truncate" dir="ltr">
                      {selectedServer.host}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-mono-num text-emerald-400" dir="ltr">
                    {measuredLatency} ms
                  </span>
                  <Chevron className="w-4 h-4 text-slate-400" />
                </div>
              </button>

              {/* Secondary health probe action */}
              <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs">
                <button
                  type="button"
                  onClick={handleHealth}
                  disabled={checking}
                  className="inline-flex items-center gap-1.5 min-h-[36px] text-slate-300 hover:text-white transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{checking ? t.overview.checkingHealth : t.overview.quickHealthCheck}</span>
                </button>
                {healthDone && (
                  <span className="text-emerald-400 font-medium">
                    {t.overview.healthOk} ({measuredLatency} ms)
                  </span>
                )}
              </div>
            </div>

            {/* Orbital Connect Button */}
            <div className="flex flex-col items-center justify-center shrink-0">
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
                {/* Outer ambient hairline ring */}
                <svg
                  className={`absolute inset-0 w-full h-full ${
                    isTransitioning ? 'animate-ring-fast' : isConnected ? 'animate-ring-slow' : ''
                  }`}
                  viewBox="0 0 200 200"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="92"
                    stroke="rgba(148, 163, 184, 0.18)"
                    strokeWidth="2"
                  />
                  {(isConnected || isTransitioning) && (
                    <circle
                      cx="100"
                      cy="100"
                      r="92"
                      stroke={isConnected ? '#10B981' : '#FF7139'}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={isConnected ? '190 388' : '96 482'}
                    />
                  )}
                </svg>

                <button
                  type="button"
                  onClick={onToggleConnect}
                  disabled={isTransitioning}
                  className={`relative w-32 h-32 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer disabled:opacity-90 border-2 ${
                    isConnected
                      ? 'bg-emerald-600/20 border-emerald-400 text-emerald-300 shadow-[0_0_40px_rgba(16,185,129,0.22)] hover:bg-emerald-600/30'
                      : isTransitioning
                      ? 'bg-[#FF7139]/15 border-[#FF7139] text-[#FF9B71]'
                      : 'bg-slate-800/80 border-slate-600 text-slate-100 hover:border-emerald-400/70 hover:bg-slate-800'
                  }`}
                >
                  <Power className="w-9 h-9" strokeWidth={2.2} />
                  <span className="text-xs font-semibold tracking-wide">
                    {isConnected
                      ? t.overview.disconnect
                      : status === 'connecting'
                      ? t.overview.connecting
                      : status === 'disconnecting'
                      ? t.overview.disconnecting
                      : t.overview.connect}
                  </span>
                </button>
              </div>

              <div className="mt-3 text-xs font-mono-num text-slate-400" dir="ltr">
                {t.overview.duration}: <span className="text-slate-200">{formatDuration(sessionSeconds)}</span>
              </div>
            </div>
          </div>

          {/* Live Telemetry Metrics Row */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-5">
            <div>
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <ArrowDown className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.overview.download}</span>
              </div>
              <div className="mt-1 text-lg sm:text-xl font-bold font-mono-num text-white" dir="ltr">
                {isConnected ? `${downMbps.toFixed(1)} Mbps` : '0.0 Mbps'}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <ArrowUp className="w-3.5 h-3.5 text-sky-400" />
                <span>{t.overview.upload}</span>
              </div>
              <div className="mt-1 text-lg sm:text-xl font-bold font-mono-num text-white" dir="ltr">
                {isConnected ? `${upMbps.toFixed(1)} Mbps` : '0.0 Mbps'}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.overview.latency}</span>
              </div>
              <div className="mt-1 text-lg sm:text-xl font-bold font-mono-num text-white" dir="ltr">
                {measuredLatency} ms
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-slate-300" />
                <span>{t.overview.exitIp}</span>
              </div>
              <div className="mt-1 text-lg sm:text-xl font-bold font-mono-num text-white truncate" dir="ltr">
                {isConnected ? selectedServer.exitIpMask : '—'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Protocol Selector Row */}
      <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.overview.protocolLabel}
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {PROTOCOL_OPTIONS.find((p) => p.id === routing.protocol)?.description[language]}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-1 bg-slate-100 dark:bg-slate-900/90 rounded-xl">
          {PROTOCOL_OPTIONS.map((opt) => {
            const active = routing.protocol === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeProtocol(opt.id)}
                className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
                dir="ltr"
              >
                {opt.shortLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* Two-column balanced grid: Firefox Quota Bridge + Android System Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Firefox IP Protection Quota Card */}
        <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t.overview.firefoxQuotaTitle}
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {firefox.connected
                    ? firefox.email
                    : t.overview.firefoxAccountUnlinked}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>
                    {firefox.planMode === 'promo-unlimited'
                      ? t.overview.firefoxQuotaPromo
                      : t.overview.firefoxQuotaFree}
                  </span>
                </p>
              </div>
              <ShieldCheck className="w-5 h-5 text-[#FF7139] shrink-0 mt-0.5" />
            </div>

            <div className="mt-5">
              <div className="flex items-baseline justify-between text-xs mb-2">
                <span className="text-slate-500 dark:text-slate-400">
                  {t.overview.firefoxQuotaUsed}
                </span>
                <span className="font-mono-num font-semibold text-slate-900 dark:text-slate-100" dir="ltr">
                  {firefox.planMode === 'promo-unlimited'
                    ? `${firefox.usedGb.toFixed(1)} GB / ∞`
                    : `${firefox.usedGb.toFixed(1)} / ${firefox.limitGb} GB`}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    firefox.planMode === 'promo-unlimited' ? 'bg-emerald-500' : 'bg-[#FF7139]'
                  }`}
                  style={{ width: `${Math.max(4, quotaPct)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono-num" dir="ltr">
              Fastly MASQUE
            </span>
            <button
              type="button"
              onClick={() => onNavigate('account')}
              className="inline-flex items-center gap-1 min-h-[36px] text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
            >
              <span>{t.overview.manageAccount}</span>
              <Chevron className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* PredatorVPN-style Android System Controls */}
        <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
            {t.overview.systemToggles}
          </h2>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {(
              [
                { key: 'alwaysOnVpn', label: t.overview.alwaysOn, value: routing.alwaysOnVpn },
                { key: 'killSwitch', label: t.overview.killSwitch, value: routing.killSwitch },
                { key: 'warpFallbackEnabled', label: t.overview.warpFallback, value: routing.warpFallbackEnabled },
              ] as const
            ).map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0">
                <span className="text-sm text-slate-700 dark:text-slate-200">{item.label}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={item.value}
                  onClick={() => onToggleRoutingKey(item.key)}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    item.value ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      item.value
                        ? isRtl
                          ? '-translate-x-6'
                          : 'translate-x-6'
                        : isRtl
                        ? '-translate-x-1'
                        : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
