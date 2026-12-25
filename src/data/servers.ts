import { ServerLocation, SplitTunnelApp, DomainRule, TrafficDay, ProtocolId } from '../types';

export const APP_ICON_URL = '/src/assets/images/sepehrikia_app_icon_1798180405312.jpg';
export const NETWORK_BACKDROP_URL = '/src/assets/images/network_mesh_backdrop_1798180406753.jpg';

export const PROTOCOL_OPTIONS: {
  id: ProtocolId;
  label: string;
  shortLabel: string;
  description: { fa: string; en: string; ja: string };
}[] = [
  {
    id: 'auto',
    label: 'Auto (HTTP/3 → HTTP/2 → WARP)',
    shortLabel: 'Auto',
    description: {
      fa: 'شروع با MASQUE روی HTTP/3 و سوییچ خودکار به HTTP/2 یا WARP در صورت اختلال',
      en: 'Starts with HTTP/3 MASQUE and falls back cleanly to HTTP/2 or WARP',
      ja: 'HTTP/3 MASQUEで開始し、不安定時はHTTP/2またはWARPへ自動切替',
    },
  },
  {
    id: 'h3-masque',
    label: 'HTTP/3 MASQUE (QUIC)',
    shortLabel: 'H3 MASQUE',
    description: {
      fa: 'استاندارد IETF مورد استفاده در فایرفاکس IP Protection روی شبکه Fastly',
      en: 'IETF QUIC proxy standard used by Firefox IP Protection over Fastly',
      ja: 'Firefox IP Protectionと同じFastly経由のIETF QUICプロキシ',
    },
  },
  {
    id: 'h2-connect',
    label: 'HTTP/2 CONNECT',
    shortLabel: 'H2 CONNECT',
    description: {
      fa: 'تونل چندگانه پایدار برای شبکه‌هایی که UDP/QUIC را محدود می‌کنند',
      en: 'Multiplexed TCP TLS tunnel for networks throttling UDP/QUIC',
      ja: 'UDP/QUICが制限された回線向けの安定したHTTP/2トンネル',
    },
  },
  {
    id: 'h1-connect',
    label: 'HTTP/1.1 CONNECT',
    shortLabel: 'H1.1',
    description: {
      fa: 'حالت سازگار با فایروال‌های سخت‌گیرانه سازمانی و موبایل',
      en: 'Compatibility fallback for restrictive mobile and corporate firewalls',
      ja: '厳しいモバイル・企業ファイアウォール向けの互換モード',
    },
  },
  {
    id: 'warp-fallback',
    label: 'WARP Fallback Engine',
    shortLabel: 'WARP',
    description: {
      fa: 'موتور پشتیبان داخلی شبیه PredatorVPN بدون نیاز به نصب اپ جداگانه',
      en: 'Built-in fallback engine modeled on PredatorVPN with no separate client',
      ja: '別アプリ不要で動作するPredatorVPN方式の内蔵フォールバック',
    },
  },
];

