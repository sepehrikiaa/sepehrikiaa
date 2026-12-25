import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileCode2,
  Lock,
  Package,
  Shield,
  Smartphone,
  Upload,
} from 'lucide-react';
import {
  AppPersistedState,
  FirefoxAccountState,
  Language,
  ServerLocation,
  ThemeMode,
} from '../types';
import { Translations } from '../i18n';
import {
  exportAndroidBuilderZip,
  generateClashYaml,
  generatePacScript,
  generateSingboxConfig,
  triggerFileDownload,
} from '../utils/androidExporter';
import { decryptBackup, encryptBackup } from '../utils/cryptoBackup';
import { PWAInstallButton } from './PWAInstallButton';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface AccountViewProps {
  t: Translations;
  state: AppPersistedState;
  selectedServer: ServerLocation;
  onUpdateFirefox: (patch: Partial<FirefoxAccountState>) => void;
  onChangeLanguage: (lang: Language) => void;
  onChangeTheme: (theme: ThemeMode) => void;
  onRestoreState: (newState: AppPersistedState) => void;
}

export const AccountView: React.FC<AccountViewProps> = ({
  t,
  state,
  selectedServer,
  onUpdateFirefox,
  onChangeLanguage,
  onChangeTheme,
  onRestoreState,
}) => {
  const { isInstalled } = usePWAInstall();
  const [emailInput, setEmailInput] = useState(state.firefox.email);
  const [jwtInput, setJwtInput] = useState(state.firefox.proxyPassJwt);
  const [packaging, setPackaging] = useState(false);
  const [backupPass, setBackupPass] = useState('');
  const [backupMsg, setBackupMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const restoreRef = useRef<HTMLInputElement>(null);

  const handleSaveFirefox = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    onUpdateFirefox({
      email: emailInput.trim(),
      proxyPassJwt: jwtInput.trim(),
      connected: true,
      lastActivatedAt: Date.now(),
    });
  };

  const handleDownloadZip = async () => {
    setPackaging(true);
    try {
      await exportAndroidBuilderZip(state, selectedServer);
    } finally {
      setPackaging(false);
    }
  };

  const handleExportEncrypted = async () => {
    if (!backupPass.trim()) return;
    try {
      const encrypted = await encryptBackup(state, backupPass);
      triggerFileDownload(encrypted, 'sepehrikia-backup.enc.json', 'application/json');
      setBackupMsg({ ok: true, text: t.account.backupReady });
    } catch {
      setBackupMsg({ ok: false, text: t.account.backupError });
    }
  };

  const handleImportEncrypted = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !backupPass.trim()) return;
    try {
      const raw = await file.text();
      const restored = await decryptBackup(raw, backupPass);
      onRestoreState(restored);
      setBackupMsg({ ok: true, text: t.account.backupReady });
    } catch {
      setBackupMsg({ ok: false, text: t.account.backupError });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t.account.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.account.subtitle}
        </p>
      </div>

      {/* Firefox IP Protection Bridge */}
      <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#FF7139] shrink-0" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {t.account.firefoxSectionTitle}
            </h2>
          </div>
          <a
            href="https://accounts.firefox.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF7139] hover:underline whitespace-nowrap"
          >
            <span>{t.account.openMozilla}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Verified Technical Facts */}
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 p-4 mb-5">
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-2">
            {t.account.firefoxFactsTitle}
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed list-disc list-inside">
            <li>{t.account.firefoxFact1}</li>
            <li>{t.account.firefoxFact2}</li>
            <li dir="auto">{t.account.firefoxFact3}</li>
            <li>{t.account.firefoxFact4}</li>
          </ul>
        </div>

        <form onSubmit={handleSaveFirefox} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                {t.account.emailLabel}
              </label>
              <input
                type="email"
                dir="ltr"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={t.account.emailPlaceholder}
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                {t.account.planLabel}
              </label>
              <select
                value={state.firefox.planMode}
                onChange={(e) =>
                  onUpdateFirefox({
                    planMode: e.target.value as 'free-50gb' | 'promo-unlimited',
                    limitGb: e.target.value === 'free-50gb' ? 50 : 999,
                  })
                }
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 cursor-pointer"
              >
                <option value="free-50gb">{t.account.planFree50}</option>
                <option value="promo-unlimited">{t.account.planPromoUnlimited}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.account.jwtLabel}
            </label>
            <textarea
              dir="ltr"
              rows={2}
              value={jwtInput}
              onChange={(e) => setJwtInput(e.target.value)}
              placeholder={t.account.jwtPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-mono-num text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="min-h-[42px] px-5 rounded-xl bg-[#FF7139] hover:bg-[#e8622d] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {t.account.connectAccount}
            </button>
            {state.firefox.connected && (
              <button
                type="button"
                onClick={() => onUpdateFirefox({ connected: false })}
                className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {t.account.disconnectAccount}
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Mobile PWA Install + Android APK Blueprint Exporter */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Package className="w-5 h-5 text-emerald-500 shrink-0" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                {t.account.apkSectionTitle}
              </h2>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              {t.account.apkHonestNote}
            </p>

            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
              {t.account.includedFilesTitle}
            </div>
            <ul className="space-y-1 text-[11px] font-mono-num text-slate-500 dark:text-slate-400 mb-5" dir="ltr">
              <li>settings.gradle.kts / app/build.gradle.kts</li>
              <li>app/src/main/AndroidManifest.xml</li>
              <li>app/src/main/java/com/sepehrikia/vpn/MainActivity.kt</li>
              <li>app/src/main/java/com/sepehrikia/vpn/SepehrikiaVpnService.kt</li>
              <li>app/src/main/java/com/sepehrikia/vpn/SepehrikiaTileService.kt</li>
              <li>.github/workflows/build-apk.yml</li>
              <li>configs/sepehrikia-singbox.json · clash.yaml · proxy.pac</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={packaging}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              <span>{packaging ? t.account.downloadingZip : t.account.downloadZip}</span>
            </button>

            <a
              href={`https://www.pwabuilder.com/reportcard?site=${encodeURIComponent(typeof window !== 'undefined' ? window.location.origin : '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-medium transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>
                {state.language === 'fa'
                  ? 'ساخت فوری APK با PWABuilder (نیازمند لینک Publish شده)'
                  : state.language === 'ja'
                  ? 'PWABuilderでAPK生成 (公開URLが必要)'
                  : 'Generate APK via PWABuilder (requires published URL)'}
              </span>
            </a>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    generateSingboxConfig(state, selectedServer),
                    'sepehrikia-singbox.json',
                    'application/json'
                  )
                }
                className="min-h-[38px] inline-flex items-center justify-center gap-1 px-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.account.downloadSingbox}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    generateClashYaml(state, selectedServer),
                    'sepehrikia-clash.yaml',
                    'text/yaml'
                  )
                }
                className="min-h-[38px] inline-flex items-center justify-center gap-1 px-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.account.downloadClash}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    generatePacScript(state, selectedServer),
                    'sepehrikia-proxy.pac',
                    'application/x-ns-proxy-autoconfig'
                  )
                }
                className="min-h-[38px] inline-flex items-center justify-center gap-1 px-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.account.downloadPac}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Right column: Mobile Install + Encrypted Backup + Appearance */}
        <div className="space-y-6 flex flex-col">
          {/* PWA Install */}
          <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <Smartphone className="w-5 h-5 text-emerald-500 shrink-0" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.account.installSectionTitle}
              </h2>
            </div>
            {isInstalled ? (
              <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.account.alreadyInstalled}</span>
              </div>
            ) : (
              <PWAInstallButton
                language={state.language}
                label={t.overview.installApp}
                fullWidth
              />
            )}
          </section>

          {/* Encrypted Backup (AES-GCM) */}
          <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.account.backupSectionTitle}
              </h2>
            </div>

            <input
              type="password"
              value={backupPass}
              onChange={(e) => setBackupPass(e.target.value)}
              placeholder={t.account.backupPasswordPlaceholder}
              className="w-full min-h-[40px] px-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white mb-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleExportEncrypted}
                disabled={!backupPass.trim()}
                className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-medium cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.account.exportEncrypted}</span>
              </button>
              <button
                type="button"
                onClick={() => restoreRef.current?.click()}
                disabled={!backupPass.trim()}
                className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium cursor-pointer disabled:opacity-50"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{t.account.importEncrypted}</span>
              </button>
              <input
                ref={restoreRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleImportEncrypted}
              />
            </div>
            {backupMsg && (
              <p className={`mt-2.5 text-xs ${backupMsg.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                {backupMsg.text}
              </p>
            )}
          </section>

          {/* Appearance & Language */}
          <section className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-5 flex-1">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              {t.account.appearanceSection}
            </h2>

            <div className="space-y-3">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  {t.account.languageLabel}
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
                  {(
                    [
                      { id: 'fa', label: 'فارسی' },
                      { id: 'en', label: 'English' },
                      { id: 'ja', label: '日本語' },
                    ] as const
                  ).map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => onChangeLanguage(l.id)}
                      className={`min-h-[36px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        state.language === l.id
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  {t.account.themeLabel}
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
                  {(
                    [
                      { id: 'dark', label: t.account.themeDark },
                      { id: 'light', label: t.account.themeLight },
                      { id: 'system', label: t.account.themeSystem },
                    ] as const
                  ).map((th) => (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => onChangeTheme(th.id)}
                      className={`min-h-[36px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        state.theme === th.id
                          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {th.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
