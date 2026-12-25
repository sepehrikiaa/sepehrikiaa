import { Language } from './types';

export interface Translations {
  appName: string;
  nav: {
    overview: string;
    locations: string;
    routing: string;
    traffic: string;
    account: string;
  };
  status: {
    connected: string;
    connecting: string;
    disconnected: string;
    disconnecting: string;
  };
  overview: {
    heroTitleDisconnected: string;
    heroTitleConnected: string;
    heroTitleConnecting: string;
    heroSubNotice: string;
    connect: string;
    disconnect: string;
    connecting: string;
    disconnecting: string;
    selectedEdge: string;
    changeLocation: string;
    protocolLabel: string;
    duration: string;
    download: string;
    upload: string;
    latency: string;
    exitIp: string;
    quickHealthCheck: string;
    checkingHealth: string;
    healthOk: string;
    firefoxQuotaTitle: string;
    firefoxQuotaFree: string;
    firefoxQuotaPromo: string;
    firefoxQuotaUsed: string;
    firefoxAccountUnlinked: string;
    manageAccount: string;
    systemToggles: string;
    alwaysOn: string;
    killSwitch: string;
    warpFallback: string;
    installApp: string;
    previewModeBadge: string;
  };
  locations: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    all: string;
    favorites: string;
    recent: string;
    sortLatency: string;
    sortLoad: string;
    sortName: string;
    probeAll: string;
    probing: string;
    preferred: string;
    setPreferred: string;
    noResults: string;
    supportsUdp: string;
    tcpFallback: string;
    load: string;
  };
  routing: {
    title: string;
    subtitle: string;
    protocolSection: string;
    udpSection: string;
    udpConnectDesc: string;
    udpDnsOnlyDesc: string;
    udpBlockDesc: string;
    ipModeLabel: string;
    dnsSection: string;
    privateDns: string;
    lanBypass: string;
    splitTunnelSection: string;
    modeBypass: string;
    modeInclude: string;
    searchApps: string;
    exportList: string;
    importList: string;
    domainRulesSection: string;
    addRulePlaceholder: string;
    addRule: string;
    bypass: string;
    proxy: string;
    block: string;
  };
  traffic: {
    title: string;
    subtitle: string;
    monthlyQuota: string;
    sevenDayDownload: string;
    sevenDayUpload: string;
    totalSessions: string;
    dailyChartTitle: string;
    recentSessionsTitle: string;
    exportCsv: string;
    clearHistory: string;
    noSessions: string;
    verified: string;
    downloadShort: string;
    uploadShort: string;
  };
  account: {
    title: string;
    subtitle: string;
    firefoxSectionTitle: string;
    firefoxFactsTitle: string;
    firefoxFact1: string;
    firefoxFact2: string;
    firefoxFact3: string;
    firefoxFact4: string;
    emailLabel: string;
    emailPlaceholder: string;
    planLabel: string;
    planFree50: string;
    planPromoUnlimited: string;
    jwtLabel: string;
    jwtPlaceholder: string;
    connectAccount: string;
    disconnectAccount: string;
    openMozilla: string;
    apkSectionTitle: string;
    apkHonestNote: string;
    downloadZip: string;
    downloadingZip: string;
    downloadSingbox: string;
    downloadPac: string;
    downloadClash: string;
    includedFilesTitle: string;
    backupSectionTitle: string;
    backupPasswordPlaceholder: string;
    exportEncrypted: string;
    importEncrypted: string;
    backupReady: string;
    backupError: string;
    appearanceSection: string;
    languageLabel: string;
    themeLabel: string;
    themeDark: string;
    themeLight: string;
    themeSystem: string;
    installSectionTitle: string;
    alreadyInstalled: string;
    offlineNotice: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  fa: {
    appName: 'Sepehrikia VPN',
    nav: {
      overview: 'نمای کلی',
      locations: 'مکان‌ها',
      routing: 'مسیریابی',
      traffic: 'ترافیک',
      account: 'حساب و APK',
    },
    status: {
      connected: 'متصل و محافظت‌شده',
      connecting: 'در حال برقراری تونل...',
      disconnected: 'قطع شده',
      disconnecting: 'در حال قطع اتصال...',
    },
    overview: {
      heroTitleDisconnected: 'آماده اتصال امن',
      heroTitleConnected: 'تونل امن فعال است',
      heroTitleConnecting: 'در حال اعتبارسنجی لبه MASQUE',
      heroSubNotice: 'شبیه‌ساز رابط کاربری وب · برای ترافیک کل سیستم اندروید بسته APK یا کانفیگ را دریافت کنید',
      connect: 'اتصال',
      disconnect: 'قطع اتصال',
      connecting: 'در حال اتصال',
      disconnecting: 'در حال قطع',
      selectedEdge: 'سرور انتخاب‌شده',
      changeLocation: 'تغییر مکان',
      protocolLabel: 'پروتکل انتقال',
      duration: 'مدت نشست',
      download: 'دریافت',
      upload: 'ارسال',
      latency: 'تاخیر',
      exitIp: 'آی‌پی خروجی',
      quickHealthCheck: 'بررسی سلامت اتصال',
      checkingHealth: 'در حال بررسی...',
      healthOk: 'پاسخ‌دهی لبه تایید شد',
      firefoxQuotaTitle: 'سهمیه فایرفاکس IP Protection',
      firefoxQuotaFree: 'پلن رایگان ۵۰ گیگابایت ماهانه',
      firefoxQuotaPromo: 'طرح تشویقی نامحدود (تا پایان ژانویه ۲۰۲۷)',
      firefoxQuotaUsed: 'مصرف‌شده',
      firefoxAccountUnlinked: 'حساب موزیلا متصل نشده است',
      manageAccount: 'مدیریت حساب',
      systemToggles: 'تنظیمات کلیدی اندروید',
      alwaysOn: 'اتصال همیشگی (Always-on)',
      killSwitch: 'قطع خودکار بدون VPN',
      warpFallback: 'پشتیبان داخلی WARP',
      installApp: 'نصب اپ موبایل',
      previewModeBadge: 'حالت کلاینت وب',
    },
    locations: {
      title: 'مکان‌های سرور و لبه‌های MASQUE',
      subtitle: 'انتخاب سریع بین گره‌های Fastly مورد استفاده در فایرفاکس و پشتیبان Cloudflare WARP',
      searchPlaceholder: 'جستجوی کشور، شهر یا آدرس لبه...',
      all: 'همه',
      favorites: 'نشان‌شده‌ها',
      recent: 'اخیر',
      sortLatency: 'کمترین تاخیر',
      sortLoad: 'کمترین بار',
      sortName: 'نام کشور',
      probeAll: 'بررسی همه تاخیرها',
      probing: 'در حال بررسی...',
      preferred: 'کشور ترجیحی',
      setPreferred: 'تنظیم به عنوان ترجیحی',
      noResults: 'مکانی با این مشخصات پیدا نشد.',
      supportsUdp: 'CONNECT-UDP',
      tcpFallback: 'فقط TCP',
      load: 'بار سرور',
    },
    routing: {
      title: 'مسیریابی و تونل تقسیم‌شده',
      subtitle: 'تنظیمات دقیق پروتکل، استثنای اپلیکیشن‌ها، دامنه‌ها و DNS خصوصی با الگوی PredatorVPN',
      protocolSection: 'پروتکل و ترتیب سوییچ خودکار',
      udpSection: 'سیاست ترافیک UDP',
      udpConnectDesc: 'ارسال محدود روی پورت‌های مجاز (80، 443، 3478، 8080، 8443، 49152-65534)',
      udpDnsOnlyDesc: 'عبور فقط درخواست‌های DNS از تونل',
      udpBlockDesc: 'مسدودسازی کامل UDP جهت جلوگیری از نشت آی‌پی',
      ipModeLabel: 'ترجیح نسخه IP',
      dnsSection: 'DNS خصوصی و شبکه محلی',
      privateDns: 'فعال‌سازی DNS خصوصی (DoH)',
      lanBypass: 'عبور مستقیم ترافیک شبکه محلی (LAN)',
      splitTunnelSection: 'تونل تقسیم‌شده بر اساس اپلیکیشن',
      modeBypass: 'استثنا (عبور مستقیم انتخاب‌شده‌ها)',
      modeInclude: 'فقط اپ‌های انتخاب‌شده داخل VPN',
      searchApps: 'جستجوی نام اپ یا پکیج...',
      exportList: 'خروجی لیست JSON',
      importList: 'ورودی لیست',
      domainRulesSection: 'استثنای دامنه و CIDR',
      addRulePlaceholder: 'مثال: *.example.ir یا 10.0.0.0/8',
      addRule: 'افزودن قانون',
      bypass: 'مستقیم',
      proxy: 'تونل',
      block: 'مسدود',
    },
    traffic: {
      title: 'تاریخچه ترافیک و مصرف',
      subtitle: 'آمار محلی مصرف روزانه و سابقه نشست‌ها ذخیره شده در دستگاه شما',
      monthlyQuota: 'سهمیه ماهانه موزیلا',
      sevenDayDownload: 'دریافت ۷ روزه',
      sevenDayUpload: 'ارسال ۷ روزه',
      totalSessions: 'تعداد نشست‌ها',
      dailyChartTitle: 'نمودار مصرف روزانه (مگابایت)',
      recentSessionsTitle: 'نشست‌های ثبت‌شده',
      exportCsv: 'خروجی CSV',
      clearHistory: 'پاک‌سازی تاریخچه',
      noSessions: 'هنوز نشستی ثبت نشده است. از بخش نمای کلی یک اتصال برقرار کنید.',
      verified: 'تاییدشده',
      downloadShort: 'دریافت',
      uploadShort: 'ارسال',
    },
    account: {
      title: 'حساب فایرفاکس، نصب موبایل و خروجی APK',
      subtitle: 'پیکربندی واقعی پل Firefox IP Protection، خروجی پروژه اندروید و پشتیبان‌گیری رمزگذاری‌شده',
      firefoxSectionTitle: 'پل حساب موزیلا (Firefox IP Protection)',
      firefoxFactsTitle: 'حقایق فنی سرویس رایگان فایرفاکس',
      firefoxFact1: 'سهمیه استاندارد ۵۰ گیگابایت در ماه است (نه هفتگی) و در بازه‌های تشویقی تا پایان ژانویه ۲۰۲۷ نامحدود شده است.',
      firefoxFact2: 'مبتنی بر استاندارد MASQUE روی پروتکل HTTP/2 و HTTP/3 در بستر شبکه Fastly (*.m1.fastly-masque.net) کار می‌کند.',
      firefoxFact3: 'احراز هویت از طریق Mozilla Account با اسکوپ https://identity.mozilla.com/apps/vpn و Guardian API انجام می‌شود.',
      firefoxFact4: 'API داخلی IP Protection فعلاً فقط برای مرورگر فایرفاکس مجاز است و هیچ وب‌اپلیکیشنی نمی‌تواند نشست شما را خودکار بدزدد یا کل سیستم را داخل مرورگر تونل کند.',
      emailLabel: 'ایمیل حساب موزیلا',
      emailPlaceholder: 'name@example.com',
      planLabel: 'وضعیت سهمیه حساب',
      planFree50: 'رایگان استاندارد (50 GB / ماه)',
      planPromoUnlimited: 'طرح تشویقی نامحدود موزیلا',
      jwtLabel: 'توکن ProxyPass JWT (اختیاری - برای کاربران فنی)',
      jwtPlaceholder: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...',
      connectAccount: 'ثبت و فعال‌سازی پروفایل فایرفاکس',
      disconnectAccount: 'قطع اتصال حساب',
      openMozilla: 'ورود به Mozilla Accounts',
      apkSectionTitle: 'نصب موبایل و ساخت APK اندروید',
      apkHonestNote: 'مرورگر امکان کامپایل مستقیم فایل باینری APK امضاشده یا گرفتن دسترسی VpnService کل گوشی را ندارد. بنابراین دو راهکار کاملاً واقعی در اختیار شماست: ۱) نصب فوری به عنوان اپ موبایل (PWA) و ۲) دانلود بسته سورس کامل اندروید (Kotlin + VpnService + GitHub Actions) جهت بیلد خودکار APK و کانفیگ‌های آماده sing-box / Clash / PAC.',
      downloadZip: 'دانلود بسته کامل ساخت APK (.zip)',
      downloadingZip: 'در حال آماده‌سازی ZIP...',
      downloadSingbox: 'خروجی sing-box JSON',
      downloadPac: 'خروجی فایل PAC پروکسی',
      downloadClash: 'خروجی Clash YAML',
      includedFilesTitle: 'فایل‌های داخل بسته ZIP اندروید',
      backupSectionTitle: 'پشتیبان‌گیری رمزگذاری‌شده (AES-GCM)',
      backupPasswordPlaceholder: 'رمز عبور برای رمزگذاری/بازگشایی...',
      exportEncrypted: 'دانلود پشتیبان رمزگذاری‌شده',
      importEncrypted: 'بازیابی از فایل پشتیبان',
      backupReady: 'فایل پشتیبان با موفقیت پردازش شد.',
      backupError: 'خطا در رمزگشایی یا ساختار فایل.',
      appearanceSection: 'ظاهر و زبان',
      languageLabel: 'زبان رابط کاربری',
      themeLabel: 'پوسته رنگی',
      themeDark: 'تیره',
      themeLight: 'روشن',
      themeSystem: 'سیستم',
      installSectionTitle: 'نصب سریع روی گوشی (PWA)',
      alreadyInstalled: 'اپلیکیشن هم‌اکنون در حالت مستقل نصب شده است.',
      offlineNotice: 'حالت آفلاین فعال است — اطلاعات ذخیره‌شده محلی نمایش داده می‌شوند.',
    },
  },
  en: {
    appName: 'Sepehrikia VPN',
    nav: {
      overview: 'Overview',
      locations: 'Locations',
      routing: 'Routing',
      traffic: 'Traffic',
      account: 'Account & APK',
    },
    status: {
      connected: 'Connected & Protected',
      connecting: 'Establishing tunnel...',
      disconnected: 'Disconnected',
      disconnecting: 'Disconnecting...',
    },
    overview: {
      heroTitleDisconnected: 'Ready for a secure tunnel',
      heroTitleConnected: 'Secure tunnel is active',
      heroTitleConnecting: 'Negotiating MASQUE edge',
      heroSubNotice: 'Web client simulator · Download the Android APK blueprint or configs for system-wide routing',
      connect: 'Connect',
      disconnect: 'Disconnect',
      connecting: 'Connecting',
      disconnecting: 'Disconnecting',
      selectedEdge: 'Selected Edge',
      changeLocation: 'Change',
      protocolLabel: 'Transport Protocol',
      duration: 'Session Time',
      download: 'Download',
      upload: 'Upload',
      latency: 'Latency',
      exitIp: 'Exit IP',
      quickHealthCheck: 'Check Edge Health',
      checkingHealth: 'Checking...',
      healthOk: 'Edge reachability confirmed',
      firefoxQuotaTitle: 'Firefox IP Protection Quota',
      firefoxQuotaFree: 'Free tier · 50 GB monthly',
      firefoxQuotaPromo: 'Promo unlimited tier (through Jan 2027)',
      firefoxQuotaUsed: 'Used',
      firefoxAccountUnlinked: 'Mozilla account not linked yet',
      manageAccount: 'Manage Account',
      systemToggles: 'Android System Controls',
      alwaysOn: 'Always-on VPN',
      killSwitch: 'Block without VPN',
      warpFallback: 'Built-in WARP Fallback',
      installApp: 'Install App',
      previewModeBadge: 'Web Client Mode',
    },
    locations: {
      title: 'Edge Locations & MASQUE Nodes',
      subtitle: 'Browse Fastly MASQUE edges used by Firefox IP Protection and built-in Cloudflare WARP fallback',
      searchPlaceholder: 'Search country, city, or host...',
      all: 'All',
      favorites: 'Favorites',
      recent: 'Recent',
      sortLatency: 'Lowest Ping',
      sortLoad: 'Lowest Load',
      sortName: 'Country Name',
      probeAll: 'Probe All Latencies',
      probing: 'Probing...',
      preferred: 'Preferred Country',
      setPreferred: 'Set Preferred',
      noResults: 'No matching server locations found.',
      supportsUdp: 'CONNECT-UDP',
      tcpFallback: 'TCP Only',
      load: 'Load',
    },
    routing: {
      title: 'Routing & Split Tunneling',
      subtitle: 'Configure transport fallbacks, app-level split tunneling, domain rules, and Private DNS following PredatorVPN patterns',
      protocolSection: 'Transport Protocol & Fallback Chain',
      udpSection: 'UDP Traffic Policy',
      udpConnectDesc: 'Limited CONNECT-UDP on ports 80, 443, 3478, 8080, 8443, 49152–65534',
      udpDnsOnlyDesc: 'Relay DNS queries only over tunnel',
      udpBlockDesc: 'Drop non-bypassed UDP to prevent leaks',
      ipModeLabel: 'IP Version Preference',
      dnsSection: 'Private DNS & LAN Bypass',
      privateDns: 'Enable Private DNS (DoH)',
      lanBypass: 'Bypass Local Area Network (LAN)',
      splitTunnelSection: 'App-Based Split Tunneling',
      modeBypass: 'Bypass selected apps',
      modeInclude: 'Tunnel selected apps only',
      searchApps: 'Search app name or package...',
      exportList: 'Export JSON',
      importList: 'Import List',
      domainRulesSection: 'Domain & CIDR Exceptions',
      addRulePlaceholder: 'e.g. *.example.com or 10.0.0.0/8',
      addRule: 'Add Rule',
      bypass: 'Bypass',
      proxy: 'Tunnel',
      block: 'Block',
    },
    traffic: {
      title: 'Traffic History & Quota',
      subtitle: 'Local daily transfer metrics and session logs stored directly on your device',
      monthlyQuota: 'Mozilla Monthly Quota',
      sevenDayDownload: '7-Day Download',
      sevenDayUpload: '7-Day Upload',
      totalSessions: 'Total Sessions',
      dailyChartTitle: 'Daily Transfer Volume (MB)',
      recentSessionsTitle: 'Recorded Sessions',
      exportCsv: 'Export CSV',
      clearHistory: 'Clear History',
      noSessions: 'No sessions recorded yet. Start a connection from Overview.',
      verified: 'Verified',
      downloadShort: 'DL',
      uploadShort: 'UL',
    },
    account: {
      title: 'Firefox Account, Install & APK Export',
      subtitle: 'Honest Firefox IP Protection bridge, real Android source export, and AES-GCM encrypted backups',
      firefoxSectionTitle: 'Mozilla Account Bridge (Firefox IP Protection)',
      firefoxFactsTitle: 'Verified Technical Facts',
      firefoxFact1: 'Free tier includes 50 GB/month (not weekly), periodically lifted to unlimited during promotions (through Jan 31, 2027).',
      firefoxFact2: 'Uses IETF MASQUE (HTTP/2 & HTTP/3 CONNECT) over Fastly edge nodes (*.m1.fastly-masque.net).',
      firefoxFact3: 'Authenticates via Mozilla Accounts with scope https://identity.mozilla.com/apps/vpn and Guardian API.',
      firefoxFact4: 'The built-in IP Protection API is restricted to Firefox; a third-party web app cannot hijack your session or route OS-level traffic from a browser tab.',
      emailLabel: 'Mozilla Account Email',
      emailPlaceholder: 'name@example.com',
      planLabel: 'Quota Plan Mode',
      planFree50: 'Standard Free (50 GB / month)',
      planPromoUnlimited: 'Promotional Unlimited Period',
      jwtLabel: 'ProxyPass JWT (Optional — for technical inspection)',
      jwtPlaceholder: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...',
      connectAccount: 'Save Firefox Profile',
      disconnectAccount: 'Unlink Account',
      openMozilla: 'Open Mozilla Accounts',
      apkSectionTitle: 'Mobile Install & Android APK Blueprint',
      apkHonestNote: 'Web sandboxes cannot directly compile signed Android .apk binaries or attach a system VpnService. You get two real paths: (1) Install immediately as a mobile PWA app, and (2) Download a real Android Kotlin VpnService + GitHub Actions APK builder ZIP alongside ready-to-use sing-box, Clash, and PAC configs.',
      downloadZip: 'Download APK Builder Kit (.zip)',
      downloadingZip: 'Packaging ZIP...',
      downloadSingbox: 'sing-box JSON',
      downloadPac: 'Proxy PAC Script',
      downloadClash: 'Clash YAML',
      includedFilesTitle: 'Files Included in the Android ZIP',
      backupSectionTitle: 'Encrypted Backup (AES-GCM)',
      backupPasswordPlaceholder: 'Passphrase to encrypt or decrypt...',
      exportEncrypted: 'Export Encrypted Backup',
      importEncrypted: 'Restore Backup',
      backupReady: 'Encrypted backup processed successfully.',
      backupError: 'Failed to decrypt or validate backup file.',
      appearanceSection: 'Appearance & Language',
      languageLabel: 'Interface Language',
      themeLabel: 'Color Theme',
      themeDark: 'Dark',
      themeLight: 'Light',
      themeSystem: 'System',
      installSectionTitle: 'Quick Mobile Install (PWA)',
      alreadyInstalled: 'App is already installed in standalone mode.',
      offlineNotice: 'Offline mode active — showing locally cached state.',
    },
  },
  ja: {
    appName: 'Sepehrikia VPN',
    nav: {
      overview: '概要',
      locations: 'ロケーション',
      routing: 'ルーティング',
      traffic: 'トラフィック',
      account: 'アカウント・APK',
    },
    status: {
      connected: '接続済み・保護中',
      connecting: 'トンネル確立中...',
      disconnected: '未接続',
      disconnecting: '切断中...',
    },
    overview: {
      heroTitleDisconnected: '安全なトンネルを準備中',
      heroTitleConnected: '安全なトンネルが有効です',
      heroTitleConnecting: 'MASQUEエッジをネゴシエーション中',
      heroSubNotice: 'Webシミュレーター · システム全体の通信にはAPKビルダーまたは設定ファイルを書き出してください',
      connect: '接続',
      disconnect: '切断',
      connecting: '接続中',
      disconnecting: '切断中',
      selectedEdge: '選択中のエッジ',
      changeLocation: '変更',
      protocolLabel: '転送プロトコル',
      duration: '接続時間',
      download: 'ダウンロード',
      upload: 'アップロード',
      latency: '遅延',
      exitIp: '出口IP',
      quickHealthCheck: '接続ヘルスチェック',
      checkingHealth: '確認中...',
      healthOk: 'エッジ応答を確認しました',
      firefoxQuotaTitle: 'Firefox IP Protection 容量',
      firefoxQuotaFree: '無料プラン · 月間 50 GB',
      firefoxQuotaPromo: '無制限プロモーション (2027年1月末まで)',
      firefoxQuotaUsed: '使用済み',
      firefoxAccountUnlinked: 'Mozillaアカウント未連携',
      manageAccount: 'アカウント管理',
      systemToggles: 'Androidシステム制御',
      alwaysOn: '常時接続VPN',
      killSwitch: 'VPNなしでブロック',
      warpFallback: '内蔵WARPフォールバック',
      installApp: 'アプリをインストール',
      previewModeBadge: 'Webクライアントモード',
    },
    locations: {
      title: 'エッジロケーション・MASQUEノード',
      subtitle: 'Firefox IP Protectionで使用されるFastly MASQUEエッジとWARPフォールバックを選択',
      searchPlaceholder: '国・都市・ホスト名を検索...',
      all: 'すべて',
      favorites: 'お気に入り',
      recent: '最近',
      sortLatency: '低遅延順',
      sortLoad: '低負荷順',
      sortName: '国名順',
      probeAll: '全ノード遅延計測',
      probing: '計測中...',
      preferred: '優先国',
      setPreferred: '優先に設定',
      noResults: '条件に一致するノードが見つかりません。',
      supportsUdp: 'CONNECT-UDP',
      tcpFallback: 'TCPのみ',
      load: '負荷',
    },
    routing: {
      title: 'ルーティング・スプリットトンネル',
      subtitle: 'PredatorVPN設計パターンに準拠したプロトコル、アプリ除外、ドメインルール設定',
      protocolSection: 'プロトコル・フォールバック順序',
      udpSection: 'UDP通信ポリシー',
      udpConnectDesc: '許可ポート (80, 443, 3478, 8080, 8443, 49152–65534) のみCONNECT-UDP',
      udpDnsOnlyDesc: 'DNSクエリのみトンネル経由',
      udpBlockDesc: 'リーク防止のためUDPをブロック',
      ipModeLabel: 'IPバージョン優先度',
      dnsSection: 'プライベートDNS・LANバイパス',
      privateDns: 'プライベートDNS (DoH) を有効化',
      lanBypass: 'ローカルネットワーク (LAN) を直接接続',
      splitTunnelSection: 'アプリ別スプリットトンネル',
      modeBypass: '選択アプリを除外',
      modeInclude: '選択アプリのみVPN経由',
      searchApps: 'アプリ名やパッケージ名を検索...',
      exportList: 'JSON書き出し',
      importList: 'リスト読込',
      domainRulesSection: 'ドメイン・CIDR例外ルール',
      addRulePlaceholder: '例: *.example.jp または 10.0.0.0/8',
      addRule: 'ルール追加',
      bypass: '直接',
      proxy: '経由',
      block: '遮断',
    },
    traffic: {
      title: 'トラフィック履歴・容量',
      subtitle: '端末内に保存された日次データ転送量と接続履歴',
      monthlyQuota: 'Mozilla月間容量',
      sevenDayDownload: '7日間受信',
      sevenDayUpload: '7日間送信',
      totalSessions: 'セッション数',
      dailyChartTitle: '日次データ転送量 (MB)',
      recentSessionsTitle: '接続セッション履歴',
      exportCsv: 'CSV書き出し',
      clearHistory: '履歴を消去',
      noSessions: 'まだ履歴がありません。概要画面から接続してください。',
      verified: '確認済',
      downloadShort: '受信',
      uploadShort: '送信',
    },
    account: {
      title: 'Firefox連携・インストール・APK書き出し',
      subtitle: 'Firefox IP Protection設定、Androidソース出力、AES-GCM暗号化バックアップ',
      firefoxSectionTitle: 'Mozillaアカウント連携 (Firefox IP Protection)',
      firefoxFactsTitle: '確認済みの技術仕様',
      firefoxFact1: '無料枠は週次ではなく月間50GBです（キャンペーン中は2027年1月31日まで無制限）。',
      firefoxFact2: 'Fastlyエッジ (*.m1.fastly-masque.net) 上でIETF MASQUE (HTTP/2・HTTP/3 CONNECT) を使用します。',
      firefoxFact3: 'Mozilla Accounts (scope: identity.mozilla.com/apps/vpn) とGuardian APIで認証します。',
      firefoxFact4: 'IP Protection APIはFirefox本体限定であり、外部Webアプリがシステム全体を直接トンネリングすることはできません。',
      emailLabel: 'Mozillaアカウントメール',
      emailPlaceholder: 'name@example.com',
      planLabel: 'クォータプラン',
      planFree50: '標準無料枠 (50 GB / 月)',
      planPromoUnlimited: 'プロモーション無制限',
      jwtLabel: 'ProxyPass JWT（任意・技術確認用）',
      jwtPlaceholder: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...',
      connectAccount: 'プロファイルを保存',
      disconnectAccount: '連携解除',
      openMozilla: 'Mozilla Accountsを開く',
      apkSectionTitle: 'モバイル導入・Android APKビルダー',
      apkHonestNote: 'ブラウザ上では署名済みAPKバイナリの直接コンパイルやOSのVpnService起動はできません。代わりに(1) PWAとして即時インストール、(2) Kotlin VpnService + GitHub Actions付きの完全なAndroidプロジェクトZIPとsing-box/Clash/PAC設定をダウンロードできます。',
      downloadZip: 'APKビルダーキット (.zip) 取得',
      downloadingZip: 'ZIP作成中...',
      downloadSingbox: 'sing-box JSON',
      downloadPac: 'Proxy PAC',
      downloadClash: 'Clash YAML',
      includedFilesTitle: 'ZIPに含まれるファイル',
      backupSectionTitle: '暗号化バックアップ (AES-GCM)',
      backupPasswordPlaceholder: '暗号化・復号パスワード...',
      exportEncrypted: '暗号化バックアップ保存',
      importEncrypted: 'バックアップ復元',
      backupReady: 'バックアップ処理が完了しました。',
      backupError: '復号またはファイル形式の確認に失敗しました。',
      appearanceSection: '外観と言語',
      languageLabel: '表示言語',
      themeLabel: 'テーマ',
      themeDark: 'ダーク',
      themeLight: 'ライト',
      themeSystem: 'システム',
      installSectionTitle: 'モバイルインストール (PWA)',
      alreadyInstalled: 'スタンドアロンモードでインストール済みです。',
      offlineNotice: 'オフラインモード — ローカル保存データを表示しています。',
    },
  },
};
