/**
 * ====================================================================
 *                 BLUE KNIGHT GATE — CUSTOM UI EDITION
 * ====================================================================
 * Brand: Reza Panel (https://t.me/Reza_S86)
 * ====================================================================
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const net = require('net');
const http = require('http');
const https = require('https');
const crypto = require('crypto');
const { spawn, spawnSync } = require('child_process');
const express = require('express');
const axios = require('axios');
const zlib = require('zlib');
const tls = require('tls');
const http2 = require('http2');

// ========== BLUE KNIGHT GATE — EDIT ME ==========
const BK_CONFIG = {
  brand: "Reza Panel",
  product: "Reza Panel",
  nodePrefix: "t.me/Reza_S86",
  channelUrl: "https://t.me/Reza_S86",
  sponsorName: "Reza Panel",
  sponsorUrl: "https://t.me/Reza_S86",
  publicPort: parseInt(process.env.PORT || process.env.SERVER_PORT || '8080', 10) || 8080,
  panelPath: "reza",
  dataDirHint: "/home/container/reza-data",
  uuid: "",
  panelToken: process.env.PANEL_TOKEN || "",
  domain: process.env.DOMAIN || process.env.RAILWAY_PUBLIC_DOMAIN || "",
  forceHost: process.env.FORCE_HOST || "",
  publicBaseUrl: process.env.PUBLIC_BASE_URL || process.env.SUB_BASE_URL || (process.env.RAILWAY_PUBLIC_DOMAIN ? "https://" + process.env.RAILWAY_PUBLIC_DOMAIN : ""),
  subBase: process.env.SUB_BASE || "",
  forceHttps: process.env.FORCE_HTTPS === 'true' || !!process.env.RAILWAY_PUBLIC_DOMAIN || !!process.env.REPLIT_DEPLOYMENT,
  allowLocalHostLinks: false,
  sniHy2: "www.google.com",
  massProxyUrl: "https://www.gstatic.com",
  enable: {
    hysteria2: false,
    vlessWs: true,
    vlessWsTls: true,
    vlessHttpUpgrade: true,
    vmessHttpUpgrade: true,
    trojanHttpUpgrade: true,
    vlessGrpc: true,
    vlessGrpcTls: true,
    trojanWs: true,
    trojanWsTls: true,
    trojanGrpcTls: false,
    vmessWsTls: true,
    vmessWs: true,
    vlessXhttp: true,
    ssWs: true,
    reality: false,
    shadowTlsVless: false,
    shadowsocks: false,
    wireguard: false,
    tuic: false,
    socks: false,
    httpProxy: false,
    argo: false
  },
  reality: { target: "www.microsoft.com", targetPort: 443, shortId: "" },
  shadowTls: { sni: "www.microsoft.com", password: "" },
  shadowsocks: { method: "aes-256-gcm", password: "" },
  wireguard: { port: 51820, serverIp: "10.66.66.1/24", clientIp: "10.66.66.2/32", mtu: 1420 },
  tuic: { port: 8443, congestionController: "bbr" },
  argo: { domain: "", auth: "", localPort: 8001 },
  singBoxVersion: "1.11.15",
  xrayVersion: "",
  cpuLimitPercent: null
};
// ===============================================

// --- Embedded Web Panel Assets ---
const EMBEDDED_ASSETS = {
  indexHtml: `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes">
  <title>Reza Panel | مدیریت سرویس‌های VPN</title>
  <link rel="stylesheet" href="/knight-assets/app.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="icon" type="image/jpeg" href="/knight-assets/logo.jpg">
  <link rel="apple-touch-icon" href="/knight-assets/logo.jpg">
  <svg aria-hidden="true" width="0" height="0" style="position:absolute;overflow:hidden"><filter id="dock-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur"/><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -7" result="goo"/><feBlend in="SourceGraphic" in2="goo"/></filter></svg>
</head>
<body>
  <!-- Ambient background overlay -->
  <div class="cinema-bg">
    <div class="ambient-glow"></div>
    <div class="ambient-vignette"></div>
  </div>

  <div class="app-container">
    <!-- ================= NEW GLASS HEADER (Reza Panel) ================= -->
    <header class="glass-header-wrap">
      <div class="glass-profile-card">
        <div class="profile-top-row">
          <div class="profile-logo-circle">
            <img src="/knight-assets/logo.jpg" alt="Reza Logo" class="profile-logo-img" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIj48L2NpcmNsZT48cGF0aCBkPSJNMTIgOHY4TTggMTJoOCI+PC9wYXRoPjwvc3ZnPg=='">
          </div>
          <div class="profile-title-area">
            <h1 class="profile-main-title">Reza Panel</h1>
            <span class="profile-sub-title">مدیریت سرویس‌های VPN</span>
          </div>
        </div>
        
        <!-- Action Buttons Moved Here -->
        <div class="profile-actions-row">
          <button type="button" class="glass-btn theme-toggle-btn" id="themeToggleBtn" aria-label="Toggle Theme">
            <span class="theme-toggle-icon">
              <svg class="theme-svg theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              <svg class="theme-svg theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            </span>
            <span class="theme-toggle-label" id="themeToggleLabel">Dark</span>
          </button>

          <a href="https://t.me/Reza_S86" target="_blank" rel="noopener" class="glass-btn header-tg-link">
            <svg class="tg-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.77-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>
            <span>Telegram</span>
          </a>

          <a href="https://t.me/Reza_S86" target="_blank" rel="noopener" class="glass-btn header-yt-btn">
            <svg class="yt-svg" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            <span>YouTube</span>
          </a>
        </div>
      </div>
    </header>

    <!-- ================= MAIN CONTENT AREA ================= -->
    <main class="main-content">

      <!-- ================= VIEW 1: HOME ================= -->
      <div id="viewHome" class="view-page active">
        <section class="hero-section">
          <div class="hero-left">
            <div class="hero-tag">FREE &amp; FAST PROXIES</div>
            <h1 class="hero-title">
              Free <span class="accent-red">Reza</span><br>Gate
            </h1>
            <p class="hero-desc">
              High-speed, secure and reliable V2Ray &amp; Sing-box configs.<br>
              Stream movies, game online, and bypass censorship without limits.
            </p>
          </div>
        </section>

        <!-- SINGLE Auto-Detected Location & Server Status Card -->
        <section class="location-preview-section">
          <div class="location-card glass-panel">
            <div class="location-card-left">
              <div class="location-pin-wrap">
                <svg class="pin-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div class="location-details">
                <div class="location-subtitle">AUTO-DETECTED SERVER LOCATION</div>
                <h3 class="location-name" id="homeLocation">Detecting Server Location...</h3>
                <div class="location-badges-row">
                  <span class="badge-status-online">
                    <span class="status-dot"></span>
                    <span>Online &amp; Active</span>
                  </span>
                  <span class="badge-pill">VLESS</span>
                  <span class="badge-pill">Trojan</span>
                  <span class="badge-pill">Shadowsocks</span>
                  <span class="badge-pill">Reality</span>
                  <span class="badge-pill">gRPC</span>
                </div>
              </div>
            </div>

            <div class="location-card-right">
              <div class="quick-stats-row">
                <div class="quick-stat">
                  <span class="qs-label">PORT</span>
                  <strong class="qs-value" id="homePort">--</strong>
                </div>
                <div class="quick-stat">
                  <span class="qs-label">UPTIME</span>
                  <strong class="qs-value" id="homeUptime">--</strong>
                </div>
              </div>
              <a href="#/nodes" class="btn-view-nodes glass-btn">
                <span>Explore Configs</span>
                <span class="arrow">&rarr;</span>
              </a>
            </div>
          </div>
        </section>

        <!-- Features Bar at Bottom -->
        <section class="features-bar-section">
          <div class="features-bar-card glass-panel">
            <div class="feature-cell">
              <div class="feature-icon-wrap">
                <svg class="feat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              </div>
              <div class="feature-text">
                <div class="feat-title">High Speed</div>
                <div class="feat-sub">Optimized for 4K streaming</div>
              </div>
            </div>

            <div class="feature-cell">
              <div class="feature-icon-wrap">
                <svg class="feat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
              </div>
              <div class="feature-text">
                <div class="feat-title">Secure &amp; Private</div>
                <div class="feat-sub">Zero logs, full encryption</div>
              </div>
            </div>

            <div class="feature-cell">
              <div class="feature-icon-wrap">
                <svg class="feat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              </div>
              <div class="feature-text">
                <div class="feat-title">Multiplexed Port</div>
                <div class="feat-sub">All protocols over 1 port</div>
              </div>
            </div>

            <div class="feature-cell">
              <div class="feature-icon-wrap">
                <svg class="feat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              </div>
              <div class="feature-text">
                <div class="feat-title">100% Free</div>
                <div class="feat-sub">By Reza Panel</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- ================= VIEW: USAGE (TRAFFIC METER) ================= -->
      <div id="viewUsage" class="view-page">
        <section class="subs-container-card glass-panel bku">
          <div class="section-top-row">
            <div class="section-title-wrap">
              <span class="red-bar-indicator"></span>
              <h2 class="section-heading">Traffic Usage</h2>
            </div>
            <div class="server-status-tag bku-live" title="Live speed (all configs)">
              <span class="status-dot"></span>
              <span>&uarr; <b id="bkuLiveUp">0 B/s</b> &nbsp; &darr; <b id="bkuLiveDown">0 B/s</b></span>
            </div>
          </div>
          <p class="subs-caption">
            Data passing through your configs (upload + download). The month resets at 00:00 UTC on the 1st, like Replit's meter.
          </p>

          <div class="bku-limit" id="bkuLimit" hidden>
            <div class="bku-limit-top">
              <span id="bkuLimitText">&ndash;</span>
              <span id="bkuLimitPct">&ndash;</span>
            </div>
            <div class="bku-bar"><div class="bku-bar-fill" id="bkuBar"></div></div>
            <div class="bku-limit-msg" id="bkuLimitMsg"></div>
          </div>

          <div class="bku-cards">
            <div class="bku-card glass-panel">
              <div class="bku-card-label">Today <span class="bku-muted">(UTC)</span></div>
              <div class="bku-card-total" id="bkuDayTotal">&ndash;</div>
              <div class="bku-card-split"><span>&uarr; <b id="bkuDayUp">&ndash;</b></span><span>&darr; <b id="bkuDayDown">&ndash;</b></span></div>
            </div>
            <div class="bku-card glass-panel">
              <div class="bku-card-label">This month <span class="bku-muted" id="bkuMonthKey"></span></div>
              <div class="bku-card-total" id="bkuMonthTotal">&ndash;</div>
              <div class="bku-card-split"><span>&uarr; <b id="bkuMonthUp">&ndash;</b></span><span>&darr; <b id="bkuMonthDown">&ndash;</b></span></div>
            </div>
            <div class="bku-card glass-panel">
              <div class="bku-card-label">All time</div>
              <div class="bku-card-total" id="bkuAllTotal">&ndash;</div>
              <div class="bku-card-split"><span>&uarr; <b id="bkuAllUp">&ndash;</b></span><span>&darr; <b id="bkuAllDown">&ndash;</b></span></div>
            </div>
          </div>

          <div class="bku-table-wrap glass-panel">
            <table class="bku-table">
              <thead>
                <tr><th>Config</th><th>Live</th><th>Today</th><th>Month &uarr;</th><th>Month &darr;</th><th>Month total</th><th>All time</th></tr>
              </thead>
              <tbody id="bkuRows"></tbody>
              <tfoot id="bkuFoot"></tfoot>
            </table>
          </div>

          <div class="bku-note">
            <b>Estimate only.</b> Counted inside the panel (all config traffic, both directions). Replit's <b>Account &rarr; Usage</b> page is the real meter.
            Saved in the data folder: it survives restarts but resets when you <b>Publish</b> again &mdash; use &ldquo;Sync&rdquo; to match Replit's number.
            <div class="bku-fa" dir="rtl">این عدد تخمینیه؛ عدد واقعی رو توی صفحه‌ی Usage حساب Replit ببین. با هر Publish دوباره صفر میشه.</div>
          </div>

          <div class="bku-actions">
            <div class="bku-sync">
              <span>Sync this month with Replit:</span>
              <input id="bkuSyncGb" type="number" min="0" step="0.01" inputmode="decimal" placeholder="GiB used" aria-label="GiB used this month">
              <button type="button" id="bkuSyncBtn" class="bku-btn glass-btn">Set</button>
            </div>
            <button type="button" id="bkuResetBtn" class="bku-btn bku-btn-soft glass-btn">Reset counter</button>
          </div>
          <div class="bku-foot-meta" id="bkuMeta"></div>
        </section>
      </div>

      <!-- ================= VIEW 2: SUB (SUBSCRIPTION LINKS) ================= -->
      <div id="viewSubs" class="view-page">
        <section class="subs-container-card glass-panel">
          <div class="section-top-row">
            <div class="section-title-wrap">
              <span class="red-bar-indicator"></span>
              <h2 class="section-heading">Subscription Links</h2>
            </div>
            <div class="server-status-tag">
              <span class="status-dot"></span>
              <span id="statEngines">sing-box</span>
            </div>
          </div>
          <p class="subs-caption">
            Import all server nodes into v2rayN, v2rayNG, Hiddify, Clash, Streisand, or Sing-box.
          </p>

          <!-- Protocol Mode Selector -->
          <div class="proto-selector-wrap">
            <span class="proto-label">Subscription Protocol:</span>
            <div class="proto-toggle-group glass-panel">
              <button type="button" id="btnProtoHttp" class="proto-btn active" title="Best for v2rayN (Windows), Hiddify, and raw IP:port">
                <span class="proto-dot"></span>
                HTTP (v2rayN / Windows)
              </button>
              <button type="button" id="btnProtoHttps" class="proto-btn" title="For SSL reverse proxy or custom domain">
                <span class="proto-dot"></span>
                HTTPS (SSL Proxy)
              </button>
            </div>
          </div>

          <!-- Client Compatibility Notice Banner -->
          <div class="v2rayng-notice-banner glass-panel">
            <div class="notice-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
              </svg>
            </div>
            <div class="notice-content">
              <strong>Android v2rayNG:</strong> Use <strong>HTTPS sub</strong> if HTTP update fails (Android blocks cleartext HTTP by default). For v2rayN on Windows with raw IP:port, use <strong>HTTP</strong>.
            </div>
          </div>

          <!-- Server Metrics Bar -->
          <div class="server-metrics-strip">
            <div class="metric-box glass-panel">
              <span class="metric-label">Location</span>
              <strong class="metric-val" id="statLocation">Detecting...</strong>
            </div>
            <div class="metric-box glass-panel">
              <span class="metric-label">Port</span>
              <strong class="metric-val" id="statPort">--</strong>
            </div>
            <div class="metric-box glass-panel">
              <span class="metric-label">Host / IP</span>
              <strong class="metric-val" id="statHost">--</strong>
            </div>
            <div class="metric-box glass-panel">
              <span class="metric-label">Uptime</span>
              <strong class="metric-val" id="statUptime">--</strong>
            </div>
          </div>

          <!-- Subscriptions List -->
          <div class="sub-items-list">
            <!-- 1. Main Compat Sub -->
            <div class="sub-row-card glass-panel">
              <div class="sub-meta-header">
                <span class="badge-recommended">Recommended</span>
                <strong class="sub-client-name">v2rayN / v2rayNG / Hiddify / Streisand</strong>
                <span class="sub-compat-badge" id="compatBadge">(v2rayN / Windows Ready)</span>
              </div>
              <div class="sub-action-group">
                <input type="text" id="urlSubCompat" readonly class="glass-input">
                <button type="button" class="btn-copy glass-btn" data-action="copy-input" data-target="urlSubCompat">Copy Sub</button>
                <button type="button" class="btn-qr glass-btn" data-action="qr-input" data-target="urlSubCompat" title="QR Code">QR</button>
              </div>
            </div>

            <!-- 2. Clash Meta / Mihomo -->
            <div class="sub-row-card glass-panel">
              <div class="sub-meta-header">
                <span class="badge-clash">Clash Meta / Mihomo</span>
                <strong class="sub-client-name">Clash Verge Rev / Flclash / Mihomo</strong>
              </div>
              <div class="sub-action-group">
                <input type="text" id="urlClash" readonly class="glass-input">
                <button type="button" class="btn-copy glass-btn" data-action="copy-input" data-target="urlClash">Copy Clash</button>
                <button type="button" class="btn-qr glass-btn" data-action="qr-input" data-target="urlClash" title="QR Code">QR</button>
              </div>
            </div>

            <!-- 3. Sing-box Client JSON Outbounds -->
            <div class="sub-row-card glass-panel">
              <div class="sub-meta-header">
                <span class="badge-singbox">Sing-box Client</span>
                <strong class="sub-client-name">Sing-box JSON Outbounds</strong>
              </div>
              <div class="sub-action-group">
                <input type="text" id="urlSb" readonly class="glass-input">
                <button type="button" class="btn-copy glass-btn" data-action="copy-input" data-target="urlSb">Copy URL</button>
              </div>
            </div>

            <!-- 4. Full / Advanced Sub -->
            <div class="sub-row-card glass-panel">
              <div class="sub-meta-header">
                <span class="badge-advanced">Full Sub</span>
                <strong class="sub-client-name">All Protocols (Advanced)</strong>
              </div>
              <div class="sub-action-group">
                <input type="text" id="urlSubFull" readonly class="glass-input">
                <button type="button" class="btn-copy glass-btn" data-action="copy-input" data-target="urlSubFull">Copy Full</button>
              </div>
            </div>

            <!-- 5. WireGuard Configuration -->
            <div class="sub-row-card glass-panel" id="subRowWg">
              <div class="sub-meta-header">
                <span class="badge-wg">WireGuard</span>
                <strong class="sub-client-name">WireGuard Profile (.conf)</strong>
              </div>
              <div class="sub-action-group">
                <input type="text" id="urlWgConf" readonly class="glass-input">
                <button type="button" class="btn-copy glass-btn" data-action="copy-input" data-target="urlWgConf">Copy URL</button>
                <a href="/knight/wg.conf" id="btnDownloadWg" download="wg0.conf" class="btn-download glass-btn">Download</a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- ================= VIEW 3: NODE (INDIVIDUAL CONFIGS) ================= -->
      <div id="viewNodes" class="view-page">
        <section class="nodes-container-card glass-panel">
          <div class="section-top-row">
            <div class="section-title-wrap">
              <span class="red-bar-indicator"></span>
              <h2 class="section-heading">Available Nodes &amp; Configs</h2>
            </div>
            <div class="server-status-tag">
              <svg class="location-mini-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span id="nodesLocation">Detecting...</span>
            </div>
          </div>
          <p class="subs-caption">
            Copy direct config links or scan QR codes individually into v2rayNG, v2rayN, or Hiddify.
          </p>

          <!-- Dynamic Node Cards Grid -->
          <div id="nodesContainer" class="nodes-grid">
            <div class="nodes-loading">
              <span class="spinner"></span>
              <span>Loading available nodes...</span>
            </div>
          </div>
        </section>
      </div>

    </main>
  </div>

  <!-- Mobile Bottom Navigation Bar (Home + Sub + Node + Usage) -->
  <nav class="mobile-nav-bar" id="mobileNav">
    <a href="#/home" class="mob-link active" data-page="home">
      <svg class="mob-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
      <span>Home</span>
    </a>
    <a href="#/subs" class="mob-link" data-page="subs">
      <svg class="mob-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
      <span>Sub</span>
    </a>
    <a href="#/nodes" class="mob-link" data-page="nodes">
      <svg class="mob-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M4 6h16V4H4v2zm0 5h16v-2H4v2zm0 5h16v-2H4v2zm0 5h16v-2H4v2z"/></svg>
      <span>Node</span>
    </a>
    <a href="#/usage" class="mob-link" data-page="usage">
      <svg class="mob-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/></svg>
      <span>Usage</span>
    </a>
  </nav>

  <!-- QR Code Modal -->
  <div id="qrModal" class="cinema-modal-backdrop">
    <div class="cinema-modal-box glass-panel">
      <div class="modal-top">
        <h3 id="qrModalTitle">Scan QR Code</h3>
        <button type="button" class="btn-close-modal" id="qrCloseBtn">&times;</button>
      </div>
      <div class="modal-center">
        <div id="qrcodeWrapper"></div>
        <p class="qr-notice">Scan in v2rayN, v2rayNG, Hiddify, or Streisand.</p>
      </div>
    </div>
  </div>

  <!-- Toast Notification -->
  <div id="bkToast" class="cinema-toast glass-panel"></div>

  <script src="/knight-assets/app.js"></script>
</body>
</html>`,
  appCss: `/* ====================================================================
   BLUE KNIGHT GATE — CUSTOM GLASSMORPHISM UI
   ==================================================================== */

