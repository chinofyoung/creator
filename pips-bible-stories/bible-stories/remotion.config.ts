import { Config } from "@remotion/cli/config";
import { browserExecutable } from "./scripts/browser.mjs";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");

// Remotion's bundled chrome-headless-shell 158 crashes on the Mac (GPU subprocess: "icudtl.dat not found").
// scripts/browser.mjs picks $REMOTION_BROWSER_EXECUTABLE, else the Puppeteer-cached headless shell when present.
const localBrowser = browserExecutable();
if (localBrowser) {
  Config.setBrowserExecutable(localBrowser);
}
