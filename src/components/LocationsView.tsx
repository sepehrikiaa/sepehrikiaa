import React, { useMemo, useState } from 'react';
import { Check, Pin, RefreshCw, Search, Star } from 'lucide-react';
import { Language, ServerLocation } from '../types';
import { Translations } from '../i18n';
import { COUNTRY_FLAG_MAP } from '../data/servers';

interface LocationsViewProps {
  t: Translations;
  language: Language;
  servers: ServerLocation[];
  selectedServerId: string;
  favoriteIds: string[];
  recentIds: string[];
  preferredCountryCode: string | null;
  latencies: Record<string, number>;
  probing: boolean;
  onSelectServer: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onSetPreferredCountry: (countryCode: string | null) => void;
  onProbeAll: () => void;
}

type FilterMode = 'all' | 'favorites' | 'recent';
type SortMode = 'latency' | 'load' | 'name';

export const LocationsView: React.FC<LocationsViewProps> = ({
  t,
  language,
  servers,
  selectedServerId,
  favoriteIds,
  recentIds,
  preferredCountryCode,
  latencies,
  probing,
  onSelectServer,
  onToggleFavorite,
  onSetPreferredCountry,
  onProbeAll,
}) => {
  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [sortMode, setSortMode] = useState<SortMode>('latency');

  const filteredServers = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = servers.filter((s) => {
      if (filterMode === 'favorites' && !favoriteIds.includes(s.id)) return false;
      if (filterMode === 'recent' && !recentIds.includes(s.id)) return false;
      if (!q) return true;
      return (
        s.country[language].toLowerCase().includes(q) ||
        s.country.en.toLowerCase().includes(q) ||
        s.city[language].toLowerCase().includes(q) ||
        s.city.en.toLowerCase().includes(q) ||
        s.host.toLowerCase().includes(q) ||
        s.provider.toLowerCase().includes(q)
      );
    });

    list = [...list].sort((a, b) => {
      // Preferred country floats gently to top
      const aPref = a.countryCode === preferredCountryCode ? -1 : 0;
      const bPref = b.countryCode === preferredCountryCode ? -1 : 0;
      if (aPref !== bPref) return aPref - bPref;

      if (sortMode === 'latency') {
        return (latencies[a.id] ?? a.baseLatencyMs) - (latencies[b.id] ?? b.baseLatencyMs);
      }
      if (sortMode === 'load') {
        return a.loadPercent - b.loadPercent;
      }
      return a.country[language].localeCompare(b.country[language]);
    });

    return list;
  }, [servers, query, filterMode, sortMode, favoriteIds, recentIds, preferredCountryCode, latencies, language]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t.locations.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.locations.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onProbeAll}
          disabled={probing}
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${probing ? 'animate-spin' : ''}`} />
          <span>{probing ? t.locations.probing : t.locations.probeAll}</span>
        </button>
      </div>

      {/* Controls Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.locations.searchPlaceholder}
            className="w-full min-h-[44px] ps-10 pe-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Segmented filter buttons */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl w-full sm:w-auto">
            {(
              [
                { id: 'all', label: t.locations.all },
                { id: 'favorites', label: `${t.locations.favorites} (${favoriteIds.length})` },
                { id: 'recent', label: `${t.locations.recent} (${recentIds.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterMode(tab.id)}
                className={`flex-1 sm:flex-initial min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  filterMode === tab.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-2">
            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="min-h-[38px] px-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 cursor-pointer"
            >
              <option value="latency">{t.locations.sortLatency}</option>
              <option value="load">{t.locations.sortLoad}</option>
              <option value="name">{t.locations.sortName}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Server List */}
      <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
        {filteredServers.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.locations.noResults}
          </div>
        ) : (
          filteredServers.map((server) => {
            const isSelected = server.id === selectedServerId;
            const isFav = favoriteIds.includes(server.id);
            const isPref = preferredCountryCode === server.countryCode;
            const ping = latencies[server.id] ?? server.baseLatencyMs;
            const pingColor =
              ping < 95
                ? 'text-emerald-600 dark:text-emerald-400'
                : ping < 155
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-rose-600 dark:text-rose-400';

            return (
              <div
                key={server.id}
                className={`flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 transition-colors ${
                  isSelected
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/25'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-900/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectServer(server.id)}
                  className="flex-1 flex items-center gap-3.5 min-w-0 text-start cursor-pointer min-h-[44px]"
                >
                  <span className="text-2xl leading-none shrink-0" aria-hidden="true">
                    {COUNTRY_FLAG_MAP[server.countryCode] || '🌐'}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {server.country[language]} · {server.city[language]}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                      )}
                      {isPref && (
                        <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                          {t.locations.preferred}
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                      <span className="font-mono-num" dir="ltr">{server.host}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{server.provider}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{server.supportsConnectUdp ? t.locations.supportsUdp : t.locations.tcpFallback}</span>
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                  <div className="text-end hidden sm:block">
                    <div className={`text-xs font-semibold font-mono-num ${pingColor}`} dir="ltr">
                      {ping} ms
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono-num" dir="ltr">
                      {t.locations.load} {server.loadPercent}%
                    </div>
                  </div>

                  <div className={`text-xs font-semibold font-mono-num sm:hidden ${pingColor}`} dir="ltr">
                    {ping}ms
                  </div>

                  <button
                    type="button"
                    onClick={() => onSetPreferredCountry(isPref ? null : server.countryCode)}
                    title={t.locations.setPreferred}
                    aria-label={t.locations.setPreferred}
                    className={`min-w-[38px] min-h-[38px] rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                      isPref
                        ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10'
                        : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Pin className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(server.id)}
                    aria-label={t.locations.favorites}
                    className={`min-w-[38px] min-h-[38px] rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                      isFav
                        ? 'text-amber-500 bg-amber-500/10'
                        : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Star className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