export const SERVER_LOCATIONS: ServerLocation[] = [
  {
    id: 'de-fra-01',
    countryCode: 'DE',
    country: { fa: 'آلمان', en: 'Germany', ja: 'ドイツ' },
    city: { fa: 'فرانکفورت', en: 'Frankfurt', ja: 'フランクフルト' },
    host: 'fra1.m1.fastly-masque.net',
    provider: 'Fastly MASQUE',
    supportsH3: true,
    supportsConnectUdp: true,
    baseLatencyMs: 68,
    loadPercent: 31,
    region: 'europe',
    exitIpMask: '151.101.64.xx',
  },
  {
    id: 'nl-ams-01',
    countryCode: 'NL',
    country: { fa: 'هلند', en: 'Netherlands', ja: 'オランダ' },
    city: { fa: 'آمستردام', en: 'Amsterdam', ja: 'アムステルダム' },
    host: 'ams1.m1.fastly-masque.net',
    provider: 'Fastly MASQUE',
    supportsH3: true,
    supportsConnectUdp: true,
    baseLatencyMs: 74,
    loadPercent: 28,
    region: 'europe',
    exitIpMask: '151.101.36.xx',
  },
  {
    id: 'ch-zrh-01',
    countryCode: 'CH',
    country: { fa: 'سوئیس', en: 'Switzerland', ja: 'スイス' },
    city: { fa: 'زوریخ', en: 'Zurich', ja: 'チューリッヒ' },
    host: 'zrh1.m1.fastly-masque.net',
    provider: 'Fastly MASQUE',
    supportsH3: true,
    supportsConnectUdp: true,
    baseLatencyMs: 82,
    loadPercent: 22,
    region: 'europe',
    exitIpMask: '146.75.118.xx',
  },
  {
    id: 'se-sto-01',
    countryCode: 'SE',
    country: { fa: 'سوئد', en: 'Sweden', ja: 'スウェーデン' },
    city: { fa: 'استکهلم', en: 'Stockholm', ja: 'ストックホルム' },
    host: 'bma1.m1.fastly-masque.net',
    provider: 'Fastly MASQUE',
    supportsH3: true,
    supportsConnectUdp: true,
    baseLatencyMs: 91,
    loadPercent: 19,
    region: 'europe',
    exitIpMask: '199.232.210.xx',
  },
  {
    id: 'gb-lon-01',
    countryCode: 'GB',
    country: { fa: 'بریتانیا', en: 'United Kingdom', ja: 'イギリス' },
    city: { fa: 'لندن', en: 'London', ja: 'ロンドン' },
    host: 'lhr1.m1.fastly-masque.net',
    provider: 'Fastly MASQUE',
    supportsH3: true,
    supportsConnectUdp: true,
    baseLatencyMs: 86,
    loadPercent: 44,
    region: 'europe',
    exitIpMask: '151.101.0.xx',
  },
  {
    id: 'us-ewr-01',
    countryCode: 'US',
    country: { fa: 'ایالات متحده', en: 'United States', ja: 'アメリカ' },
    city: { fa: 'نیویورک', en: 'New York', ja: 'ニューヨーク' },
    host: 'ewr1.m1.fastly-masque.net',
    provider: 'Fastly MASQUE',
    supportsH3: true,
    supportsConnectUdp: true,
    baseLatencyMs: 142,
    loadPercent: 52,
    region: 'americas',
    exitIpMask: '151.101.192.xx',
  },
  {
    id: 'ca-yyz-01',
    countryCode: 'CA',
    country: { fa: 'کانادا', en: 'Canada', ja: 'カナダ' },
    city: { fa: 'تورنتو', en: 'Toronto', ja: 'トロント' },
    host: 'yyz1.m1.fastly-masque.net',
    provider: 'Fastly MASQUE',
    supportsH3: true,
    supportsConnectUdp: false,
    baseLatencyMs: 148,
    loadPercent: 34,
    region: 'americas',
    exitIpMask: '199.232.68.xx',
  },
  {
    id: 'jp-nrt-01',
    countryCode: 'JP',
    country: { fa: 'ژاپن', en: 'Japan', ja: '日本' },
    city: { fa: 'توکیو', en: 'Tokyo', ja: '東京' },
    host: 'nrt1.m1.fastly-masque.net',
    provider: 'Fastly MASQUE',
    supportsH3: true,
    supportsConnectUdp: true,
    baseLatencyMs: 196,
    loadPercent: 41,
    region: 'asia',
    exitIpMask: '151.101.108.xx',
  },
  {
    id: 'sg-sin-01',
    countryCode: 'SG',
    country: { fa: 'سنگاپور', en: 'Singapore', ja: 'シンガポール' },
    city: { fa: 'سنگاپور', en: 'Singapore', ja: 'シンガポール' },
    host: 'sin1.m1.fastly-masque.net',
    provider: 'Fastly MASQUE',
    supportsH3: true,
    supportsConnectUdp: true,
    baseLatencyMs: 164,
    loadPercent: 38,
    region: 'asia',
    exitIpMask: '146.75.44.xx',
  },
  {
    id: 'cf-warp-any',
    countryCode: 'UN',
    country: { fa: 'مسیریابی هوشمند', en: 'Anycast Edge', ja: 'エニーキャスト' },
    city: { fa: 'پشتیبان WARP', en: 'WARP Fallback', ja: 'WARP フォールバック' },
    host: 'engage.cloudflareclient.com:2408',
    provider: 'Cloudflare WARP',
    supportsH3: true,
    supportsConnectUdp: true,
    baseLatencyMs: 58,
    loadPercent: 25,
    region: 'europe',
    exitIpMask: '104.28.xx.xx',
  },
];

export const DEFAULT_SPLIT_APPS: SplitTunnelApp[] = [
  { id: 'app-firefox', name: 'Firefox', packageName: 'org.mozilla.firefox', category: 'browser', selected: true },
  { id: 'app-telegram', name: 'Telegram', packageName: 'org.telegram.messenger', category: 'social', selected: true },
  { id: 'app-instagram', name: 'Instagram', packageName: 'com.instagram.android', category: 'social', selected: true },
  { id: 'app-youtube', name: 'YouTube', packageName: 'com.google.android.youtube', category: 'media', selected: true },
  { id: 'app-chrome', name: 'Google Chrome', packageName: 'com.android.chrome', category: 'browser', selected: true },
  { id: 'app-spotify', name: 'Spotify', packageName: 'com.spotify.music', category: 'media', selected: false },
  { id: 'app-bank', name: 'Mobile Bank', packageName: 'ir.bank.mobile', category: 'finance', selected: false },
  { id: 'app-digikala', name: 'Digikala', packageName: 'com.digikala', category: 'finance', selected: false },
  { id: 'app-whatsapp', name: 'WhatsApp', packageName: 'com.whatsapp', category: 'social', selected: true },
  { id: 'app-playstore', name: 'Play Store', packageName: 'com.android.vending', category: 'system', selected: false },
];

export const DEFAULT_DOMAIN_RULES: DomainRule[] = [
  { id: 'rule-1', pattern: '*.ir', action: 'bypass', note: 'Direct local sites' },
  { id: 'rule-2', pattern: '192.168.0.0/16', action: 'bypass', note: 'Local LAN' },
  { id: 'rule-3', pattern: '*.m1.fastly-masque.net', action: 'proxy', note: 'Firefox IP Protection edge' },
  { id: 'rule-4', pattern: 'vpn.mozilla.org', action: 'proxy', note: 'Mozilla Guardian API' },
];

export function buildInitialTraffic(): TrafficDay[] {
  const days: TrafficDay[] = [];
  const sampleDl = [410, 680, 520, 940, 760, 1120, 635];
  const sampleUl = [75, 118, 92, 164, 140, 215, 112];
  const sampleSess = [2, 4, 3, 5, 3, 6, 2];

  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    const label = `${d.getMonth() + 1}/${d.getDate()}`;
    const idx = 6 - i;
    days.push({
      date: iso,
      label,
      downloadMb: sampleDl[idx],
      uploadMb: sampleUl[idx],
      sessions: sampleSess[idx],
    });
  }
  return days;
}

export const COUNTRY_FLAG_MAP: Record<string, string> = {
  DE: '🇩🇪',
  NL: '🇳🇱',
  CH: '🇨🇭',
  SE: '🇸🇪',
  GB: '🇬🇧',
  US: '🇺🇸',
  CA: '🇨🇦',
  JP: '🇯🇵',
  SG: '🇸🇬',
  UN: '🌐',
};
