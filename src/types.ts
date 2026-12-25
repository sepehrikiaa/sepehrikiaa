export type Language = 'fa' | 'en' | 'ja';
export type ThemeMode = 'dark' | 'light' | 'system';
export type TabId = 'overview' | 'locations' | 'routing' | 'traffic' | 'account';
export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'disconnecting';

export type ProtocolId = 'auto' | 'h3-masque' | 'h2-connect' | 'h1-connect' | 'warp-fallback';
export type UdpPolicy = 'connect-udp' | 'dns-only' | 'block';
export type IpMode = 'auto' | 'ipv4' | 'ipv6';
export type SplitTunnelMode = 'bypass' | 'include';

export interface ServerLocation {
  id: string;
  countryCode: string;
  country: Record<Language, string>;
  city: Record<Language, string>;
  host: string;
  provider: 'Fastly MASQUE' | 'Cloudflare WARP';
  supportsH3: boolean;
  supportsConnectUdp: boolean;
  baseLatencyMs: number;
  loadPercent: number;
  region: 'europe' | 'americas' | 'asia';
  exitIpMask: string;
}

export interface SplitTunnelApp {
  id: string;
  name: string;
  packageName: string;
  category: 'browser' | 'social' | 'media' | 'finance' | 'system';
  selected: boolean;
}

export interface DomainRule {
  id: string;
  pattern: string;
  action: 'bypass' | 'proxy' | 'block';
  note?: string;
}

export interface TrafficDay {
  date: string;
  label: string;
  downloadMb: number;
  uploadMb: number;
  sessions: number;
}

export interface SessionRecord {
  id: string;
  timestamp: number;
  serverId: string;
  serverLabel: string;
  protocol: ProtocolId;
  durationSec: number;
  downloadMb: number;
  uploadMb: number;
  verified: boolean;
}

export interface FirefoxAccountState {
  email: string;
  connected: boolean;
  planMode: 'free-50gb' | 'promo-unlimited';
  usedGb: number;
  limitGb: number;
  guardianEndpoint: string;
  proxyPassJwt: string;
  lastActivatedAt: number | null;
}

export interface RoutingSettings {
  protocol: ProtocolId;
  udpPolicy: UdpPolicy;
  ipMode: IpMode;
  splitTunnelMode: SplitTunnelMode;
  privateDnsEnabled: boolean;
  privateDnsUrl: string;
  lanBypass: boolean;
  alwaysOnVpn: boolean;
  killSwitch: boolean;
  warpFallbackEnabled: boolean;
}

export interface AppPersistedState {
  language: Language;
  theme: ThemeMode;
  selectedServerId: string;
  favoriteServerIds: string[];
  recentServerIds: string[];
  preferredCountryCode: string | null;
  routing: RoutingSettings;
  splitApps: SplitTunnelApp[];
  domainRules: DomainRule[];
  firefox: FirefoxAccountState;
  dailyTraffic: TrafficDay[];
  sessions: SessionRecord[];
}