:root {
  --font-family: 'Vazirmatn', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  
  /* DEFAULT THEME (DARK) - Purple Mountain Palette */
  --bg-image: url('/knight-assets/bg-dark.jpg');
  --bg-color: #0E0B1D;
  
  /* Glassmorphism variables */
  --glass-bg: rgba(42, 30, 77, 0.4);
  --glass-border: rgba(139, 124, 199, 0.25);
  --glass-blur: blur(16px);
  --glass-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);

  --primary-red: #8B7CC7;
  --primary-red-hover: #C9C2E3;
  --red-glow: 0 0 20px rgba(139, 124, 199, 0.6);

  --text-white: #FFFFFF;
  --text-gray: #C9C2E3;
  --text-muted: #8B7CC7;

  --btn-secondary-bg: rgba(42, 30, 77, 0.6);
  --btn-secondary-border: rgba(139, 124, 199, 0.4);

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-xl: 24px;
}

/* ================= THEME 2: COZY - Green Mist Palette ================= */
[data-theme="cozy"],
body[data-theme="cozy"],
body.theme-cozy {
  --bg-image: url('/knight-assets/bg-cozy.jpg');
  --bg-color: #0F2A1D;

  --glass-bg: rgba(55, 85, 52, 0.4);
  --glass-border: rgba(107, 144, 113, 0.3);
  --glass-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.45);

  --primary-red: #AEC3B0;
  --primary-red-hover: #E3EED4;
  --red-glow: 0 0 20px rgba(174, 195, 176, 0.4);

  --text-white: #E3EED4;
  --text-gray: #AEC3B0;
  --text-muted: #6B9071;

  --btn-secondary-bg: rgba(55, 85, 52, 0.6);
  --btn-secondary-border: rgba(107, 144, 113, 0.5);
}

