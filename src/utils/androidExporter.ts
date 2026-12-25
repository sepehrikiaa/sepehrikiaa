import JSZip from 'jszip';
import { AppPersistedState, ServerLocation } from '../types';

export function generateSingboxConfig(
  state: AppPersistedState,
  server: ServerLocation
): string {
  const bypassDomains = state.domainRules
    .filter((r) => r.action === 'bypass' && !r.pattern.includes('/'))
    .map((r) => r.pattern.replace('*.', ''));
  const bypassCidrs = state.domainRules
    .filter((r) => r.action === 'bypass' && r.pattern.includes('/'))
    .map((r) => r.pattern);
  const selectedPackages = state.splitApps
    .filter((a) => a.selected)
    .map((a) => a.packageName);

  const config = {
    log: { level: 'warn' },
    dns: {
      servers: [
        {
          tag: 'remote-doh',
          address: state.routing.privateDnsEnabled
            ? state.routing.privateDnsUrl
            : 'https://mozilla.cloudflare-dns.com/dns-query',
          detour: 'sepehrikia-out',
        },
        {
          tag: 'local-direct',
          address: 'local',
          detour: 'direct',
        },
      ],
      rules: [
        ...(bypassDomains.length > 0
          ? [{ domain_suffix: bypassDomains, server: 'local-direct' }]
          : []),
      ],
      strategy:
        state.routing.ipMode === 'ipv4'
          ? 'ipv4_only'
          : state.routing.ipMode === 'ipv6'
          ? 'ipv6_only'
          : 'prefer_ipv4',
    },
    inbounds: [
      {
        type: 'tun',
        tag: 'tun-in',
        inet4_address: '172.19.0.1/30',
        auto_route: true,
        strict_route: state.routing.killSwitch,
        stack: 'mixed',
        ...(state.routing.splitTunnelMode === 'bypass'
          ? { exclude_package: selectedPackages }
          : { include_package: selectedPackages }),
      },
    ],
    outbounds: [
      {
        type: 'http',
        tag: 'sepehrikia-out',
        server: server.host.split(':')[0],
        server_port: 443,
        tls: {
          enabled: true,
          server_name: server.host.split(':')[0],
          alpn:
            state.routing.protocol === 'h1-connect'
              ? ['http/1.1']
              : ['h2', 'http/1.1'],
        },
        headers: {
          'Proxy-Authorization': state.firefox.proxyPassJwt
            ? `Bearer ${state.firefox.proxyPassJwt}`
            : 'Bearer REPLACE_WITH_MOZILLA_PROXYPASS_JWT',
        },
      },
      { type: 'direct', tag: 'direct' },
      { type: 'block', tag: 'block' },
    ],
    route: {
      rules: [
        ...(state.routing.lanBypass ? [{ ip_is_private: true, outbound: 'direct' }] : []),
        ...(bypassDomains.length > 0
          ? [{ domain_suffix: bypassDomains, outbound: 'direct' }]
          : []),
        ...(bypassCidrs.length > 0
          ? [{ ip_cidr: bypassCidrs, outbound: 'direct' }]
          : []),
        ...(state.routing.udpPolicy === 'block'
          ? [{ network: 'udp', outbound: 'block' }]
          : []),
      ],
      final: 'sepehrikia-out',
    },
  };

  return JSON.stringify(config, null, 2);
}

