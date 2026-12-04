# SpeedMint – Video Speed Controller

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-v0.3.2-blue.svg?logo=google-chrome&logoColor=white)](https://chromewebstore.google.com/detail/gjinmpjidodkbcgooeldokolkgejcfcp)
[![Mozilla Add-on](https://img.shields.io/badge/Firefox_Add--on-v0.3.2-orange.svg?logo=firefox-browser&logoColor=white)](https://addons.mozilla.org/en-US/firefox/addon/universal-video-speed-ctrl/)
[![Product Hunt](https://img.shields.io/badge/Product_Hunt-SpeedMint-DA552F.svg?logo=producthunt&logoColor=white)](https://www.producthunt.com/products/speedmint-2)
[![Website](https://img.shields.io/badge/Website-speedmint.vercel.app-ff315a.svg)](https://speedmint.vercel.app/)
[![Medium](https://img.shields.io/badge/Medium-Launch_Story-000000.svg?logo=medium&logoColor=white)](https://danishansari-dev.medium.com/why-i-built-speedmint-a-fast-zero-clutter-video-speed-controller-0-25x-to-10x-654d63802383)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](https://makeapullrequest.com)

A modern, high-performance browser extension for fast, precise HTML5 video playback speed control on any website.

**[Official Website & Interactive Demo](https://speedmint.vercel.app/)** · **[Features](https://speedmint.vercel.app/features)** · **[Shortcuts Guide](https://speedmint.vercel.app/how-it-works)** · **[FAQ](https://speedmint.vercel.app/faq)**

The extension injects a native-feeling floating speed widget, toolbar popup controls, keyboard shortcuts, per-site default rules, and calculates offline watch time saved analytics.

![SpeedMint – Video Speed Controller promo](store-assets/promo-1280x800.png)

---

## Features

* **Universal Player Detection**: Seamlessly detects and binds controls to standard HTML5 `<video>` tags on YouTube, Netflix, Vimeo, Coursera, Loom, Twitch, and custom lecture portals.
* **Precise Speed Adjustments**: Adjust playback rate from `0.25x` to `10.0x` in `0.25x` step increments.
* **Floating Widget & YouTube Thumbnail Preview**: A lightweight, autohiding `- / speed / +` widget overlaying the active video player. Supports native main video controls as well as YouTube thumbnail preview hover cards with dynamic obstacle avoidance and adaptive small-card scaling.
* **Keyboard Hotkeys**: Fully customizable hotkeys for speed up, slow down, speed reset, widget toggle, and fullscreen HUD toggle.
* **Temporary Boost Mode**: Press and hold `X` to temporarily accelerate video playback (default `2x`); release the key to immediately restore the previous speed.
* **Frosted Fullscreen HUD**: A clean, non-intrusive center toast overlay displaying playback speed values and percentage sliders during fullscreen.
* **Smart Memory Rules**: Save preferred speeds globally, per domain (e.g. YouTube at 1.75x, Netflix at 1.1x), or per YouTube channel.
* **Gated Access**: Set domain configurations to run the extension on all websites, allowed domains only (allowlist), or block specific sites (blocklist).
* **Local Telemetry & Insights**: Tracks total watch time saved, daily usage history, session averages, and your most frequently used speed ranges stored 100% locally.

---

## Store Previews

The promotional assets in `store-assets/` detail the user interface:

| Quick Control Panel | Shortcuts & Gestures |
| --- | --- |
| ![Speed controls](store-assets/screenshot-01-control-1280x800.jpg) | ![Shortcuts and gestures](store-assets/screenshot-02-shortcuts-1280x800.png) |

| Rules & Settings Memory | Local Insights & HUD Toast |
| --- | --- |
| ![Rules and memory](store-assets/screenshot-03-rules-settings-1280x800.png) | ![Usage insights](store-assets/screenshot-04-insights-1280x800.png) |

![Fullscreen HUD Toast](store-assets/screenshot-05-overlay-1280x800.png)

---

## Default Keyboard Shortcuts

| Shortcut | Action | Details / Behaviors |
| --- | --- | --- |
| `]` | Increase Speed | Increases speed rate by `0.25x` steps (up to `10.0x`). |
| `[` | Decrease Speed | Decreases speed rate by `0.25x` steps (down to `0.25x`). |
| `\` | Reset Speed | Instantly restores playback rate back to normal `1.0x`. |
| Hold `X` | Temporary Boost | Speeds up video while pressed; restores rate on key release. |
| `Shift` + `S` | Toggle Widget | Hides or reveals the floating controls widget overlay. |
| `Shift` + `H` | Toggle HUD Toast | Toggles the center fullscreen toast speed notification. |

---

## Project Structure

```text
├── extension/                  # Browser extension source (Load Unpacked from here)
│   ├── manifest.json           # Chrome Manifest V3 configuration
│   ├── manifest.firefox.json   # Firefox-compatible configuration
│   ├── _locales/               # Localized extension metadata (11 locales)
│   ├── icons/                  # Extension icons (16px, 32px, 48px, 128px)
│   ├── popup/                  # Toolbar popup UI (popup.html, popup.css, popup.js)
│   └── src/                    # background.js, constants.js, content.js, inject.js, styles.css
├── website/                    # Marketing website & SEO landing pages (speedmint.vercel.app)
│   ├── assets/                 # Web-optimized WebP/PNG/JPG assets and icons
│   ├── index.html              # Homepage & interactive speed sandbox
│   ├── features.html           # Feature showcase
│   ├── how-it-works.html       # Setup & shortcuts guide
│   ├── faq.html                # FAQ & schema markup
│   ├── youtube-speed-controller.html
│   ├── online-course-video-speed.html
│   └── robots.txt / sitemap.xml
├── store-assets/               # Chrome Web Store & AMO promo tiles, screenshots, brand files
├── docs/                       # Internal project documentation (SEO checklist, notes)
├── scripts/                    # Build, packaging, and headless Chrome asset rendering scripts
├── tests/                      # Jest unit test suites
├── vercel.json                 # Vercel cleanUrls & routing config
└── package.json
```

---

## Architecture & Technical Decisions

The extension is designed to run cleanly, ensuring zero performance drops:

* **Modular Singleton Orchestrator**: Code in `extension/src/content.js` is partitioned into separate single-responsibility classes (`SettingsManager`, `DOMObserver`, `VideoController`, `WidgetUI`, `ToastUI`, `ShortcutManager`, `AnalyticsManager`) unified under a central `AppController`.
* **High-Performance DOM Traversal**: Instead of periodic deep DOM scanning using CPU-heavy queries (which causes layout thrashing), the script listens to event-driven mutations (`MutationObserver`) and uses tree walkers to skip layout-only nodes. CPU overhead stays close to 0%.
* **YouTube Thumbnail Obstacle Clearance Algorithm**: Evaluates native YouTube overlay bounds (mute buttons, captions, time badges) and places the floating widget into candidate safe slots (below captions, bottom-left/center, top-left/center while strictly protecting YouTube's top-right control area). Dynamically hides the widget if no obstruction-free slot exists.
* **Zero-Leak Lifecycle & Teardown**: To resolve extension context invalidation errors during reloads, the script registers a global `__youtubeSpeedControllerCleanup` callback. It completely tears down previous handlers, observers, timers, and elements before launching a new instance.
* **Layout Compositing**: Uses hardware-accelerated GPU compositing (`transform: translate3d(0,0,0)`) on primary HUD animations to prevent frame drops.
* **Graceful Degradation**: Core APIs fall back gracefully to defaults if the extension runtime gets invalidated or updated while a tab is open.

---

## Local Development & Installation

If you want to run or test the extension locally:

1. Clone or download this repository to your local drive.
2. Launch Google Chrome.
3. Navigate to `chrome://extensions/`.
4. Enable the **Developer mode** toggle switch in the upper right corner.
5. Click the **Load unpacked** button and select the `extension` folder containing `manifest.json`.
6. Open any tab containing an HTML5 video player to load and test the local build.

---

## Packaging & Asset Generation

Run the build script to stage and zip Chrome and Firefox extension packages inside `dist/` (gitignored):

```bash
npm run build
```

This creates:
* `dist/speedmint-chrome.zip`
* `dist/speedmint-firefox.zip`

To regenerate extension icons, store promotional graphics, and web-optimized `.webp` assets using headless Chrome:

```bash
npm run render-assets
```

---

## Contributing Guide

We welcome contributions from the community! To help maintain code quality and security, please follow these guidelines when submitting pull requests:

### 1. Environment Setup
The extension is built using vanilla HTML, CSS, and JavaScript, meaning there are no compilation build steps. However, you will need Node.js to run local tests, packaging, and syntax checks:

```bash
# Clone the repository
git clone https://github.com/danishansari-dev/speedmint.git
cd speedmint

# Install developer dependencies (Jest testing framework)
npm install
```

### 2. Validation & Syntax Checking
Before submitting changes, make sure your scripts are syntactically sound by running:

```powershell
# Check JavaScript syntax
node --check extension/src/content.js
node --check extension/popup/popup.js
node --check extension/src/background.js
node --check extension/src/constants.js

# Validate manifest.json format
node -e "JSON.parse(require('fs').readFileSync('extension/manifest.json','utf8')); console.log('manifest.json is valid')"
```

### 3. Running Unit Tests
We use Jest for unit testing. Make sure to run the test suite and verify that all assertions pass:

```bash
# Run all unit tests
npm test
```

### 4. Coding Standards
* **Vanilla JavaScript Only**: Do not introduce bundlers (Webpack, Rollup), transpilers, or frontend frameworks (React, Vue) to the extension popup or content scripts. Keep code lightweight and fast.
* **JSDoc Formatting**: Annotate all functions, parameters, and return types with descriptive JSDoc block comments.
* **Explanatory Comments**: Add comments detailing *why* code decisions are made, particularly when implementing complex calculations (e.g. coordinates offsetting or mutation filtering).
* **Cross-Browser Compatibility**: Ensure your code remains compatible with both Chrome (Manifest V3) and Firefox (Manifest V3 Gecko configuration).

### 5. Pull Request Workflow
1. Fork the repository and create a branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Commit your modifications with clear, descriptive commit messages.
3. Run the validation checks and Jest tests to verify everything is working.
4. Push your branch to your forked repository and open a Pull Request against `main`.

---

## Current Limitations

* **Detected Videos Only**: The popup dashboard controls only bind when the active browser tab contains a successfully detected HTML5 video player element.
* **Platform Overrides**: Some platforms use strict video player controls that might override external rate modifications. If you encounter issues on specific websites, please report them as a GitHub issue.