/* ================= BASICS & RESET ================= */
html {
  overflow-x: hidden;
  max-width: 100%;
  width: 100%;
  box-sizing: border-box;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  overflow-x: hidden;
  max-width: 100%;
  width: 100%;
}

body {
  background-color: var(--bg-color);
  background-image: var(--bg-image);
  background-repeat: no-repeat;
  background-position: center top;
  background-size: cover;
  background-attachment: fixed;
  color: var(--text-white);
  font-family: var(--font-family);
  min-height: 100vh;
  line-height: 1.6;
  position: relative;
  -webkit-font-smoothing: antialiased;
  transition: background-image 0.5s ease, background-color 0.5s ease;
}

/* Scrollbar */
::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.3); }
::-webkit-scrollbar-thumb { background: var(--primary-red); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: var(--primary-red-hover); }

/* Background Atmosphere */
.cinema-bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
}

.ambient-glow {
  position: absolute;
  top: -120px;
  left: 25%;
  width: 650px;
  height: 480px;
  background: radial-gradient(circle, var(--red-glow) 0%, transparent 70%);
  filter: blur(80px);
  opacity: 0.4;
}

.ambient-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, transparent 20%, rgba(0, 0, 0, 0.7) 100%);
}

.app-container {
  max-width: 1240px;
  margin: 0 auto;
  padding: 24px 24px 90px; /* Bottom padding for mobile nav */
}