export function generateClashYaml(
  state: AppPersistedState,
  server: ServerLocation
): string {
  const host = server.host.split(':')[0];
  const bypassRules = state.domainRules
    .filter((r) => r.action === 'bypass')
    .map((r) => {
      if (r.pattern.includes('/')) return `  - IP-CIDR,${r.pattern},DIRECT`;
      return `  - DOMAIN-SUFFIX,${r.pattern.replace('*.', '')},DIRECT`;
    })
    .join('\n');
  const blockRules = state.domainRules
    .filter((r) => r.action === 'block')
    .map((r) => `  - DOMAIN-SUFFIX,${r.pattern.replace('*.', '')},REJECT`)
    .join('\n');

  return `# Sepehrikia VPN — Clash Meta / Mihomo Profile
# Protocol Preference: ${state.routing.protocol}
# Firefox IP Protection Edge: ${host}

mixed-port: 7890
allow-lan: ${state.routing.lanBypass}
mode: rule
ipv6: ${state.routing.ipMode !== 'ipv4'}

dns:
  enable: ${state.routing.privateDnsEnabled}
  enhanced-mode: fake-ip
  nameserver:
    - ${state.routing.privateDnsUrl}

proxies:
  - name: "Sepehrikia-${server.countryCode}"
    type: http
    server: ${host}
    port: 443
    tls: true
    sni: ${host}
    headers:
      Proxy-Authorization: "Bearer ${state.firefox.proxyPassJwt || 'REPLACE_WITH_MOZILLA_PROXYPASS_JWT'}"

proxy-groups:
  - name: "Sepehrikia VPN"
    type: select
    proxies:
      - "Sepehrikia-${server.countryCode}"
      - DIRECT

rules:
${state.routing.lanBypass ? '  - GEOIP,PRIVATE,DIRECT\n' : ''}${bypassRules ? bypassRules + '\n' : ''}${blockRules ? blockRules + '\n' : ''}  - MATCH,Sepehrikia VPN
`;
}

export function generatePacScript(
  state: AppPersistedState,
  server: ServerLocation
): string {
  const host = server.host.split(':')[0];
  const bypassDomains = state.domainRules
    .filter((r) => r.action === 'bypass' && !r.pattern.includes('/'))
    .map((r) => `  "${r.pattern.replace('*.', '')}"`);

  return `// Sepehrikia VPN — Proxy Auto-Config (PAC)
// Selected edge: ${server.country.en} (${host})
// Note: Browser PAC routes browser HTTP/HTTPS traffic; supply ProxyPass JWT in client proxy headers.

function FindProxyForURL(url, host) {
  var bypass = [
${bypassDomains.join(',\n')}
  ];

  if (isPlainHostName(host) || shExpMatch(host, "*.local") || shExpMatch(host, "192.168.*") || shExpMatch(host, "10.*")) {
    return "DIRECT";
  }

  for (var i = 0; i < bypass.length; i++) {
    if (dnsDomainIs(host, bypass[i]) || shExpMatch(host, "*." + bypass[i])) {
      return "DIRECT";
    }
  }

  return "HTTPS ${host}:443; DIRECT";
}
`;
}

function buildAndroidManifest(): string {
  return `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.sepehrikia.vpn">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_SYSTEM_EXEMPTED" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

    <application
        android:allowBackup="false"
        android:label="Sepehrikia VPN"
        android:supportsRtl="true">

        <service
            android:name=".SepehrikiaVpnService"
            android:exported="false"
            android:permission="android.permission.BIND_VPN_SERVICE"
            android:foregroundServiceType="systemExempted">
            <intent-filter>
                <action android:name="android.net.VpnService" />
            </intent-filter>
            <meta-data
                android:name="android.net.VpnService.SUPPORTS_ALWAYS_ON"
                android:value="true" />
        </service>

        <service
            android:name=".SepehrikiaTileService"
            android:exported="true"
            android:label="Sepehrikia VPN"
            android:permission="android.permission.BIND_QUICK_SETTINGS_TILE">
            <intent-filter>
                <action android:name="android.service.quicksettings.action.QS_TILE" />
            </intent-filter>
        </service>
    </application>
</manifest>
`;
}

