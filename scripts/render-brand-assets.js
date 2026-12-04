"use strict";

/**
 * Generates SpeedMint icons, store promotional banners, feature screenshots,
 * and web-optimized WebP/JPEG variants using headless Chrome and Python Pillow.
 *
 * Why this exists:
 * Keeps extension icons, Chrome Web Store graphics, and website showcase images
 * synchronized in a unified crimson/cobalt studio theme with exact pixel sizes.
 */

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const rootDir = path.resolve(__dirname, "..");
const tempDir = path.join(os.tmpdir(), "speedmint-brand-assets");

const chromeCandidates = [
  process.env.CHROME_PATH,
  path.join(process.env.ProgramFiles || "", "Google", "Chrome", "Application", "chrome.exe"),
  path.join(process.env["ProgramFiles(x86)"] || "", "Google", "Chrome", "Application", "chrome.exe"),
  path.join(process.env.LocalAppData || "", "Google", "Chrome", "Application", "chrome.exe")
].filter(Boolean);

const chromePath = chromeCandidates.find((candidate) => fs.existsSync(candidate));

if (!chromePath) {
  throw new Error("Google Chrome was not found. Set CHROME_PATH to render brand assets.");
}

fs.rmSync(tempDir, { recursive: true, force: true });
fs.mkdirSync(tempDir, { recursive: true });

const toFileUrl = (filePath) => `file:///${filePath.replace(/\\/g, "/").replace(/ /g, "%20")}`;

const ensureParentDir = (filePath) => {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
};

const escapeAttr = (value) => String(value).replace(/"/g, "&quot;");

const readPngSize = (filePath) => {
  const buffer = fs.readFileSync(filePath);
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20)
  };
};

/**
 * Renders the circular SpeedMint play-dial SVG logo mark.
 * @param {string} className - Optional extra CSS class name.
 * @returns {string} Inline SVG markup.
 */
const logoSvg = (className = "") => `
  <svg class="logo-svg ${className}" viewBox="0 0 1024 1024" aria-hidden="true">
    <circle cx="512" cy="512" r="452" fill="#080a0f"></circle>
    <circle cx="512" cy="512" r="452" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="30"></circle>
    <path d="M276 722a348 348 0 1 1 486 0" fill="none" stroke="#ff315a" stroke-width="104" stroke-linecap="round"></path>
    <path d="M420 322v380l292-190z" fill="#f8fbff"></path>
  </svg>
`;

const brandBlock = (modifier = "", name = "SpeedMint", tagline = "Video Speed Controller") => `
  <div class="brand-lockup ${modifier}">
    ${logoSvg("brand-logo")}
    <div>
      <strong>${name}</strong>
      <span>${tagline}</span>
    </div>
  </div>
`;

const speedGauge = (value = "2.5x", label = "Playback speed", deg = 118) => `
  <div class="speed-gauge" style="background:conic-gradient(var(--accent) 0 ${deg}deg, rgba(255,255,255,.13) ${deg}deg 360deg);">
    <div class="speed-gauge-inner">
      <strong>${value}</strong>
      <span>${label}</span>
    </div>
  </div>
`;

const featureCard = ({ title, text, tone = "accent", key = "" }) => `
  <div class="feature-card">
    <span class="feature-dot ${tone}"></span>
    <div>
      <strong>${title}</strong>
      <p>${text}</p>
    </div>
    ${key ? `<kbd>${key}</kbd>` : ""}
  </div>
`;

/**
 * Renders an annotated callout pill matching the neon-bordered badge aesthetic.
 * @param {object} opts - Callout positioning, label lines, and color tone.
 * @returns {string} Callout pill HTML.
 */
const calloutBadge = ({ text, tone = "violet", style = "" }) => `
  <div class="callout-pill ${tone}" style="${escapeAttr(style)}">${text}</div>
`;

const compactControl = (style = "") => `
  <div class="compact-control neon-card" style="${escapeAttr(style)}">
    <div class="compact-head">
      ${logoSvg("compact-logo")}
      <span>SpeedMint</span>
      <i></i>
    </div>
    <div class="compact-body">
      <button>-</button>
      ${speedGauge("2.5x", "Playback speed", 118)}
      <button>+</button>
    </div>
    <div class="compact-presets">
      <span>0.5x</span><span>1x</span><span class="active">2.5x</span><span>5x</span>
    </div>
  </div>
`;

const popupMock = ({ variant = "control", style = "", className = "", activeRate = "2.5x", showControlsRow = true } = {}) => {
  const tabs = ["Control", "Shortcuts", "Site", "Settings", "Insights"];
  const active = {
    control: "Control",
    shortcuts: "Shortcuts",
    settings: "Settings",
    insights: "Insights"
  }[variant] || "Control";

  const body = {
    control: `
      <div class="popup-speed-panel">
        <button>-</button>
        ${speedGauge(activeRate, "Playback speed", activeRate === "3x" ? 136 : 118)}
        <button>+</button>
      </div>
      <div class="popup-subhead"><span>Speed presets</span><em>Playing</em></div>
      <div class="popup-preset-grid">
        <span>0.25x</span><span>0.5x</span><span>1x</span><span>1.5x</span>
        <span>2x</span><span class="active">${activeRate}</span><span>5x</span><span>10x</span>
      </div>
      <div class="popup-now">
        <div><b>Now Playing</b><em>Playing</em></div>
        <p>Product demo video for focused playback</p>
        <div class="mini-progress"><i></i></div>
      </div>
    `,
    shortcuts: `
      <div class="popup-list-head"><b>Shortcuts</b><span>No conflicts</span></div>
      ${[
        ["Increase speed", "]"],
        ["Decrease speed", "["],
        ["Reset speed", "\\"],
        ["Temporary boost", "X"],
        ["Toggle widget", "Shift S"],
        ["Toggle overlay", "Shift H"]
      ].map(([label, key], index) => `
        <div class="popup-row ${index === 3 ? "highlight-row" : ""}">
          <span>${label}<small>Click keycap to edit</small></span>
          <kbd>${key}</kbd>
        </div>
      `).join("")}
    `,
    settings: `
      <div class="popup-list-head"><b>Smart Settings</b><span>Synced</span></div>
      <div class="popup-toggle-grid">
        ${[
          ["Floating widget", true],
          ["Boost mode", true],
          ["Per website", true],
          ["Overlay", true],
          ["Per channel", false],
          ["Fullscreen only", false]
        ].map(([label, enabled]) => `
          <div class="toggle-tile">
            <i class="${enabled ? "on" : ""}"></i>
            <span>${label}<small>${enabled ? "Enabled" : "Optional"}</small></span>
          </div>
        `).join("")}
      </div>
    `,
    insights: `
      <div class="popup-list-head"><b>Usage Insights</b><span>Local</span></div>
      <div class="popup-metrics">
        <div><span>Saved</span><strong>42m</strong></div>
        <div><span>Most used</span><strong>2x</strong></div>
        <div><span>Today</span><strong>18m</strong></div>
        <div><span>Average</span><strong>2.25x</strong></div>
      </div>
      <div class="popup-bars"><i style="height:36%"></i><i style="height:64%"></i><i style="height:50%"></i><i style="height:82%"></i><i style="height:60%"></i></div>
    `
  }[variant];

  return `
    <div class="popup-mock neon-card ${className}" style="${escapeAttr(style)}">
      <div class="popup-top">
        ${logoSvg("popup-logo")}
        <div><b>SpeedMint</b><span><i></i>Active</span></div>
        <div class="mock-toggle"></div>
      </div>
      ${showControlsRow ? `
        <div class="popup-tabs">
          ${tabs.map((tab) => `<span class="${tab === active ? "active" : ""}">${tab}</span>`).join("")}
        </div>
      ` : ""}
      ${body}
    </div>
  `;
};

/**
 * Renders a realistic YouTube-inspired dark HTML5 video player stage with glowing
 * red/cobalt atmosphere, crisp SVG transport controls, scrub bar, and inline widget.
 * @param {object} opts - Styling, overlay toast, inline pill speed, and caption/headline toggles.
 * @returns {string} Player frame HTML.
 */