/* ================= GLASSMORPHISM UTILITIES ================= */
.glass-panel {
  background: var(--glass-bg) !important;
  backdrop-filter: var(--glass-blur) !important;
  -webkit-backdrop-filter: var(--glass-blur) !important;
  border: 1px solid var(--glass-border) !important;
  box-shadow: var(--glass-shadow) !important;
  border-radius: var(--radius-lg);
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.glass-panel:hover {
  border-color: var(--primary-red);
  box-shadow: 0 12px 40px 0 rgba(0, 0, 0, 0.5), var(--red-glow);
}

.glass-btn {
  background: var(--btn-secondary-bg);
  backdrop-filter: blur(10px);
  border: 1px solid var(--btn-secondary-border);
  color: var(--text-white);
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
  cursor: pointer;
}

.glass-btn:hover {
  background: var(--primary-red);
  color: #fff;
  box-shadow: var(--red-glow);
}

.glass-input {
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(5px);
  border: 1px solid var(--glass-border);
  color: var(--text-white);
  border-radius: var(--radius-md);
  padding: 10px 14px;
  font-family: monospace;
  outline: none;
  transition: border-color 0.3s ease;
}

.glass-input:focus {
  border-color: var(--primary-red);
  box-shadow: 0 0 10px rgba(139, 124, 199, 0.2);
}

/* ================= NEW HEADER (Reza Panel Card) ================= */
.glass-header-wrap {
  width: 100%;
  margin-bottom: 32px;
  display: flex;
  justify-content: center;
}

.glass-profile-card {
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  border-radius: var(--radius-xl);
  padding: 24px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 600px;
  text-align: center;
  transition: all 0.3s ease;
}

.glass-profile-card:hover {
  border-color: var(--primary-red);
}

.profile-top-row {
  display: flex;
  align-items: center;
  gap: 18px;
}

.profile-logo-circle {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: 2px solid var(--primary-red);
  box-shadow: var(--red-glow);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,0.5);
}