function buildKotlinVpnService(state: AppPersistedState, server: ServerLocation): string {
  const pkgList = state.splitApps
    .filter((a) => a.selected)
    .map((a) => `        "${a.packageName}"`)
    .join(',\n');

  return `package com.sepehrikia.vpn

import android.content.Intent
import android.net.VpnService
import android.os.ParcelFileDescriptor

/**
 * Sepehrikia VPN — Android VpnService scaffold modeled on PredatorVPN.
 * Edge: ${server.host} (${server.provider})
 * Protocol chain: ${state.routing.protocol}
 * Always-on support: ${state.routing.alwaysOnVpn}
 * Kill switch (block without VPN): ${state.routing.killSwitch}
 */
class SepehrikiaVpnService : VpnService() {
    private var tunnelInterface: ParcelFileDescriptor? = null

    private val splitPackages = listOf(
${pkgList}
    )

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (intent?.action == ACTION_DISCONNECT) {
            stopTunnel()
            return START_NOT_STICKY
        }
        startTunnel()
        return START_STICKY
    }

    private fun startTunnel() {
        val builder = Builder()
            .setSession("Sepehrikia VPN")
            .setMtu(1420)
            .addAddress("10.14.0.2", 32)
            .addRoute("0.0.0.0", 0)
            .addDnsServer("1.1.1.1")
            .setBlocking(${state.routing.killSwitch})

        // Split tunneling mode: ${state.routing.splitTunnelMode}
        splitPackages.forEach { pkg ->
            try {
                if ("${state.routing.splitTunnelMode}" == "bypass") {
                    builder.addDisallowedApplication(pkg)
                } else {
                    builder.addAllowedApplication(pkg)
                }
            } catch (_: Exception) {
                // Skip packages not installed on this device
            }
        }

        tunnelInterface = builder.establish()
        // Attach your MASQUE (HTTP/3 / HTTP/2 CONNECT) or WARP relay engine to tunnelInterface.fileDescriptor
    }

    private fun stopTunnel() {
        tunnelInterface?.close()
        tunnelInterface = null
        stopSelf()
    }

    override fun onDestroy() {
        stopTunnel()
        super.onDestroy()
    }

    companion object {
        const val ACTION_DISCONNECT = "com.sepehrikia.vpn.DISCONNECT"
    }
}
`;
}

function buildTileService(): string {
  return `package com.sepehrikia.vpn

import android.service.quicksettings.Tile
import android.service.quicksettings.TileService

class SepehrikiaTileService : TileService() {
    override fun onClick() {
        super.onClick()
        val tile = qsTile ?: return
        val nextActive = tile.state != Tile.STATE_ACTIVE
        tile.state = if (nextActive) Tile.STATE_ACTIVE else Tile.STATE_INACTIVE
        tile.label = if (nextActive) "Sepehrikia: ON" else "Sepehrikia: OFF"
        tile.updateTile()
    }
}
`;
}

function buildSettingsGradle(): string {
  return `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}
rootProject.name = "SepehrikiaVPN"
include(":app")
`;
}

function buildRootGradle(): string {
  return `plugins {
    id("com.android.application") version "8.5.2" apply false
    id("org.jetbrains.kotlin.android") version "1.9.24" apply false
}
`;
}

function buildGradleProperties(): string {
  return `org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
kotlin.code.style=official
`;
}

function buildAppGradle(): string {
  return `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.sepehrikia.vpn"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.sepehrikia.vpn"
        minSdk = 26
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
}
`;
}

function buildMainActivity(): string {
  const url = typeof window !== 'undefined' ? window.location.origin : 'https://example.com';
  return `package com.sepehrikia.vpn

import android.annotation.SuppressLint
import android.net.VpnService
import android.os.Bundle
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {
    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val webView = WebView(this)
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            cacheMode = WebSettings.LOAD_DEFAULT
        }
        webView.webViewClient = WebViewClient()
        webView.loadUrl("${url}")
        setContentView(webView)

        val vpnIntent = VpnService.prepare(this)
        if (vpnIntent != null) {
            startActivityForResult(vpnIntent, 1001)
        }
    }
}
`;
}

function buildGitHubWorkflow(): string {
  return `name: Build Sepehrikia VPN Android APK

on:
  workflow_dispatch:
  push:
    branches: [ main ]

jobs:
  build-apk:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up JDK 17
        uses: actions/setup-java@v4
        with:
          distribution: 'temurin'
          java-version: '17'

      - name: Setup Android SDK
        uses: android-actions/setup-android@v3

      - name: Setup Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.7'

      - name: Build Debug APK
        run: gradle assembleDebug

      - name: Upload APK Artifact
        uses: actions/upload-artifact@v4
        with:
          name: SepehrikiaVPN-debug
          path: app/build/outputs/apk/debug/*.apk
`;
}

