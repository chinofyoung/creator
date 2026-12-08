import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const root = process.argv[2];
const outDir = process.argv[3];
const frames = process.argv.slice(4).map((s) => { const [n, f] = s.split(":"); return { n, f: Number(f) }; });
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts") , publicDir: path.join(root, "public")});
const composition = await selectComposition({ serveUrl, id: process.env.COMP ?? "Ep01Onions" });
for (const { n, f } of frames) {
  await renderStill({ composition, serveUrl, frame: f, output: path.join(outDir, `${n}.png`), imageFormat: "png" });
  console.log("ok", n, f);
}