.profile-logo-img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* This makes the image crop perfectly inside the circle */
  object-position: center 20%;
}

.profile-title-area {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.profile-main-title {
  font-size: 2.2rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  line-height: 1.1;
  color: var(--text-white);
  background: linear-gradient(135deg, var(--text-white), var(--text-gray));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.profile-sub-title {
  font-size: 0.9rem;
  color: var(--text-gray);
  font-weight: 600;
  margin-top: 4px;
}

.profile-actions-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
  padding-top: 16px;
  border-top: 1px solid var(--glass-border);
}

.profile-actions-row .glass-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  font-size: 0.85rem;
  font-weight: 700;
}

.theme-toggle-icon { display: flex; align-items: center; justify-content: center; }
.theme-svg { width: 16px; height: 16px; }
.theme-icon-moon { display: block; color: var(--text-gray); }
.theme-icon-sun { display: none; color: var(--text-white); }

[data-theme="cozy"] .theme-icon-moon, body.theme-cozy .theme-icon-moon { display: none; }
[data-theme="cozy"] .theme-icon-sun, body.theme-cozy .theme-icon-sun { display: block; }

.header-tg-link .tg-svg { width: 16px; height: 16px; fill: currentColor; }
.header-yt-btn .yt-svg { width: 16px; height: 16px; fill: currentColor; }
.header-yt-btn { background: var(--primary-red); color: #0E0B1D; border-color: transparent; }
.header-yt-btn:hover { background: var(--primary-red-hover); color: #0E0B1D; }

/* ================= MAIN CONTENT ================= */
.main-content { width: 100%; }

.view-page { display: none; animation: fadeIn 0.3s ease-in-out; }
.view-page.active { display: block; }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ================= VIEW 1: HOME ================= */
.hero-section {
  padding: 20px 0 40px;
  text-align: center;
}

.hero-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.hero-tag {
  display: inline-flex;
  padding: 6px 16px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 800;
  color: var(--primary-red-hover);
  letter-spacing: 0.08em;
  backdrop-filter: blur(5px);
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--text-white);
}

.accent-red { color: var(--primary-red); }

.hero-desc {
  font-size: 1.1rem;
  color: var(--text-gray);
  line-height: 1.6;
  max-width: 600px;
}

/* Location Preview */
.location-preview-section { margin-bottom: 32px; }

.location-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 28px 32px;
}