const playerStage = ({
  style = "",
  className = "",
  chrome = "browser",
  overlay = false,
  inlineRate = "2.5x",
  showCenterPlay = true,
  heroText = "",
  heroSub = "",
  brandInScene = false
} = {}) => `
  <div class="player-stage neon-frame ${className}" style="${escapeAttr(style)}">
    ${chrome === "youtube" ? `
      <div class="yt-topbar">
        <div class="yt-left">
          <span class="yt-hamburger"><i></i><i></i><i></i></span>
          <span class="yt-badge"><svg viewBox="0 0 28 20"><rect width="28" height="20" rx="5" fill="#ff0033"/><path d="M11 5.5v9l8-4.5z" fill="#fff"/></svg></span>
          <b>YouTube</b><sup>IN</sup>
        </div>
        <div class="yt-search">Search</div>
        <div class="yt-right">
          <span class="yt-mic"></span>
          <span class="yt-ext-ring">${logoSvg("yt-ext-logo")}</span>
          <span class="yt-bell"></span>
          <span class="yt-avatar">D</span>
        </div>
      </div>
    ` : `
      <div class="browser-bar">
        <div class="window-dots"><i></i><i></i><i></i></div>
        <div class="address">video.example/player/html5</div>
        <div class="browser-actions">${logoSvg("mini-bar-logo")}<i></i></div>
      </div>
    `}
    <div class="video-canvas">
      <div class="video-glow"></div>
      ${brandInScene ? `<div class="scene-brand">${brandBlock("", "SpeedMint", "Video Speed Controller")}</div>` : ""}
      ${heroText ? `
        <div class="scene-copy">
          <h2>${heroText}</h2>
          ${heroSub ? `<p>${heroSub}</p>` : ""}
        </div>
      ` : ""}
      ${showCenterPlay ? `<div class="play-mark"></div>` : ""}
      ${overlay ? `
        <div class="video-toast neon-card">
          <strong>3.75x</strong>
          <span>Playback speed</span>
          <i></i>
        </div>
      ` : ""}
      <div class="yt-controls-wrap">
        <div class="yt-scrub"><span class="yt-scrub-fill"><i class="yt-scrub-knob"></i></span></div>
        <div class="yt-controls-bar">
          <div class="yt-ctrl-left">
            <svg viewBox="0 0 24 24"><path d="M7 5v14l11-7z" fill="currentColor"/></svg>
            <svg viewBox="0 0 24 24"><path d="M6 6v12l8.5-6zm10 0h2v12h-2z" fill="currentColor"/></svg>
            <svg viewBox="0 0 24 24"><path d="M3 10v4h4l5 5V5L7 10H3zm13.5 2c0-1.8-1-3.3-2.5-4v8c1.5-.7 2.5-2.2 2.5-4z" fill="currentColor"/></svg>
            <span class="yt-time">2:45 / 10:00</span>
          </div>
          <div class="yt-ctrl-right">
            <span class="yt-pause-pill">||</span>
            <span class="yt-cc-box"></span>
            ${inlineRate ? `
              <div class="inline-speed-pill">
                <span>&minus;</span>
                <b>${inlineRate}</b>
                <span>+</span>
              </div>
            ` : ""}
            <svg viewBox="0 0 24 24"><path d="M19.4 13a7.8 7.8 0 0 0 0-2l2-1.5-2-3.5-2.4 1a7.4 7.4 0 0 0-1.7-1L15 3.5h-4l-.3 2.5a7.4 7.4 0 0 0-1.7 1l-2.4-1-2 3.5 2 1.5a7.8 7.8 0 0 0 0 2l-2 1.5 2 3.5 2.4-1a7.4 7.4 0 0 0 1.7 1l.3 2.5h4l.3-2.5a7.4 7.4 0 0 0 1.7-1l2.4 1 2-3.5-2-1.5zM13 14.5A2.5 2.5 0 1 1 13 9.5a2.5 2.5 0 0 1 0 5z" fill="currentColor"/></svg>
            <svg viewBox="0 0 24 24"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm10 7v5h6v-5h-6z" fill="currentColor"/></svg>
            <svg viewBox="0 0 24 24"><path d="M4 9V4h5v2H6v3H4zm11-5h5v5h-2V6h-3V4zM6 18h3v2H4v-5h2v3zm12-3h2v5h-5v-2h3v-3z" fill="currentColor"/></svg>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

const shortcutPanel = (style = "") => `
  <div class="shortcut-panel neon-card" style="${escapeAttr(style)}">
    <div class="popup-top">
      ${logoSvg("popup-logo")}
      <div><b>SpeedMint</b><span><i></i>Active</span></div>
      <div class="mock-toggle"></div>
    </div>
    <div class="popup-tabs">
      <span>Control</span><span class="active">Shortcuts</span><span>Site</span><span>Settings</span><span>Insights</span>
    </div>
    <div class="panel-title" style="margin-top:12px;"><b>Shortcut Manager</b><span>No conflicts</span></div>
    <div class="search-pill">Search shortcuts</div>
    ${[
      ["Increase speed", "]"],
      ["Decrease speed", "["],
      ["Reset speed", "\\"],
      ["Temporary boost", "X"],
      ["Toggle widget", "Shift S"],
      ["Toggle overlay", "Shift H"]
    ].map(([label, key], index) => `
      <div class="shortcut-line ${index === 3 ? "highlight-row" : ""}"><span>${label}<small>Click keycap to edit</small></span><kbd>${key}</kbd></div>
    `).join("")}
  </div>
`;

const sitePanel = (style = "") => `
  <div class="settings-focus-panel site-focus neon-card" style="${escapeAttr(style)}">
    <div class="panel-title"><b>Website Rules</b><span>Per domain</span></div>
    <div class="domain-pill">video.example</div>
    <div class="select-row"><span>Speed control mode</span><b>Override native</b></div>
    <div class="select-row"><span>Access mode</span><b>All websites</b></div>
    <div class="host-list"><i>learning.example</i><i>studio.example</i></div>
  </div>
`;

const settingsFocusPanel = (style = "") => `
  <div class="settings-focus-panel neon-card" style="${escapeAttr(style)}">
    <div class="panel-title"><b>Smart Settings</b><span>Synced</span></div>
    ${[
      ["Floating widget", "Obstacle-avoiding player bar", true],
      ["Boost mode (Hold X)", "Instant 2x, restores on release", true],
      ["Per website", "Remember domain speeds", true],
      ["Per channel", "YouTube channel memory", true],
      ["Auto apply", "New players use saved speed", true]
    ].map(([title, text, on]) => `
      <div class="setting-focus-row"><i class="${on ? "on" : ""}"></i><span>${title}<small>${text}</small></span></div>
    `).join("")}
  </div>
`;

const analyticsDashboard = (style = "") => `
  <div class="analytics-dashboard neon-card" style="${escapeAttr(style)}">
    <div class="panel-title"><b>Playback Insights</b><span>Stored locally</span></div>
    <div class="analytics-layout">
      <div class="large-ring">
        <div class="large-ring-inner"><strong>42m</strong><span>Time saved</span></div>
      </div>
      <div class="analytics-copy">
        <h3>Speed that compounds</h3>
        <p>See which speeds actually save time across your daily study and watch sessions.</p>
      </div>
    </div>
    <div class="bar-chart">
      ${["1x", "1.5x", "2x", "2.5x", "3x", "5x"].map((label, index) => `
        <div><i style="height:${[32, 56, 86, 68, 46, 24][index]}%"></i><span>${label}</span></div>
      `).join("")}
    </div>
    <div class="metric-strip">
      <div><span>Today</span><b>18m</b></div>
      <div><span>Most used</span><b>2x</b></div>
      <div><span>Average</span><b>2.25x</b></div>
    </div>
  </div>
`;

/**
 * Wraps SVG curved arrow definitions and paths in matching neon callout colors.
 * @param {number} width - Canvas width.
 * @param {number} height - Canvas height.
 * @param {string} paths - SVG path/line elements.
 * @returns {string} Fullscreen overlay SVG.
 */
const arrowLayer = (width, height, paths) => `
  <svg class="arrow-layer" viewBox="0 0 ${width} ${height}" fill="none" aria-hidden="true">
    <defs>
      ${[
        ["amber", "#f59e0b"],
        ["violet", "#a855f7"],
        ["yellow", "#eab308"],
        ["pink", "#ff315a"],
        ["cyan", "#3fd5e8"],
        ["green", "#35d99d"]
      ].map(([id, color]) => `
        <marker id="arrow-${id}" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1.5 L10.5 6 L1 10.5 z" fill="${color}" />
        </marker>
      `).join("")}
    </defs>
    ${paths}
  </svg>
