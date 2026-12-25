import React from 'react';
import { Download, Trash2 } from 'lucide-react';
import { FirefoxAccountState, SessionRecord, TrafficDay } from '../types';
import { Translations } from '../i18n';
import { triggerFileDownload } from '../utils/androidExporter';

interface TrafficViewProps {
  t: Translations;
  dailyTraffic: TrafficDay[];
  sessions: SessionRecord[];
  firefox: FirefoxAccountState;
  onClearHistory: () => void;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

export const TrafficView: React.FC<TrafficViewProps> = ({
  t,
  dailyTraffic,
  sessions,
  firefox,
  onClearHistory,
}) => {
  const totalDlMb = dailyTraffic.reduce((acc, d) => acc + d.downloadMb, 0);
  const totalUlMb = dailyTraffic.reduce((acc, d) => acc + d.uploadMb, 0);
  const totalSessions = dailyTraffic.reduce((acc, d) => acc + d.sessions, 0);
  const maxDayMb = Math.max(200, ...dailyTraffic.map((d) => d.downloadMb + d.uploadMb));

  const quotaPct =
    firefox.planMode === 'promo-unlimited'
      ? 100
      : Math.min(100, Math.round((firefox.usedGb / firefox.limitGb) * 100));

  const handleExportCsv = () => {
    const header = 'timestamp,server,protocol,duration_sec,download_mb,upload_mb,verified\n';
    const rows = sessions
      .map(
        (s) =>
          `${new Date(s.timestamp).toISOString()},"${s.serverLabel}",${s.protocol},${s.durationSec},${s.downloadMb.toFixed(2)},${s.uploadMb.toFixed(2)},${s.verified}`
      )
      .join('\n');
    triggerFileDownload(header + rows, 'sepehrikia-traffic-sessions.csv', 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {t.traffic.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.traffic.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={sessions.length === 0}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-medium transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.traffic.exportCsv}</span>
          </button>
          <button
            type="button"
            onClick={onClearHistory}
            disabled={sessions.length === 0}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-rose-500/10 hover:text-rose-500 text-slate-600 dark:text-slate-300 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.traffic.clearHistory}</span>
          </button>
        </div>
      </div>

      {/* 4-column Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.traffic.monthlyQuota}</div>
          <div className="mt-1.5 text-xl font-bold font-mono-num text-slate-900 dark:text-white" dir="ltr">
            {firefox.planMode === 'promo-unlimited' ? '∞' : `${firefox.usedGb.toFixed(1)} / ${firefox.limitGb} GB`}
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full ${firefox.planMode === 'promo-unlimited' ? 'bg-emerald-500' : 'bg-[#FF7139]'}`}
              style={{ width: `${Math.max(4, quotaPct)}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.traffic.sevenDayDownload}</div>
          <div className="mt-1.5 text-xl font-bold font-mono-num text-emerald-600 dark:text-emerald-400" dir="ltr">
            {(totalDlMb / 1024).toFixed(2)} GB
          </div>
          <div className="mt-1 text-xs font-mono-num text-slate-400" dir="ltr">
            {Math.round(totalDlMb)} MB
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.traffic.sevenDayUpload}</div>
          <div className="mt-1.5 text-xl font-bold font-mono-num text-sky-600 dark:text-sky-400" dir="ltr">
            {(totalUlMb / 1024).toFixed(2)} GB
          </div>
          <div className="mt-1 text-xs font-mono-num text-slate-400" dir="ltr">
            {Math.round(totalUlMb)} MB
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">{t.traffic.totalSessions}</div>
          <div className="mt-1.5 text-xl font-bold font-mono-num text-slate-900 dark:text-white" dir="ltr">
            {totalSessions + sessions.length}
          </div>
          <div className="mt-1 text-xs text-slate-400">
            {sessions.length} · local
          </div>
        </div>
      </div>

      {/* Clean SVG Bar Chart */}
      <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.traffic.dailyChartTitle}
          </h2>
          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
              {t.traffic.downloadShort}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />
              {t.traffic.uploadShort}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-48 pt-2">
          {dailyTraffic.map((day) => {
            const dlHeight = Math.max(4, Math.round((day.downloadMb / maxDayMb) * 100));
            const ulHeight = Math.max(2, Math.round((day.uploadMb / maxDayMb) * 100));
            return (
              <div key={day.date} className="flex flex-col items-center h-full justify-end gap-2">
                <div className="text-[10px] font-mono-num text-slate-400 hidden sm:block" dir="ltr">
                  {Math.round(day.downloadMb + day.uploadMb)}
                </div>
                <div className="w-full max-w-[38px] flex-1 flex flex-col justify-end gap-0.5">
                  <div
                    className="w-full rounded-t-md bg-sky-500/85 transition-all duration-300"
                    style={{ height: `${ulHeight}%` }}
                    title={`${day.label} Upload: ${Math.round(day.uploadMb)} MB`}
                  />
                  <div
                    className="w-full rounded-b-sm bg-emerald-500 transition-all duration-300"
                    style={{ height: `${dlHeight}%` }}
                    title={`${day.label} Download: ${Math.round(day.downloadMb)} MB`}
                  />
                </div>
                <div className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400" dir="ltr">
                  {day.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recorded Sessions Table */}
      <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.traffic.recentSessionsTitle}
          </h2>
        </div>

        {sessions.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.traffic.noSessions}
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {sessions.map((sess) => (
              <div
                key={sess.id}
                className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white text-sm">
                    {sess.serverLabel}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                    <span className="font-mono-num" dir="ltr">{sess.protocol}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="font-mono-num" dir="ltr">{formatDuration(sess.durationSec)}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{new Date(sess.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
                <div className="font-mono-num text-slate-700 dark:text-slate-300 flex items-center gap-3" dir="ltr">
                  <span className="text-emerald-600 dark:text-emerald-400">↓ {sess.downloadMb.toFixed(1)} MB</span>
                  <span className="text-sky-600 dark:text-sky-400">↑ {sess.uploadMb.toFixed(1)} MB</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