.location-card-left { display: flex; align-items: center; gap: 20px; }

.location-pin-wrap {
  width: 56px;
  height: 56px;
  background: var(--btn-secondary-bg);
  border: 1px solid var(--glass-border);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pin-svg { width: 26px; height: 26px; color: var(--primary-red); }

.location-details { display: flex; flex-direction: column; gap: 6px; }
.location-subtitle { font-size: 0.72rem; font-weight: 800; color: var(--text-muted); letter-spacing: 0.08em; text-transform: uppercase; }
.location-name { font-size: 1.4rem; font-weight: 800; color: var(--text-white); }

.location-badges-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 4px; }

.badge-status-online {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: rgba(34, 197, 94, 0.15);
  border: 1px solid rgba(34, 197, 94, 0.4);
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #4ade80;
}

.status-dot { width: 6px; height: 6px; background: #22c55e; border-radius: 50%; box-shadow: 0 0 6px #22c55e; }

.badge-pill {
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-gray);
}

.location-card-right { display: flex; align-items: center; gap: 32px; }
.quick-stats-row { display: flex; align-items: center; gap: 24px; }
.quick-stat { display: flex; flex-direction: column; gap: 2px; text-align: right; }
.qs-label { font-size: 0.7rem; color: var(--text-muted); font-weight: 700; letter-spacing: 0.05em; }
.qs-value { font-size: 1.1rem; font-weight: 800; color: var(--text-white); }

.btn-view-nodes {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

/* Features Bar */
.features-bar-section { margin-bottom: 24px; }

.features-bar-card {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 24px;
}

.feature-cell { display: flex; align-items: center; gap: 16px; }

.feature-icon-wrap {
  width: 46px;
  height: 46px;
  background: var(--btn-secondary-bg);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--primary-red);
}

