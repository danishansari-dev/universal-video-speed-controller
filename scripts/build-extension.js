"use strict";

/**
 * Packages SpeedMint Chrome (MV3) and Firefox (AMO) extension bundles into dist/.
 *
 * Why this exists:
 * Keeps build outputs isolated from the repository root and swaps manifest.firefox.json
 * inside a staged copy so tracked files in extension/ are never mutated during builds.
 */

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const rootDir = path.resolve(__dirname, "..");
const extDir = path.join(rootDir, "extension");
const distDir = path.join(rootDir, "dist");

const RUNTIME_ENTRIES = ["_locales", "icons", "popup", "src"];

/**
 * Recursively copies a file or directory into the target path.
 * @param {string} src - Source file or directory path.
 * @param {string} dest - Destination file or directory path.
 * @returns {void}
 */
function copyRecursive(src, dest) {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
    return;
  }

  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

/**
 * Creates a ZIP archive from a staged extension folder using platform tooling.
 * @param {string} stageDir - Directory containing the staged extension files.
 * @param {string} zipPath - Destination .zip file path.
 * @returns {void}
 */
function createZipArchive(stageDir, zipPath) {
  if (fs.existsSync(zipPath)) {
    fs.rmSync(zipPath, { force: true });
  }

  if (process.platform === "win32") {
    const escapedSrc = path.join(stageDir, "*").replace(/'/g, "''");
    const escapedDest = zipPath.replace(/'/g, "''");
    const result = spawnSync(
      "powershell.exe",
      ["-NoProfile", "-Command", `Compress-Archive -Path '${escapedSrc}' -DestinationPath '${escapedDest}' -Force`],
      { encoding: "utf8" }
    );
    if (result.status !== 0) {
      throw new Error(`Failed to zip ${stageDir}: ${result.stderr || result.stdout}`);
    }
    return;
  }

  const result = spawnSync("zip", ["-r", zipPath, "."], {
    cwd: stageDir,
    encoding: "utf8"
  });
  if (result.status !== 0) {
    throw new Error(`Failed to zip ${stageDir}: ${result.stderr || result.stdout}`);
  }
}

/**
 * Stages and packages a single browser target (Chrome or Firefox).
 * @param {string} targetName - Target identifier ("chrome" or "firefox").
 * @param {string} manifestFile - Source manifest filename inside extension/.
 * @returns {string} Path to the generated .zip archive.
 */
function buildTarget(targetName, manifestFile) {
  const stageDir = path.join(distDir, targetName);
  const zipPath = path.join(distDir, `speedmint-${targetName}.zip`);

  fs.rmSync(stageDir, { recursive: true, force: true });
  fs.mkdirSync(stageDir, { recursive: true });

  // Copy target manifest as manifest.json at the archive root so browsers load it cleanly.
  fs.copyFileSync(path.join(extDir, manifestFile), path.join(stageDir, "manifest.json"));

  for (const entry of RUNTIME_ENTRIES) {
    copyRecursive(path.join(extDir, entry), path.join(stageDir, entry));
  }

  createZipArchive(stageDir, zipPath);
  console.log(`Built ${path.relative(rootDir, zipPath)}`);
  return zipPath;
}

fs.mkdirSync(distDir, { recursive: true });
buildTarget("chrome", "manifest.json");
buildTarget("firefox", "manifest.firefox.json");
