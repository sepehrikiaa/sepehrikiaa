import React, { useMemo, useRef, useState } from 'react';
import { Check, Download, Plus, Search, Trash2, Upload } from 'lucide-react';
import {
  DomainRule,
  IpMode,
  Language,
  ProtocolId,
  RoutingSettings,
  SplitTunnelApp,
  SplitTunnelMode,
  UdpPolicy,
} from '../types';
import { Translations } from '../i18n';
import { PROTOCOL_OPTIONS } from '../data/servers';
import { triggerFileDownload } from '../utils/androidExporter';

interface RoutingViewProps {
  t: Translations;
  language: Language;
  routing: RoutingSettings;
  splitApps: SplitTunnelApp[];
  domainRules: DomainRule[];
  onUpdateRouting: (patch: Partial<RoutingSettings>) => void;
  onToggleApp: (id: string) => void;
  onReplaceApps: (apps: SplitTunnelApp[]) => void;
  onAddRule: (rule: Omit<DomainRule, 'id'>) => void;
  onDeleteRule: (id: string) => void;
}

export const RoutingView: React.FC<RoutingViewProps> = ({
  t,
  language,
  routing,
  splitApps,
  domainRules,
  onUpdateRouting,
  onToggleApp,
  onReplaceApps,
  onAddRule,
  onDeleteRule,
}) => {
  const [appQuery, setAppQuery] = useState('');
  const [newPattern, setNewPattern] = useState('');
  const [newAction, setNewAction] = useState<'bypass' | 'proxy' | 'block'>('bypass');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isRtl = language === 'fa';

  const filteredApps = useMemo(() => {
    const q = appQuery.trim().toLowerCase();
    if (!q) return splitApps;
    return splitApps.filter(
      (a) =>
        a.name.toLowerCase().includes(q) || a.packageName.toLowerCase().includes(q)
    );
  }, [splitApps, appQuery]);

  const handleExportApps = () => {
    triggerFileDownload(
      JSON.stringify(
        {
          mode: routing.splitTunnelMode,
          apps: splitApps,
        },
        null,
        2
      ),
      'sepehrikia-split-tunnel.json',
      'application/json'
    );
  };

  const handleImportApps = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as {
        mode?: SplitTunnelMode;
        apps?: SplitTunnelApp[];
      };
      if (parsed.mode === 'bypass' || parsed.mode === 'include') {
        onUpdateRouting({ splitTunnelMode: parsed.mode });
      }
      if (Array.isArray(parsed.apps)) {
        onReplaceApps(parsed.apps);
      }
    } catch {
      // Silently ignore malformed import files
    } finally {
      e.target.value = '';
    }
  };

  const handleAddRuleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newPattern.trim();
    if (!cleaned) return;
    onAddRule({ pattern: cleaned, action: newAction });
    setNewPattern('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t.routing.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.routing.subtitle}
        </p>
      </div>

      {/* Protocol & UDP grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
            {t.routing.protocolSection}
          </h2>
          <div className="space-y-2">
            {PROTOCOL_OPTIONS.map((opt) => {
              const active = routing.protocol === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateRouting({ protocol: opt.id as ProtocolId })}
                  className={`w-full text-start p-3 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'border-emerald-500/60 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold font-mono-num text-slate-900 dark:text-white" dir="ltr">
                      {opt.label}
                    </span>
                    {active && <Check className="w-4 h-4 text-emerald-500 shrink-0" />}
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {opt.description[language]}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <div className="space-y-6 flex flex-col">
          {/* UDP Policy */}
          <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
              {t.routing.udpSection}
            </h2>
            <div className="space-y-2">
              {(
                [
                  { id: 'connect-udp', title: 'CONNECT-UDP (HTTP/3)', desc: t.routing.udpConnectDesc },
                  { id: 'dns-only', title: 'DNS Relay Only', desc: t.routing.udpDnsOnlyDesc },
                  { id: 'block', title: 'Strict Block', desc: t.routing.udpBlockDesc },
                ] as const
              ).map((item) => {
                const active = routing.udpPolicy === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onUpdateRouting({ udpPolicy: item.id as UdpPolicy })}
                    className={`w-full text-start p-3 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'border-emerald-500/60 bg-emerald-50/70 dark:bg-emerald-950/30'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900 dark:text-white" dir="ltr">
                        {item.title}
                      </span>
                      {active && <Check className="w-4 h-4 text-emerald-500" />}
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* DNS & IP */}
          <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 flex-1">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
              {t.routing.dnsSection}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-500 dark:text-slate-400 block mb-1.5">
                  {t.routing.ipModeLabel}
                </label>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
                  {(['auto', 'ipv4', 'ipv6'] as IpMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onUpdateRouting({ ipMode: mode })}
                      className={`min-h-[36px] rounded-lg text-xs font-medium uppercase transition-colors cursor-pointer ${
                        routing.ipMode === mode
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-700 dark:text-slate-200">{t.routing.privateDns}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={routing.privateDnsEnabled}
                  onClick={() => onUpdateRouting({ privateDnsEnabled: !routing.privateDnsEnabled })}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    routing.privateDnsEnabled ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      routing.privateDnsEnabled
                        ? isRtl ? '-translate-x-6' : 'translate-x-6'
                        : isRtl ? '-translate-x-1' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {routing.privateDnsEnabled && (
                <input
                  type="url"
                  dir="ltr"
                  value={routing.privateDnsUrl}
                  onChange={(e) => onUpdateRouting({ privateDnsUrl: e.target.value })}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono-num text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-sm text-slate-700 dark:text-slate-200">{t.routing.lanBypass}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={routing.lanBypass}
                  onClick={() => onUpdateRouting({ lanBypass: !routing.lanBypass })}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    routing.lanBypass ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      routing.lanBypass
                        ? isRtl ? '-translate-x-6' : 'translate-x-6'
                        : isRtl ? '-translate-x-1' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* App-based Split Tunneling */}
      <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.routing.splitTunnelSection}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportApps}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.routing.exportList}</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{t.routing.importList}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImportApps}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl sm:w-auto flex-1">
            {(
              [
                { id: 'bypass', label: t.routing.modeBypass },
                { id: 'include', label: t.routing.modeInclude },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onUpdateRouting({ splitTunnelMode: m.id })}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  routing.splitTunnelMode === m.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="relative sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="text"
              value={appQuery}
              onChange={(e) => setAppQuery(e.target.value)}
              placeholder={t.routing.searchApps}
              className="w-full min-h-[42px] ps-9 pe-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {filteredApps.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onToggleApp(app.id)}
              className={`min-h-[54px] flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-start transition-colors cursor-pointer ${
                app.selected
                  ? 'border-emerald-500/50 bg-emerald-50/60 dark:bg-emerald-950/25'
                  : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50'
              }`}
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                  {app.name}
                </div>
                <div className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400 truncate" dir="ltr">
                  {app.packageName}
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                  app.selected
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                {app.selected && <Check className="w-3.5 h-3.5" />}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Domain & CIDR Exceptions */}
      <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
          {t.routing.domainRulesSection}
        </h2>

        <form onSubmit={handleAddRuleSubmit} className="flex flex-col sm:flex-row gap-2 mb-4">
          <input
            type="text"
            dir="ltr"
            value={newPattern}
            onChange={(e) => setNewPattern(e.target.value)}
            placeholder={t.routing.addRulePlaceholder}
            className="flex-1 min-h-[42px] px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono-num text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
          />
          <select
            value={newAction}
            onChange={(e) => setNewAction(e.target.value as 'bypass' | 'proxy' | 'block')}
            className="min-h-[42px] px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <option value="bypass">{t.routing.bypass}</option>
            <option value="proxy">{t.routing.proxy}</option>
            <option value="block">{t.routing.block}</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.routing.addRule}</span>
          </button>
        </form>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {domainRules.map((rule) => (
            <div key={rule.id} className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0 flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono-num font-medium text-slate-900 dark:text-white" dir="ltr">
                  {rule.pattern}
                </span>
                <span className="text-slate-400" aria-hidden="true">·</span>
                <span
                  className={`text-xs font-medium ${
                    rule.action === 'proxy'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : rule.action === 'block'
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {t.routing[rule.action]}
                </span>
                {rule.note && (
                  <>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="text-xs text-slate-400">{rule.note}</span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => onDeleteRule(rule.id)}
                className="min-w-[36px] min-h-[36px] rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                aria-label="Delete rule"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
