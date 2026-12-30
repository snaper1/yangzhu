import { build } from "esbuild";
import {
  cpSync,
  readFileSync,
  writeFileSync,
  existsSync,
  readdirSync,
  unlinkSync,
} from "node:fs";
const api = existsSync("docs/api.json")
  ? readFileSync("docs/api.json", "utf8")
  : '""';
const value = JSON.parse(api);
if (value !== "" && !/^https:\/\/[a-z0-9.-]+$/.test(value))
  throw Error("请检查 docs/api.json");
for (const name of readdirSync("docs/assets"))
  if (
    /^index-[\w-]+\.(js|css)$/.test(name) &&
    !existsSync("dist/assets/" + name)
  )
    unlinkSync("docs/assets/" + name);
cpSync("dist", "docs", { recursive: true });
writeFileSync("docs/api.json", api);
writeFileSync("docs/.nojekyll", "");
await build({
  entryPoints: ["worker.ts"],
  outfile: "cloudflare.js",
  bundle: true,
  format: "esm",
  charset: "utf8",
  platform: "browser",
});
const bundles = readdirSync("dist/assets").map((name) => "./assets/" + name);
writeFileSync(
  "docs/sw.js",
  readFileSync("public/sw.js", "utf8").replace(
    "/* bundles */",
    bundles.map((name) => JSON.stringify(name)).join(","),
  ),
);
