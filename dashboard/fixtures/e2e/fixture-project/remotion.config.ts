import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");

// Remotion's bundled chrome-headless-shell 158 crashes on this machine
// (GPU subprocess: "icudtl.dat not found"). Fall back to the Puppeteer-cached
// headless shell when present.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const localChrome = path.join(
  os.homedir(),
  ".cache/puppeteer/chrome-headless-shell/mac_arm-136.0.7103.92/chrome-headless-shell-mac-arm64/chrome-headless-shell",
);
if (fs.existsSync(localChrome)) {
  Config.setBrowserExecutable(localChrome);
}