function buildReadme(state: AppPersistedState, server: ServerLocation): string {
  return `# Sepehrikia VPN — Android APK Builder Kit & Proxy Configs

این بسته شامل یک پروژه کامل Gradle اندروید (با الگوی PredatorVPN) و فایل‌های آماده اتصال است.

- **Selected Edge**: ${server.country.en} — \`${server.host}\`
- **Protocol Chain**: \`${state.routing.protocol}\`
- **UDP Policy**: \`${state.routing.udpPolicy}\`
- **Split Tunnel Mode**: \`${state.routing.splitTunnelMode}\`
- **Firefox Quota Plan**: \`${state.firefox.planMode}\`

## سریع‌ترین روش ساخت فایل APK واقعی (بدون نیاز به Android Studio)
1. یک مخزن جدید (Repository) در GitHub بسازید و محتویات این فایل ZIP را آپلود کنید.
2. وارد تب **Actions** شوید و ورک‌فلو **Build Sepehrikia VPN Android APK** را اجرا کنید.
3. پس از ۲ تا ۳ دقیقه، فایل آماده نصب **\`SepehrikiaVPN-debug.apk\`** را از بخش Artifacts دانلود کنید.

## نکته فنی درباره Firefox IP Protection
- سرویس رایگان فایرفاکس دارای سهمیه استاندارد **50 GB در ماه** (و در طرح‌های تشویقی نامحدود تا ۳۱ ژانویه ۲۰۲۷) روی شبکه **Fastly MASQUE** است.
- برای تونل کردن کل سیستم، توکن **ProxyPass JWT** حساب موزیلای خود را در فایل‌های \`configs/sepehrikia-singbox.json\` یا \`configs/sepehrikia-clash.yaml\` قرار دهید یا موتور MASQUE/WARP را داخل \`SepehrikiaVpnService.kt\` متصل کنید.
`;
}

export function triggerFileDownload(content: string, filename: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function exportAndroidBuilderZip(
  state: AppPersistedState,
  server: ServerLocation
): Promise<void> {
  const zip = new JSZip();

  zip.file('README.md', buildReadme(state, server));
  zip.file('settings.gradle.kts', buildSettingsGradle());
  zip.file('build.gradle.kts', buildRootGradle());
  zip.file('gradle.properties', buildGradleProperties());
  zip.file('app/build.gradle.kts', buildAppGradle());
  zip.file('app/src/main/AndroidManifest.xml', buildAndroidManifest());
  zip.file('app/src/main/java/com/sepehrikia/vpn/MainActivity.kt', buildMainActivity());
  zip.file('app/src/main/java/com/sepehrikia/vpn/SepehrikiaVpnService.kt', buildKotlinVpnService(state, server));
  zip.file('app/src/main/java/com/sepehrikia/vpn/SepehrikiaTileService.kt', buildTileService());
  zip.file('.github/workflows/build-apk.yml', buildGitHubWorkflow());
  zip.file('configs/sepehrikia-singbox.json', generateSingboxConfig(state, server));
  zip.file('configs/sepehrikia-clash.yaml', generateClashYaml(state, server));
  zip.file('configs/sepehrikia-proxy.pac', generatePacScript(state, server));
  zip.file(
    'configs/firefox-masque-profile.json',
    JSON.stringify(
      {
        app: 'Sepehrikia VPN',
        provider: server.provider,
        edgeHost: server.host,
        mozillaGuardianEndpoint: state.firefox.guardianEndpoint,
        oauthScope: 'https://identity.mozilla.com/apps/vpn',
        planMode: state.firefox.planMode,
        monthlyLimitGb: state.firefox.planMode === 'promo-unlimited' ? null : 50,
        usedGb: state.firefox.usedGb,
        protocol: state.routing.protocol,
        udpPolicy: state.routing.udpPolicy,
        privateDns: state.routing.privateDnsEnabled ? state.routing.privateDnsUrl : null,
      },
      null,
      2
    )
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `SepehrikiaVPN-Android-Kit-${server.countryCode}.zip`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