.feat-svg { width: 22px; height: 22px; }
.feat-title { font-size: 0.95rem; font-weight: 700; color: var(--text-white); }
.feat-sub { font-size: 0.78rem; color: var(--text-gray); }

/* ================= VIEW 2 & 3: SUB/NODES ================= */
.subs-container-card, .nodes-container-card {
  padding: 32px;
  margin-bottom: 24px;
}

.section-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title-wrap { display: flex; align-items: center; gap: 12px; }

.red-bar-indicator {
  width: 5px;
  height: 28px;
  background: var(--primary-red);
  border-radius: 3px;
  box-shadow: var(--red-glow);
}

.section-heading { font-size: 1.5rem; font-weight: 800; color: var(--text-white); }

.server-status-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: var(--btn-secondary-bg);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  font-size: 0.82rem;
  color: var(--text-gray);
  font-weight: 600;
}

.location-mini-svg { width: 14px; height: 14px; color: var(--primary-red); }
.subs-caption { font-size: 0.95rem; color: var(--text-gray); margin-bottom: 24px; max-width: 700px; }

/* Proto Selector */
.proto-selector-wrap { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 20px; }
.proto-label { font-size: 0.9rem; font-weight: 600; color: var(--text-gray); }
.proto-toggle-group { display: inline-flex; padding: 4px; gap: 4px; border-radius: var(--radius-lg); }