`;

const frame = ({ id, width, height, transparent = false, body }) => `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=${width}, initial-scale=1">
    <style>
      :root {
        --bg: #05070c;
        --panel: rgba(16, 19, 29, .92);
        --panel-strong: rgba(20, 24, 38, .96);
        --soft: rgba(255, 255, 255, .07);
        --line: rgba(255, 255, 255, .1);
        --text: #f7f8fb;
        --muted: rgba(247, 248, 251, .72);
        --quiet: rgba(247, 248, 251, .52);
        --accent: #ff2a5f;
        --cyan: #38d6f5;
        --green: #35d99d;
        --violet: #9d5cff;
      }

      * { box-sizing: border-box; }

      html,
      body {
        width: ${width}px;
        height: ${height}px;
        margin: 0;
        overflow: hidden;
      }

      body {
        color: var(--text);
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        -webkit-font-smoothing: antialiased;
        text-rendering: geometricPrecision;
        background: ${transparent ? "transparent" : "var(--bg)"};
      }

      .asset {
        position: relative;
        width: ${width}px;
        height: ${height}px;
        overflow: hidden;
        background:
          radial-gradient(circle at 12% 16%, rgba(255, 28, 88, .38), transparent 44%),
          radial-gradient(circle at 86% 78%, rgba(14, 165, 233, .34), transparent 48%),
          radial-gradient(circle at 52% 48%, rgba(124, 58, 237, .16), transparent 52%),
          linear-gradient(135deg, #06070c 0%, #0d111b 52%, #070b14 100%);
      }

      .asset::after {
        position: absolute;
        inset: 0;
        content: "";
        pointer-events: none;
        background-image: radial-gradient(rgba(255, 255, 255, .32) .5px, transparent .5px);
        background-size: 4px 4px;
        opacity: .03;
      }

      .asset > * { position: relative; z-index: 1; }

      .neon-card {
        border: 1.5px solid rgba(132, 94, 255, .72);
        box-shadow:
          0 0 32px rgba(109, 40, 217, .3),
          0 0 12px rgba(56, 189, 248, .18),
          0 28px 64px rgba(0, 0, 0, .54);
      }

      .neon-frame {
        border: 1px solid rgba(255, 255, 255, .14);
        box-shadow:
          0 0 42px rgba(255, 42, 95, .14),
          0 0 48px rgba(56, 189, 248, .14),
          0 32px 72px rgba(0, 0, 0, .56);
      }

      .arrow-layer {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 8;
      }

      .callout-pill {
        position: absolute;
        z-index: 9;
        padding: 9px 15px;
        border-radius: 14px;
        color: #fff;
        background: rgba(11, 14, 23, .95);
        font-size: 15px;
        font-weight: 760;
        line-height: 1.18;
        text-align: center;
        white-space: nowrap;
      }
      .callout-pill small {
        display: block;
        margin-top: 2px;
        font-size: 13px;
        font-weight: 600;
        color: var(--muted);
      }
      .callout-pill.amber { border: 2px solid #f59e0b; box-shadow: 0 0 22px rgba(245, 158, 11, .34); }
      .callout-pill.violet { border: 2px solid #a855f7; box-shadow: 0 0 22px rgba(168, 85, 247, .36); }
      .callout-pill.yellow { border: 2px solid #eab308; box-shadow: 0 0 22px rgba(234, 179, 8, .32); }
      .callout-pill.pink { border: 2px solid #ff315a; box-shadow: 0 0 24px rgba(255, 49, 90, .38); }
      .callout-pill.cyan { border: 2px solid #38d6f5; box-shadow: 0 0 22px rgba(56, 214, 245, .34); }
      .callout-pill.green { border: 2px solid #35d99d; box-shadow: 0 0 22px rgba(53, 217, 157, .34); }

      .logo-svg { display: block; overflow: visible; }
      .icon-stage {
        display: grid;
        width: ${width}px;
        height: ${height}px;
        place-items: center;
        background: transparent;
      }
      .icon-stage .logo-svg {
        width: ${Math.min(width, height)}px;
        height: ${Math.min(width, height)}px;
      }

      .brand-lockup {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .brand-logo {
        width: 56px;
        height: 56px;
        filter: drop-shadow(0 12px 24px rgba(255, 42, 95, .28));
      }
      .brand-lockup strong {
        display: block;
        font-size: 28px;
        font-weight: 790;
        letter-spacing: -.01em;
        line-height: 1.04;
      }
      .brand-lockup span {
        display: block;
        margin-top: 4px;
        color: var(--muted);
        font-size: 16px;
        line-height: 1.1;
      }
      .brand-lockup.small .brand-logo {
        width: 34px;
        height: 34px;
      }
      .brand-lockup.small strong {
        font-size: 16px;
      }
      .brand-lockup.small span {
        display: none;
      }

      h1 {
        margin: 0;
        color: var(--text);
        font-size: 54px;
        font-weight: 800;
        letter-spacing: -.02em;
        line-height: 1.05;
      }
      .subcopy {
        margin-top: 16px;
        max-width: 560px;
        color: var(--muted);
        font-size: 23px;
        font-weight: 430;
        line-height: 1.34;
      }

      .feature-card {
        display: grid;
        grid-template-columns: 14px 1fr auto;
        align-items: center;
        min-height: 74px;
        padding: 15px 18px;
        gap: 14px;
        border-radius: 16px;
        background: rgba(16, 20, 31, .88);
        border: 1px solid rgba(132, 94, 255, .3);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, .07), 0 16px 34px rgba(0, 0, 0, .28);
      }
      .feature-card strong {
        display: block;
        font-size: 19px;
        font-weight: 740;
        line-height: 1.12;
      }
      .feature-card p {
        margin: 6px 0 0;
        color: var(--muted);
        font-size: 14px;
        line-height: 1.24;
      }
      .feature-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 10px currentColor;
      }
      .feature-dot.cyan { background: var(--cyan); color: var(--cyan); }
      .feature-dot.green { background: var(--green); color: var(--green); }
      .feature-dot.violet { background: var(--violet); color: var(--violet); }
      .feature-dot.accent { color: var(--accent); }
      kbd {
        min-width: 72px;
        padding: 10px 14px;
        border-radius: 12px;
        color: var(--text);
        background: rgba(255, 255, 255, .12);
        border: 1px solid rgba(255, 255, 255, .14);
        font: 700 15px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        text-align: center;
        box-shadow: inset 0 -2px 0 rgba(0, 0, 0, .28);
      }

      .speed-gauge {
        display: grid;
        width: 124px;
        height: 124px;
        padding: 10px;
        border-radius: 50%;
        place-items: center;
        box-shadow: 0 18px 36px rgba(0, 0, 0, .3);
      }
      .speed-gauge-inner {
        display: grid;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        place-items: center;
        align-content: center;
        background: #171b27;
      }
      .speed-gauge strong {
        font-size: 32px;
        font-weight: 820;
        line-height: 1;
      }
      .speed-gauge span {
        margin-top: 5px;
        color: var(--muted);
        font-size: 10px;
      }

      /* Realistic YouTube/Video Player Stage */
      .player-stage {
        position: absolute;
        overflow: hidden;
        border-radius: 22px;
        background: #07090f;
      }
      .yt-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 56px;
        padding: 0 22px;
        background: #0a0c12;
        border-bottom: 1px solid rgba(255, 255, 255, .08);
      }
      .yt-left, .yt-right {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .yt-hamburger {
        display: grid;
        gap: 4px;
        width: 18px;
      }
      .yt-hamburger i {
        display: block;
        height: 2px;
        border-radius: 2px;
        background: rgba(255, 255, 255, .82);
      }
      .yt-badge svg { width: 28px; height: 20px; display: block; }
      .yt-left b { font-size: 18px; font-weight: 780; letter-spacing: -.02em; }
      .yt-left sup { margin-left: -8px; font-size: 10px; color: var(--muted); font-weight: 600; }
      .yt-search {
        width: 440px;
        height: 36px;
        padding: 0 16px;
        border-radius: 999px;
        display: flex;
        align-items: center;
        color: var(--muted);
        font-size: 14px;
        background: #12151f;
        border: 1px solid rgba(255, 255, 255, .14);
      }
      .yt-mic, .yt-bell {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: rgba(255, 255, 255, .1);
      }
      .yt-ext-ring {
        display: grid;
        place-items: center;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: rgba(255, 42, 95, .14);
        border: 2px solid rgba(255, 255, 255, .75);
        box-shadow: 0 0 18px rgba(255, 42, 95, .45);
      }
      .yt-ext-logo { width: 28px; height: 28px; }
      .yt-avatar {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: #0ea5e9;
        font-size: 13px;
        font-weight: 700;
      }

      .browser-bar {
        display: flex;
        align-items: center;
        height: 44px;
        padding: 0 16px;
        gap: 14px;
        background: rgba(255, 255, 255, .055);
        border-bottom: 1px solid rgba(255, 255, 255, .08);
      }
      .window-dots { display: flex; gap: 6px; }
      .window-dots i, .browser-actions i {
        display: block;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: rgba(255, 255, 255, .28);
      }
      .address {
        flex: 1;
        min-width: 0;
        padding: 6px 14px;
        border-radius: 999px;
        color: rgba(255, 255, 255, .64);
        background: rgba(0, 0, 0, .34);
        font-size: 12px;
      }
      .browser-actions { display: flex; align-items: center; gap: 10px; }
      .mini-bar-logo { width: 20px; height: 20px; }

      .video-canvas {
        position: relative;
        height: calc(100% - 44px);
        overflow: hidden;
        background:
          radial-gradient(circle at 22% 18%, rgba(255, 28, 88, .48), transparent 44%),
          radial-gradient(circle at 64% 68%, rgba(14, 165, 233, .42), transparent 50%),
          linear-gradient(135deg, #160a18 0%, #091022 55%, #071326 100%);
      }
      .player-stage.has-yt-bar .video-canvas {
        height: calc(100% - 56px);
      }
      .video-glow {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 48% 50%, rgba(255, 255, 255, .06), transparent 60%);
        pointer-events: none;
      }
      .scene-brand {
        position: absolute;
        top: 52px;
        left: 62px;
      }
      .scene-copy {
        position: absolute;
        top: 146px;
        left: 62px;
        width: 490px;
      }
      .scene-copy h2 {
        margin: 0;
        font-size: 56px;
        font-weight: 800;
        letter-spacing: -.02em;
        line-height: 1.04;
      }
      .scene-copy p {
        margin: 18px 0 0;
        color: rgba(247, 248, 251, .84);
        font-size: 24px;
        line-height: 1.32;
      }
      .play-mark {
        position: absolute;
        top: 47%;
        left: 50%;
        width: 104px;
        height: 104px;
        border-radius: 50%;
        background: rgba(255, 255, 255, .14);
        border: 1px solid rgba(255, 255, 255, .14);
        transform: translate(-50%, -50%);
      }
      /* Offset play button slightly left on full YouTube mockup so popup callouts stay clear */
      .player-stage.has-yt-bar .play-mark {
        left: 44%;
      }
      .play-mark::after {
        position: absolute;
        top: 29px;
        left: 40px;
        content: "";
        border-top: 22px solid transparent;
        border-bottom: 22px solid transparent;
        border-left: 34px solid rgba(255, 255, 255, .94);
      }

      .yt-controls-wrap {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 18px 26px 14px;
        background: linear-gradient(180deg, transparent, rgba(4, 6, 12, .92) 45%);
      }
      .yt-scrub {
        height: 5px;
        border-radius: 999px;
        background: rgba(255, 255, 255, .24);
      }
      .yt-scrub-fill {
        position: relative;
        display: block;
        width: 34%;
        height: 100%;
        border-radius: inherit;
        background: #ff0033;
      }
      .yt-scrub-knob {
        position: absolute;
        right: -7px;
        top: -5px;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: #ff0033;
        box-shadow: 0 0 12px rgba(255, 0, 51, .8);
      }
      .yt-controls-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 12px;
      }
      .yt-ctrl-left, .yt-ctrl-right {
        display: flex;
        align-items: center;
        gap: 16px;
        color: #f8fafc;
      }
      .yt-ctrl-left svg, .yt-ctrl-right svg {
        width: 22px;
        height: 22px;
        display: block;
      }
      .yt-time {
        font-size: 14px;
        font-weight: 600;
        color: rgba(248, 250, 252, .9);
        white-space: nowrap;
      }
      /* Keep all player bar icons on a single clean line in narrower marquee promo player */
      .asset-promo-wide .yt-controls-wrap { padding: 14px 18px 12px; }
      .asset-promo-wide .yt-ctrl-left,
      .asset-promo-wide .yt-ctrl-right { gap: 10px; }
      .asset-promo-wide .yt-ctrl-left svg,
      .asset-promo-wide .yt-ctrl-right svg { width: 17px; height: 17px; }
      .asset-promo-wide .yt-time { font-size: 12px; }
      .asset-promo-wide .yt-pause-pill { width: 28px; height: 21px; font-size: 10px; }
      .asset-promo-wide .yt-cc-box { width: 20px; height: 15px; }
      .asset-promo-wide .inline-speed-pill { gap: 6px; padding: 3px 8px; font-size: 12px; }
      .asset-promo-wide .inline-speed-pill span { width: 17px; height: 17px; }
      .asset-promo-wide .inline-speed-pill b { font-size: 12px; }
      .yt-pause-pill {
        display: inline-grid;
        place-items: center;
        width: 34px;
        height: 24px;
        border-radius: 999px;
        background: rgba(255, 255, 255, .14);
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 1px;
      }
      .yt-cc-box {
        width: 24px;
        height: 17px;
        border: 2px solid rgba(255, 255, 255, .85);
        border-radius: 3px;
      }
      .inline-speed-pill {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(20, 24, 38, .92);
        border: 1.5px solid rgba(168, 85, 247, .65);
        box-shadow: 0 0 16px rgba(168, 85, 247, .3);
        font-size: 14px;
      }
      .inline-speed-pill span {
        display: grid;
        place-items: center;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: rgba(255, 255, 255, .12);
        font-weight: 700;
      }
      .inline-speed-pill b {
        font-size: 14px;
        font-weight: 800;
        color: #fff;
      }

      .video-toast {
        position: absolute;
        left: 35%;
        top: 49%;
        width: 196px;
        padding: 20px 22px;
        border-radius: 20px;
        background: rgba(14, 17, 26, .88);
        transform: translate(-50%, -50%);
        text-align: center;
      }
      .video-toast strong {
        display: block;
        font-size: 42px;
        font-weight: 820;
        line-height: 1;
      }
      .video-toast span {
        display: block;
        margin-top: 8px;
        color: var(--muted);
        font-size: 13px;
      }
      .video-toast i {
        display: block;
        height: 5px;
        margin-top: 14px;
        border-radius: 999px;
        background: linear-gradient(90deg, var(--accent) 44%, rgba(255, 255, 255, .18) 44%);
      }

      .popup-mock {
        position: absolute;
        width: 356px;
        overflow: hidden;
        padding: 12px;
        border-radius: 24px;
        background:
          linear-gradient(180deg, rgba(255, 255, 255, .05), transparent),
          rgba(13, 16, 25, .95);
      }
      .popup-top {
        display: grid;
        grid-template-columns: 38px 1fr 48px;
        align-items: center;
        height: 54px;
        padding: 0 10px;
        gap: 10px;
        border-radius: 16px;
        background: linear-gradient(90deg, rgba(255, 42, 95, .16), rgba(56, 214, 245, .08));
      }
      .popup-logo,
      .compact-logo {
        width: 36px;
        height: 36px;
      }
      .popup-top b {
        display: block;
        font-size: 16px;
        line-height: 1.05;
      }
      .popup-top span {
        display: flex;
        align-items: center;
        margin-top: 4px;
        gap: 5px;
        color: var(--green);
        font-size: 11px;
        font-weight: 600;
      }
      .popup-top span i {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--green);
      }
      .mock-toggle {
        width: 46px;
        height: 26px;
        border-radius: 999px;
        background: var(--accent);
        box-shadow: 0 0 14px rgba(255, 42, 95, .45);
      }
      .mock-toggle::after {
        display: block;
        width: 20px;
        height: 20px;
        margin: 3px 3px 3px auto;
        border-radius: 50%;
        background: #fff;
        content: "";
      }
      .popup-tabs {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 4px;
        margin-top: 10px;
        padding: 4px;
        border-radius: 12px;
        background: rgba(255, 255, 255, .06);
      }
      .popup-tabs span {
        padding: 9px 4px;
        border-radius: 9px;
        color: var(--muted);
        font-size: 10px;
        font-weight: 700;
        text-align: center;
      }
      .popup-tabs .active {
        color: var(--text);
        background: rgba(255, 255, 255, .14);
      }
      .popup-speed-panel {
        display: grid;
        grid-template-columns: 48px 1fr 48px;
        align-items: center;
        justify-items: center;
        margin-top: 10px;
        padding: 16px 12px;
        border-radius: 16px;
        background: rgba(255, 255, 255, .05);
      }
      .popup-speed-panel button,
      .compact-body button {
        display: grid;
        width: 44px;
        height: 44px;
        border: 1px solid rgba(255, 255, 255, .12);
        border-radius: 50%;
        place-items: center;
        color: var(--text);
        background: rgba(255, 255, 255, .1);
        font-size: 22px;
      }
      .popup-subhead {
        display: flex;
        justify-content: space-between;
        margin: 10px 2px 6px;
        font-size: 11px;
        color: var(--muted);
      }
      .popup-subhead em { font-style: normal; color: var(--text); font-weight: 600; }
      .popup-preset-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 7px;
      }
      .popup-preset-grid span {
        padding: 10px 0;
        border-radius: 10px;
        background: rgba(255, 255, 255, .08);
        color: var(--text);
        font-size: 12px;
        font-weight: 650;
        text-align: center;
      }
      .popup-preset-grid .active {
        color: #fff;
        background: var(--accent);
        box-shadow: 0 0 16px rgba(255, 42, 95, .45);
      }
      .popup-now,
      .popup-row,
      .toggle-tile,
      .popup-metrics div {
        border-radius: 13px;
        background: rgba(255, 255, 255, .065);
      }
      .popup-now {
        margin-top: 10px;
        padding: 12px 14px;
      }
      .popup-now div {
        display: flex;
        justify-content: space-between;
        color: var(--muted);
        font-size: 11px;
      }
      .popup-now b { color: var(--text); font-size: 12px; }
      .popup-now p { margin: 8px 0; font-size: 12px; font-weight: 650; }
      .mini-progress {
        height: 5px;
        border-radius: 999px;
        background: rgba(255, 255, 255, .14);
      }
      .mini-progress i {
        display: block;
        width: 44%;
        height: 100%;
        border-radius: inherit;
        background: var(--accent);
      }
      .popup-list-head,
      .panel-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: var(--muted);
      }
      .popup-list-head { margin: 12px 4px 8px; }
      .popup-list-head b,
      .panel-title b { color: var(--text); font-size: 15px; }
      .popup-list-head span,
      .panel-title span { font-size: 12px; }
      .popup-row {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        margin-top: 7px;
        padding: 10px 12px;
        gap: 10px;
      }
      .popup-row.highlight-row,
      .shortcut-line.highlight-row {
        border: 1px solid rgba(255, 42, 95, .55);
        background: rgba(255, 42, 95, .12);
      }
      .popup-row span,
      .toggle-tile span { font-size: 12px; font-weight: 710; }
      .popup-row small,
      .toggle-tile small,
      .setting-focus-row small,
      .shortcut-line small {
        display: block;
        margin-top: 3px;
        color: var(--muted);
        font-size: 11px;
        font-weight: 450;
      }
      .popup-toggle-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .toggle-tile {
        display: grid;
        grid-template-columns: 34px 1fr;
        align-items: center;
        min-height: 60px;
        padding: 10px;
        gap: 10px;
      }
      .toggle-tile i {
        position: relative;
        width: 34px;
        height: 20px;
        border-radius: 999px;
        background: rgba(255, 255, 255, .18);
      }
      .toggle-tile i::after {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #fff;
        content: "";
      }
      .toggle-tile i.on { background: var(--accent); }
      .toggle-tile i.on::after { left: 17px; }
      .popup-metrics {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .popup-metrics div { padding: 12px; }
      .popup-metrics span { display: block; color: var(--muted); font-size: 11px; }
      .popup-metrics strong { display: block; margin-top: 5px; font-size: 20px; }
      .popup-bars {
        display: flex;
        align-items: end;
        height: 82px;
        margin-top: 10px;
        padding: 12px;
        gap: 10px;
        border-radius: 14px;
        background: rgba(255, 255, 255, .05);
      }
      .popup-bars i {
        flex: 1;
        border-radius: 7px 7px 3px 3px;
        background: linear-gradient(180deg, var(--cyan), var(--accent));
      }

      .compact-control {
        position: absolute;
        width: 214px;
        padding: 10px;
        border-radius: 22px;
        background: rgba(13, 16, 25, .96);
      }
      .compact-head {
        display: grid;
        grid-template-columns: 32px 1fr 34px;
        align-items: center;
        gap: 8px;
      }
      .compact-head span { font-size: 13px; font-weight: 780; }
      .compact-head i {
        position: relative;
        width: 34px;
        height: 20px;
        border-radius: 999px;
        background: var(--accent);
      }
      .compact-head i::after {
        position: absolute;
        top: 3px;
        right: 3px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #fff;
        content: "";
      }
      .compact-body {
        display: grid;
        grid-template-columns: 36px 1fr 36px;
        align-items: center;
        justify-items: center;
        margin-top: 10px;
      }
      .compact-body .speed-gauge { width: 96px; height: 96px; padding: 8px; }
      .compact-body .speed-gauge strong { font-size: 25px; }
      .compact-body .speed-gauge span { font-size: 8.5px; margin-top: 3px; }
      .compact-body button { width: 36px; height: 36px; }
      .compact-presets {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
        margin-top: 10px;
      }
      .compact-presets span {
        padding: 7px 0;
        border-radius: 9px;
        background: rgba(255, 255, 255, .08);
        color: var(--muted);
        font-size: 10px;
        font-weight: 650;
        text-align: center;
      }
      .compact-presets .active { color: #fff; background: var(--accent); }

      .shortcut-panel,
      .settings-focus-panel,
      .analytics-dashboard {
        position: absolute;
        padding: 18px 20px;
        border-radius: 24px;
        background: rgba(13, 16, 25, .94);
      }
      .search-pill {
        margin-top: 12px;
        padding: 12px 14px;
        border-radius: 12px;
        color: var(--quiet);
        background: rgba(255, 255, 255, .07);
        font-size: 13px;
      }
      .shortcut-line {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        margin-top: 8px;
        padding: 11px 14px;
        gap: 10px;
        border-radius: 13px;
        background: rgba(255, 255, 255, .065);
      }
      .shortcut-line span { font-size: 15px; font-weight: 720; }

      .domain-pill {
        display: inline-flex;
        margin-top: 14px;
        padding: 9px 14px;
        border-radius: 999px;
        background: rgba(56, 214, 245, .14);
        border: 1px solid rgba(56, 214, 245, .4);
        color: #fff;
        font-size: 15px;
        font-weight: 720;
      }
      .select-row,
      .setting-focus-row {
        margin-top: 12px;
        border-radius: 15px;
        background: rgba(255, 255, 255, .065);
      }
      .select-row { padding: 14px 16px; }
      .select-row span { display: block; color: var(--muted); font-size: 12px; }
      .select-row b { display: block; margin-top: 5px; font-size: 16px; }
      .host-list {
        display: grid;
        grid-template-columns: 1fr 1fr;
        margin-top: 12px;
        gap: 10px;
      }
      .host-list i {
        padding: 13px;
        border-radius: 13px;
        color: var(--muted);
        background: rgba(255, 255, 255, .055);
        font-style: normal;
        font-size: 13px;
      }
      .setting-focus-row {
        display: grid;
        grid-template-columns: 42px 1fr;
        align-items: center;
        min-height: 66px;
        padding: 12px 14px;
        gap: 14px;
      }
      .setting-focus-row i {
        position: relative;
        width: 42px;
        height: 24px;
        border-radius: 999px;
        background: rgba(255, 255, 255, .18);
      }
      .setting-focus-row i::after {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #fff;
        content: "";
      }
      .setting-focus-row i.on {
        background: var(--accent);
        box-shadow: 0 0 12px rgba(255, 42, 95, .4);
      }
      .setting-focus-row i.on::after { left: 21px; }
      .setting-focus-row span { font-size: 16px; font-weight: 740; }

      .analytics-layout {
        display: grid;
        grid-template-columns: 168px 1fr;
        align-items: center;
        margin-top: 18px;
        gap: 24px;
      }
      .large-ring {
        display: grid;
        width: 168px;
        height: 168px;
        padding: 16px;
        border-radius: 50%;
        place-items: center;
        background: conic-gradient(var(--accent) 0 248deg, rgba(255, 255, 255, .12) 248deg 360deg);
        box-shadow: 0 0 28px rgba(255, 42, 95, .22);
      }
      .large-ring-inner {
        display: grid;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        place-items: center;
        align-content: center;
        background: #141824;
      }
      .large-ring-inner strong {
        display: block;
        font-size: 38px;
        font-weight: 820;
        line-height: 1;
      }
      .large-ring-inner span {
        display: block;
        margin-top: 6px;
        color: var(--muted);
        font-size: 13px;
      }
      .analytics-copy h3 { margin: 0; font-size: 28px; line-height: 1.08; }
      .analytics-copy p { margin: 10px 0 0; color: var(--muted); font-size: 17px; line-height: 1.36; }
      .bar-chart {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        align-items: end;
        height: 122px;
        margin-top: 16px;
        gap: 14px;
      }
      /* Flex column ensures percentage heights resolve against full chart height */
      .bar-chart div {
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        height: 100%;
        gap: 8px;
      }
      .bar-chart i {
        display: block;
        width: 100%;
        min-height: 14px;
        border-radius: 9px 9px 4px 4px;
        background: linear-gradient(180deg, var(--cyan), var(--accent));
      }
      .bar-chart span { color: var(--muted); font-size: 12px; text-align: center; }
      .metric-strip {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
        margin-top: 14px;
      }
      .metric-strip div { padding: 14px; border-radius: 15px; background: rgba(255, 255, 255, .065); }
      .metric-strip span { display: block; color: var(--muted); font-size: 12px; }
      .metric-strip b { display: block; margin-top: 5px; font-size: 23px; }

      .asset-promo-small .brand-lockup { position: absolute; top: 24px; left: 22px; }
      .asset-promo-small h1 {
        position: absolute;
        top: 76px;
        left: 22px;
        width: 172px;
        font-size: 30px;
        line-height: 1.05;
      }
      .promo-tag {
        position: absolute;
        left: 22px;
        bottom: 24px;
        padding: 7px 12px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 760;
        background: rgba(13, 16, 25, .9);
        border: 1.5px solid rgba(56, 214, 245, .65);
        box-shadow: 0 0 16px rgba(56, 214, 245, .25);
      }

      .asset-promo-wide .brand-lockup { position: absolute; top: 44px; left: 56px; }
      .asset-promo-wide h1 { position: absolute; top: 132px; left: 56px; width: 396px; font-size: 46px; }
      .asset-promo-wide .subcopy { position: absolute; top: 196px; left: 56px; width: 392px; font-size: 19px; }

      .asset-main .brand-lockup { position: absolute; top: 54px; left: 68px; }
      .asset-main h1 { position: absolute; top: 148px; left: 68px; width: 520px; }
      .asset-main .subcopy { position: absolute; top: 282px; left: 68px; width: 490px; font-size: 22px; }

      .feature-rail {
        position: absolute;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 16px;
      }
      .feature-rail.three { grid-template-columns: repeat(3, 1fr); }
      .section-title { position: absolute; }
      .section-title h1 { position: static; width: auto; }
      .section-title p {
        margin-top: 14px;
        color: var(--muted);
        font-size: 23px;
        line-height: 1.34;
      }

      .compare-grid {
        position: absolute;
        left: 68px;
        right: 68px;
        top: 230px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 24px;
      }
      .compare-card {
        padding: 26px;
        border-radius: 24px;
        background: var(--panel);
        border: 1px solid var(--line);
        box-shadow: 0 22px 48px rgba(0, 0, 0, .35);
      }
      .compare-card.after {
        background:
          radial-gradient(circle at 100% 0%, rgba(255, 42, 95, .18), transparent 55%),
          radial-gradient(circle at 0% 100%, rgba(56, 214, 245, .14), transparent 55%),
          var(--panel-strong);
      }
      .compare-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 18px;
      }
      .compare-head b { font-size: 22px; font-weight: 780; }
      .compare-head span {
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 700;
        background: rgba(255, 255, 255, .08);
        color: var(--muted);
      }
      .compare-card.after .compare-head span {
        background: rgba(53, 217, 157, .18);
        color: var(--green);
      }
      .compare-list { display: grid; gap: 13px; }
      .compare-item {
        display: grid;
        grid-template-columns: 28px 1fr;
        align-items: start;
        gap: 14px;
        padding: 15px;
        border-radius: 15px;
        background: rgba(255, 255, 255, .05);
      }
      .compare-badge {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        font-size: 14px;
        font-weight: 800;
        background: rgba(255, 255, 255, .09);
        color: var(--muted);
      }
      .compare-card.after .compare-badge {
        background: rgba(255, 42, 95, .24);
        color: var(--accent);
      }
      .compare-item strong { display: block; font-size: 17px; font-weight: 720; }
      .compare-item p { margin: 5px 0 0; color: var(--muted); font-size: 14px; line-height: 1.32; }
    </style>
  </head>
  <body>
    ${transparent ? body : `<main class="asset asset-${id}">${body}</main>`}
  </body>
</html>`;

const assets = [
  ...[16, 32, 48, 128].map((size) => ({
    id: `icon-${size}`,
    width: size,
    height: size,
    transparent: true,
    out: path.join("extension", "icons", `icon-${size}.png`),
    body: `<div class="icon-stage">${logoSvg()}</div>`
  })),
  {
    id: "logo-transparent",
    width: 1024,
    height: 1024,
    transparent: true,
    out: path.join("store-assets", "brand", "logo-transparent.png"),
    body: `<div class="icon-stage">${logoSvg()}</div>`
  },
  {
    id: "icon-preview-strip",
    width: 196,
    height: 64,
    transparent: true,
    out: path.join("store-assets", "brand", "icon-preview-strip.png"),
    body: `
      <div class="icon-stage" style="display:flex;gap:12px;align-items:center;justify-content:center;background:transparent;">
        ${[16, 32, 48, 56].map((size) => `<div style="width:${size}px;height:${size}px">${logoSvg()}</div>`).join("")}
      </div>
    `
  },
  {
    id: "promo-small",
    width: 440,
    height: 280,
    out: path.join("store-assets", "promo-440x280.png"),
    body: `
      ${brandBlock("small", "SpeedMint")}
      <h1>Break the 2x<br>speed limit</h1>
      <div class="promo-tag">0.25x – 10x Hotkeys</div>
      ${compactControl("right:18px;top:24px;")}
    `
  },
  {
    id: "promo-wide",
    width: 1400,
    height: 560,
    out: path.join("store-assets", "promo-1400x560.png"),
    body: `
      ${brandBlock()}
      <h1>Break the 2x limit</h1>
      <p class="subcopy">0.25x to 10x on any HTML5 video. Instant hotkeys, Hold X boost, and per-site memory.</p>
      ${playerStage({ style: "left:474px;top:40px;width:536px;height:356px;", inlineRate: "2.5x", showCenterPlay: true })}
      ${popupMock({ variant: "control", style: "right:44px;top:24px;width:324px;", showControlsRow: true })}
      <div class="feature-rail three" style="left:56px;bottom:32px;width:954px;">
        ${featureCard({ title: "0.25x to 10x", text: "Bypass 2x player caps", tone: "violet" })}
        ${featureCard({ title: "Hold X boost", text: "2x while held, auto-restore", tone: "cyan" })}
        ${featureCard({ title: "Auto memory", text: "Per-site & channel rules", tone: "green" })}
      </div>
    `
  },
  {
    id: "main",
    width: 1280,
    height: 800,
    out: path.join("store-assets", "promo-1280x800.png"),
    body: `
      ${brandBlock()}
      <h1>Break the 2x limit<br>on any video</h1>
      <p class="subcopy">0.25x to 10x control with instant hotkeys, auto site memory, and a zero-clutter HUD.</p>
      ${playerStage({ style: "left:68px;top:402px;width:760px;height:242px;", inlineRate: "2.5x", showCenterPlay: true })}
      ${popupMock({ variant: "control", style: "right:68px;top:60px;width:356px;" })}
      <div class="feature-rail" style="left:68px;right:68px;bottom:40px;">
        ${featureCard({ title: "0.25x to 10x", text: "Override native 2x caps" })}
        ${featureCard({ title: "Hold X boost", text: "Speed up & auto-restore", tone: "green" })}
        ${featureCard({ title: "Site memory", text: "Per-site & YouTube channel", tone: "cyan" })}
        ${featureCard({ title: "100% private", text: "Local insights, zero tracking", tone: "violet" })}
      </div>
    `
  },
  {
    id: "control",
    width: 1280,
    height: 800,
    out: path.join("store-assets", "screenshot-01-control-1280x800.png"),
    body: `
      ${playerStage({
        style: "left:16px;top:16px;width:1248px;height:698px;",
        className: "has-yt-bar",
        chrome: "youtube",
        inlineRate: "2.5x",
        showCenterPlay: true,
        brandInScene: true,
        heroText: "Control speed on<br>any HTML5 video",
        heroSub: "Shortcuts, gestures, smart rules,<br>and fullscreen HUD feedback."
      })}
      ${popupMock({ variant: "control", style: "right:134px;top:88px;width:352px;" })}
      ${calloutBadge({ text: "Click Extension<br>Icon", tone: "amber", style: "right:192px;top:12px;padding:7px 14px;font-size:14px;" })}
      ${calloutBadge({ text: "Decrease<br>Speed", tone: "violet", style: "left:656px;top:246px;font-size:14px;" })}
      ${calloutBadge({ text: "Increase<br>Speed", tone: "violet", style: "right:14px;top:246px;font-size:14px;" })}
      ${calloutBadge({ text: "Quick<br>Presets", tone: "yellow", style: "right:14px;top:406px;font-size:14px;" })}
      ${calloutBadge({ text: "Current<br>Status", tone: "violet", style: "right:14px;top:528px;font-size:14px;" })}
      ${calloutBadge({ text: "Speed Indicator<small>(showing current speed)</small>", tone: "pink", style: "left:744px;bottom:14px;" })}
      ${arrowLayer(1280, 800, `
        <path d="M1086 44 Q1112 46 1122 44" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-amber)"/>
        <path d="M754 274 Q790 270 818 286" stroke="#a855f7" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-violet)"/>
        <path d="M1164 274 Q1142 270 1122 286" stroke="#a855f7" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-violet)"/>
        <path d="M1164 430 Q1142 426 1124 432" stroke="#eab308" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-yellow)"/>
        <path d="M1164 554 Q1142 548 1124 556" stroke="#a855f7" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-violet)"/>
        <path d="M946 724 Q996 712 1038 696" stroke="#ff315a" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-pink)"/>
      `)}
    `
  },
  {
    id: "shortcuts",
    width: 1280,
    height: 800,
    out: path.join("store-assets", "screenshot-02-shortcuts-1280x800.png"),
    body: `
      ${shortcutPanel("left:58px;top:68px;width:404px;height:664px;")}
      <div class="section-title" style="left:618px;top:82px;width:596px;">
        <h1>Zero-friction keyboard control</h1>
        <p>Control playback speed mid-video without digging into menus or losing focus.</p>
      </div>
      <div class="feature-rail" style="left:618px;top:292px;width:596px;grid-template-columns:1fr;gap:14px;">
        ${featureCard({ title: "Step speed up or down", text: "Adjust by 0.25x anytime without clicking", key: "] / [", tone: "violet" })}
        ${featureCard({ title: "Hold X temporary boost", text: "Accelerate to 2x while held, restore on release", key: "X", tone: "accent" })}
        ${featureCard({ title: "Instant 1x reset", text: "Snap back to normal playback in one keystroke", key: "\\", tone: "cyan" })}
        ${featureCard({ title: "Custom 1x–10x preset hotkeys", text: "Bind favorite speeds with live conflict detection", key: "1x–10x", tone: "green" })}
      </div>
      ${calloutBadge({ text: "Hold X to Boost", tone: "pink", style: "left:476px;top:502px;font-size:13px;" })}
      ${calloutBadge({ text: "Conflict Free", tone: "cyan", style: "left:492px;top:174px;font-size:13px;" })}
      ${arrowLayer(1280, 800, `
        <path d="M476 520 Q448 520 426 524" stroke="#ff315a" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-pink)"/>
        <path d="M492 192 Q462 192 436 196" stroke="#38d6f5" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-cyan)"/>
      `)}
    `
  },
  {
    id: "rules",
    width: 1280,
    height: 800,
    out: path.join("store-assets", "screenshot-03-rules-settings-1280x800.png"),
    body: `
      <div class="section-title" style="left:68px;top:52px;width:1060px;">
        <h1>Never set your speed twice</h1>
        <p>Save rules globally, per website domain, or per YouTube channel—100% synced locally.</p>
      </div>
      ${sitePanel("left:68px;top:226px;width:368px;height:404px;")}
      ${settingsFocusPanel("left:468px;top:210px;width:410px;height:468px;")}
      <div class="feature-rail" style="right:68px;top:236px;width:296px;grid-template-columns:1fr;gap:18px;">
        ${featureCard({ title: "Per website", text: "Speed memory per domain", tone: "accent" })}
        ${featureCard({ title: "Per channel", text: "YouTube channel memory", tone: "violet" })}
        ${featureCard({ title: "Allow / Blocklist", text: "Choose where it runs", tone: "green" })}
      </div>
      ${calloutBadge({ text: "Domain Override", tone: "cyan", style: "left:134px;bottom:46px;" })}
      ${calloutBadge({ text: "YouTube Channel Memory", tone: "violet", style: "left:546px;bottom:46px;" })}
      ${arrowLayer(1280, 800, `
        <path d="M214 714 Q214 662 214 640" stroke="#38d6f5" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-cyan)"/>
        <path d="M648 714 Q648 692 648 684" stroke="#a855f7" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-violet)"/>
      `)}
    `
  },
  {
    id: "insights",
    width: 1280,
    height: 800,
    out: path.join("store-assets", "screenshot-04-insights-1280x800.png"),
    body: `
      <div class="section-title" style="left:68px;top:54px;width:700px;">
        <h1 style="font-size:50px;">See every hour you save</h1>
        <p>Track time saved and favorite speeds—100% offline in your browser.</p>
      </div>
      ${analyticsDashboard("left:68px;top:248px;width:726px;height:486px;")}
      ${popupMock({ variant: "insights", style: "right:68px;top:76px;width:356px;" })}
      <div class="feature-rail" style="right:68px;bottom:64px;width:356px;grid-template-columns:1fr;gap:12px;">
        ${featureCard({ title: "100% private & offline", text: "Zero telemetry or accounts", tone: "green" })}
        ${featureCard({ title: "Speed distribution", text: "Know which rates save most", tone: "cyan" })}
      </div>
      ${calloutBadge({ text: "Lifetime Saved", tone: "pink", style: "left:38px;top:210px;font-size:13px;" })}
      ${arrowLayer(1280, 800, `
        <path d="M134 246 Q156 276 184 306" stroke="#ff315a" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-pink)"/>
      `)}
    `
  },
  {
    id: "overlay",
    width: 1280,
    height: 800,
    out: path.join("store-assets", "screenshot-05-overlay-1280x800.png"),
    body: `
      <div class="section-title" style="left:68px;top:46px;width:1080px;">
        <h1 style="font-size:50px;">Smart HUD &amp; clean widget</h1>
        <p style="font-size:22px;">Frosted fullscreen speed toast plus a widget that never blocks captions or player controls.</p>
      </div>
      ${playerStage({
        style: "left:68px;top:204px;width:1144px;height:524px;",
        overlay: true,
        inlineRate: "3.75x",
        showCenterPlay: false
      })}
      <!-- Scale popup cleanly inside canvas so bottom player bar and inline speed pill remain 100% uncovered -->
      ${popupMock({ variant: "control", activeRate: "3x", style: "right:88px;top:256px;width:320px;transform:scale(0.82);transform-origin:top right;" })}
      ${calloutBadge({ text: "Frosted HUD Toast", tone: "cyan", style: "left:108px;top:284px;" })}
      ${calloutBadge({ text: "Obstacle-Free Widget", tone: "pink", style: "left:608px;bottom:14px;" })}
      ${arrowLayer(1280, 800, `
        <path d="M238 326 Q284 374 334 408" stroke="#38d6f5" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-cyan)"/>
        <path d="M844 758 Q934 752 992 712" stroke="#ff315a" stroke-width="3" stroke-linecap="round" marker-end="url(#arrow-pink)"/>
      `)}
    `
  },
  {
    id: "why-install",
    width: 1280,
    height: 800,
    out: path.join("store-assets", "screenshot-06-why-install-1280x800.png"),
    body: `
      <div style="position:absolute;left:68px;top:44px;">${brandBlock()}</div>
      <div class="section-title" style="left:68px;top:114px;width:1080px;">
        <h1 style="font-size:48px;">Built to fix video playback friction</h1>
        <p style="font-size:21px;margin-top:8px;">Every annoying player limit solved in one lightweight extension.</p>
      </div>
      <div class="compare-grid">
        <div class="compare-card">
          <div class="compare-head"><b>Default Video Players</b><span>The Problem</span></div>
          <div class="compare-list">
            <div class="compare-item"><div class="compare-badge">✕</div><div><strong>Capped at 2x speed</strong><p>YouTube, Coursera &amp; lecture players block 2.5x–10x.</p></div></div>
            <div class="compare-item"><div class="compare-badge">✕</div><div><strong>Resets on every video</strong><p>Speed snaps back to 1x whenever you open a new tab.</p></div></div>
            <div class="compare-item"><div class="compare-badge">✕</div><div><strong>Slow menu clicking</strong><p>Digging into settings gear menus breaks your focus.</p></div></div>
            <div class="compare-item"><div class="compare-badge">✕</div><div><strong>Cluttered overlays</strong><p>Bad widgets cover subtitles, mute buttons, and badges.</p></div></div>
          </div>
        </div>
        <div class="compare-card after neon-card">
          <div class="compare-head"><b>SpeedMint</b><span>Solved</span></div>
          <div class="compare-list">
            <div class="compare-item"><div class="compare-badge">✓</div><div><strong>0.25x to 10x unlocked</strong><p>Override native player limits or sync cleanly on any site.</p></div></div>
            <div class="compare-item"><div class="compare-badge">✓</div><div><strong>Per-site &amp; channel memory</strong><p>Auto-applies your exact speed on every return visit.</p></div></div>
            <div class="compare-item"><div class="compare-badge">✓</div><div><strong>Hold X boost &amp; hotkeys</strong><p>], [, \\, Hold X boost, and custom 1x–10x preset keys.</p></div></div>
            <div class="compare-item"><div class="compare-badge">✓</div><div><strong>Obstacle-free HUD &amp; 100% local</strong><p>Auto-avoids captions/UI and tracks saved hours offline.</p></div></div>
          </div>
        </div>
      </div>
    `
  }
];

/**
 * Renders one HTML asset specification into an exact-size PNG via headless Chrome.
 * @param {object} asset - Asset descriptor containing id, dimensions, output path, and HTML body.
 * @returns {void}
 */
const renderAsset = (asset) => {
  const outPath = path.join(rootDir, asset.out);
  const htmlPath = path.join(tempDir, `${asset.id}.html`);
  ensureParentDir(outPath);

  fs.writeFileSync(htmlPath, frame(asset), "utf8");

  const profilePath = path.join(tempDir, `profile-${asset.id}`);
  const args = [
    "--headless=new",
    "--disable-gpu",
    "--disable-background-networking",
    "--disable-component-update",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--force-device-scale-factor=1",
    `--user-data-dir=${profilePath}`,
    `--window-size=${asset.width},${asset.height}`,
    `--screenshot=${outPath}`,
    "--virtual-time-budget=1000",
    "--default-background-color=00000000",
    toFileUrl(htmlPath)
  ];

  console.log(`rendering ${asset.out}...`);
  const result = spawnSync(chromePath, args, { encoding: "utf8", timeout: 20000 });
  const renderedSize = fs.existsSync(outPath) ? readPngSize(outPath) : null;
  const screenshotCompleted = renderedSize?.width === asset.width && renderedSize?.height === asset.height;

  if (result.status !== 0 && !screenshotCompleted) {
    throw new Error(`Failed to render ${asset.out}: ${result.error?.message || result.stderr || result.stdout}`);
  }

  if (!screenshotCompleted) {
    throw new Error(`Rendered ${asset.out} at ${renderedSize?.width || 0}x${renderedSize?.height || 0}; expected ${asset.width}x${asset.height}.`);
  }

  console.log(`rendered ${asset.out} (${asset.width}x${asset.height})`);
};

const requestedAssets = new Set(process.argv.slice(2));

for (const asset of assets) {
  if (requestedAssets.size && !requestedAssets.has(asset.id) && !requestedAssets.has(asset.out)) {
    continue;
  }

  renderAsset(asset);
}

/**
 * Syncs freshly rendered icons and store images into website/assets/ and generates
 * optimized WebP + JPEG variants via Python Pillow for fast marketing page loads.
 * @returns {void}
 */
function syncWebsiteAssets() {
  const websiteIconsDir = path.join(rootDir, "website", "assets", "icons");
  const websiteStoreDir = path.join(rootDir, "website", "assets", "store");
  fs.mkdirSync(websiteIconsDir, { recursive: true });
  fs.mkdirSync(websiteStoreDir, { recursive: true });

  for (const size of [48, 128]) {
    fs.copyFileSync(
      path.join(rootDir, "extension", "icons", `icon-${size}.png`),
      path.join(websiteIconsDir, `icon-${size}.png`)
    );
  }

  const pyScript = `
import os, shutil
from PIL import Image

root = r"""${rootDir}"""
store_dir = os.path.join(root, "store-assets")
web_store_dir = os.path.join(root, "website", "assets", "store")

# Convert screenshot-01 PNG to JPEG for smaller repo/store footprint and remove intermediate PNG
s1_png = os.path.join(store_dir, "screenshot-01-control-1280x800.png")
s1_jpg = os.path.join(store_dir, "screenshot-01-control-1280x800.jpg")
if os.path.exists(s1_png):
    Image.open(s1_png).convert("RGB").save(s1_jpg, "JPEG", quality=92, optimize=True)
    os.remove(s1_png)

# Sync standard promo and numbered screenshots (skip custom standalone exports)
for name in os.listdir(store_dir):
    src = os.path.join(store_dir, name)
    if not os.path.isfile(src):
        continue
    if not (name.startswith("promo-") or name.startswith("screenshot-")):
        continue
    if not name.lower().endswith((".png", ".jpg", ".jpeg")):
        continue
    dst = os.path.join(web_store_dir, name)
    shutil.copy2(src, dst)
    stem = os.path.splitext(name)[0]
    webp_dst = os.path.join(web_store_dir, f"{stem}.webp")
    Image.open(src).convert("RGB").save(webp_dst, "WEBP", quality=88, method=6)
    print(f"synced {name} + {stem}.webp")
`;

  const pyRes = spawnSync("python", ["-c", pyScript], { encoding: "utf8" });
  if (pyRes.status !== 0) {
    throw new Error(`Failed to convert/sync website assets: ${pyRes.stderr || pyRes.stdout}`);
  }
  if (pyRes.stdout) process.stdout.write(pyRes.stdout);
}

syncWebsiteAssets();
fs.rmSync(tempDir, { recursive: true, force: true });