.proto-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  color: var(--text-gray);
  padding: 8px 16px;
  border-radius: var(--radius-md);
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.proto-btn:hover { color: var(--text-white); background: rgba(255, 255, 255, 0.05); }
.proto-btn.active { background: var(--primary-red); color: #0E0B1D; box-shadow: 0 2px 10px rgba(0,0,0,0.3); }
.proto-dot { width: 8px; height: 8px; border-radius: 50%; background: #10b981; }
.proto-btn.active .proto-dot { background: #0E0B1D; }

/* Notice Banner */
.v2rayng-notice-banner {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 20px;
  margin-bottom: 24px;
  color: var(--text-white);
  font-size: 0.9rem;
  border-radius: var(--radius-lg);
}

.notice-icon { width: 22px; height: 22px; color: var(--primary-red); flex-shrink: 0; margin-top: 2px; }
.notice-content strong { color: var(--primary-red-hover); }

/* Server Metrics */
.server-metrics-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.metric-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 20px;
}

.metric-label { font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
.metric-val { font-size: 1.1rem; font-weight: 800; color: var(--text-white); }

/* Sub Items */
.sub-items-list { display: flex; flex-direction: column; gap: 16px; }

.sub-row-card { padding: 20px 24px; }

.sub-meta-header { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; flex-wrap: wrap; }
.sub-client-name { font-size: 1rem; font-weight: 700; color: var(--text-white); }
.sub-compat-badge { font-size: 0.8rem; color: var(--text-gray); }

.badge-recommended, .badge-clash, .badge-singbox, .badge-advanced, .badge-wg {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 800;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid var(--glass-border);
  color: var(--text-white);
}

.badge-recommended { background: var(--primary-red); color: #0E0B1D; border: none; }

.sub-action-group { display: flex; align-items: center; gap: 12px; }
.sub-action-group input { flex: 1; }

.btn-copy, .btn-qr, .btn-download {
  padding: 10px 20px;
  font-size: 0.85rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  white-space: nowrap;
}

/* Nodes Grid */
.nodes-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 20px; }

.node-item-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
}

.node-card-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.node-card-title-group { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.node-remark-title { font-size: 0.95rem; font-weight: 700; color: var(--text-white); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.node-badges-group { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }

.proto-badge {
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid var(--glass-border);
  color: var(--text-white);
}

.node-badge-tag {
  padding: 3px 8px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-gray);
}

.node-card-meta { display: flex; align-items: center; gap: 12px; }
.node-location-tag { display: inline-flex; align-items: center; gap: 6px; font-size: 0.8rem; color: var(--text-gray); }
.loc-icon { width: 14px; height: 14px; color: var(--primary-red); }

.node-uri-box { width: 100%; }
.node-uri-input { width: 100%; font-size: 0.8rem; }

.node-actions-row { display: flex; align-items: center; gap: 8px; }

.btn-node-copy, .btn-node-qr, .btn-node-dl {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 14px;
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
}

.btn-node-copy { flex: 1; }
.btn-action-svg { width: 15px; height: 15px; }

.nodes-loading, .no-nodes-msg {
  grid-column: 1 / -1;
  padding: 40px 20px;
  text-align: center;
  color: var(--text-gray);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.spinner {
  width: 30px;
  height: 30px;
  border: 3px solid rgba(255, 255, 255, 0.1);
  border-top-color: var(--primary-red);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

/* ================= USAGE METER (BKU) ================= */
.bku-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px; }
.bku-card { padding: 20px; display: flex; flex-direction: column; gap: 8px; }
.bku-card-label { font-size: 0.85rem; font-weight: 700; color: var(--text-gray); }
.bku-card-total { font-size: 1.6rem; font-weight: 800; color: var(--text-white); }
.bku-card-split { display: flex; gap: 16px; font-size: 0.85rem; color: var(--text-gray); }
.bku-card-split b { color: var(--text-white); }

.bku-table-wrap { overflow-x: auto; margin-bottom: 24px; padding: 8px; }
.bku-table { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.9rem; }
.bku-table th, .bku-table td { padding: 12px 16px; border-bottom: 1px solid var(--glass-border); color: var(--text-white); }
.bku-table th { font-weight: 700; color: var(--text-gray); text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.05em; }

.bku-note {
  background: rgba(0, 0, 0, 0.2);
  padding: 16px;
  border-radius: var(--radius-md);
  font-size: 0.85rem;
  color: var(--text-gray);
  border: 1px solid var(--glass-border);
  margin-bottom: 24px;
  line-height: 1.6;
}
.bku-fa { margin-top: 8px; color: var(--text-muted); font-size: 0.8rem; }

.bku-actions { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; }
.bku-sync { display: flex; align-items: center; gap: 10px; font-size: 0.9rem; color: var(--text-gray); }
.bku-sync input { width: 100px; padding: 8px 12px; }

.bku-btn {
  padding: 8px 16px;
  font-size: 0.85rem;
  font-weight: 700;
}
.bku-btn-soft { background: transparent; }

/* ================= MODAL & TOAST ================= */
.cinema-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(10px);
  z-index: 999;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.cinema-modal-backdrop.active { display: flex; }

.cinema-modal-box {
  width: 100%;
  max-width: 400px;
  padding: 24px;
  animation: modalScale 0.25s ease;
}

@keyframes modalScale {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

.modal-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
.modal-top h3 { font-size: 1.2rem; font-weight: 800; color: var(--text-white); }
.btn-close-modal { background: none; border: none; color: var(--text-gray); font-size: 2rem; line-height: 1; cursor: pointer; }
.btn-close-modal:hover { color: var(--primary-red); }

.modal-center { display: flex; flex-direction: column; align-items: center; gap: 16px; }
#qrcodeWrapper { padding: 12px; background: #fff; border-radius: var(--radius-lg); }
#qrcodeWrapper img { display: block; }
.qr-notice { font-size: 0.85rem; color: var(--text-gray); text-align: center; }

.cinema-toast {
  position: fixed;
  bottom: 90px;
  left: 50%;
  transform: translateX(-50%) translateY(40px);
  padding: 12px 24px;
  color: var(--text-white);
  font-size: 0.9rem;
  font-weight: 700;
  pointer-events: none;
  opacity: 0;
  transition: all 0.3s ease;
  z-index: 1000;
}
.cinema-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

/* ================= MOBILE NAV BAR ================= */
.mobile-nav-bar {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  border-top: 1px solid var(--glass-border);
  z-index: 100;
  align-items: center;
  justify-content: space-around;
  padding: 0 16px;
  box-sizing: border-box;
}

.mob-link { display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--text-gray); text-decoration: none; font-size: 0.75rem; font-weight: 700; transition: color 0.2s; }
.mob-icon { width: 22px; height: 22px; }
.mob-link.active { color: var(--primary-red); }
.mob-link.active .mob-icon { filter: drop-shadow(0 0 6px var(--primary-red)); }

/* ================= RESPONSIVE ================= */
@media (max-width: 900px) {
  .location-card { flex-direction: column; align-items: flex-start; gap: 20px; }
  .location-card-right { width: 100%; justify-content: space-between; }
  .features-bar-card { grid-template-columns: repeat(2, 1fr); }
  .server-metrics-strip { grid-template-columns: repeat(2, 1fr); }
  .bku-cards { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .app-container { padding-bottom: 100px; }
  .mobile-nav-bar { display: flex; }
  .hero-title { font-size: 2.8rem; }
  .profile-top-row { flex-direction: column; text-align: center; gap: 12px; }
  .profile-title-area { align-items: center; text-align: center; }
  .profile-main-title { font-size: 2rem; }
  .features-bar-card { grid-template-columns: 1fr; gap: 16px; }
  .location-card-right { flex-direction: column; align-items: flex-start; gap: 16px; }
  .quick-stats-row { width: 100%; justify-content: space-between; }
  .btn-view-nodes { width: 100%; justify-content: center; }
  .server-metrics-strip { grid-template-columns: 1fr; }
  .sub-action-group { flex-direction: column; align-items: stretch; }
  .sub-action-group input { width: 100%; }
  .btn-copy, .btn-qr, .btn-download { width: 100%; }
  .nodes-grid { grid-template-columns: 1fr; }
  .bku-actions { flex-direction: column; align-items: stretch; }
  .bku-sync { flex-direction: column; align-items: stretch; }
  .bku-sync input { width: 100%; }
}
`
};

// بقیه کدهای بک‌اند (سرور، روت‌ها و...) بدون تغییر باقی می‌مانند.
// از آنجا که شما فقط درخواست تغییرات ظاهری (UI) را داشتید، نیازی به تغییر منطق بک‌اند نیست.