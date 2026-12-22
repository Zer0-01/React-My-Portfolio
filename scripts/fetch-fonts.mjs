/**
 * Downloads the DESIGN.md typefaces (Clash Display, General Sans) into assets/fonts/.
 *
 * The ITF Free Font License allows self-hosting on our own site but not sharing the files through
 * a repository, so they are git-ignored and fetched before dev, test and build. Files that already
 * match their checksum are kept, so this only uses the network once per checkout.
 * License: https://www.fontshare.com/licenses/itf-ffl
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputDir = join(import.meta.dirname, "../assets/fonts");
const cdn = "https://cdn.fontshare.com/wf";

const clash600 = "FPDAZ2S6SW4QMSRIIKNNGTPM6VIXYMKO/5HNPQ453FRLIQWV2FNOBUU3FKTDZQVSG/Z3MGHFHX6DCTLQ55LJYRJ5MDCZPMFZU6";
const general400 = "MFQT7HFGCR2L5ULQTW6YXYZXXHMPKLJ3/YWQ244D6TACUX5JBKATPOW5I5MGJ3G73/7YY3ZAAE3TRV2LANYOLXNHTPHLXVWTKH";
const general500 = "3RZHWSNONLLWJK3RLPEKUZOMM56GO4LJ/BPDRY7AHVI3MCDXXVXTQQ76H3UXA63S3/SB2OEB6IKZPRR6JT4GFJ2TFT6HBB6AZN";
const general600 = "K46YRH762FH3QJ25IQM3VAXAKCHEXXW4/ISLWQPUZHZF33LRIOTBMFOJL57GBGQ4B/3ZLMEXZEQPLTEPMHTQDAUXP5ZZXCZAEN";

/** WOFF2 is served to browsers; WOFF is for link-preview images, whose renderer can't read WOFF2. */
const fonts = [
  { file: "clash-display-600.woff2", url: `${cdn}/${clash600}.woff2`, sha256: "e748ea11c49f39ae2375dce4fbda8dc971c5ca8b64ac8a838b5daba96f61a10a" },
  { file: "clash-display-600.woff", url: `${cdn}/${clash600}.woff`, sha256: "3c1cb1649614fbc4dcd15ff487b1c2c5601b059bf07f165e48dcee7b2f9dfc75" },
  { file: "general-sans-400.woff2", url: `${cdn}/${general400}.woff2`, sha256: "3ec2be771caf168b077ca05af4df1dace77088e2b3a27da570036e61be58a039" },
  { file: "general-sans-400.woff", url: `${cdn}/${general400}.woff`, sha256: "52af118f703ee6353db036ae62cb0edb9c93d6c0129758f04d28294aa403fce5" },
  { file: "general-sans-500.woff2", url: `${cdn}/${general500}.woff2`, sha256: "c30377df1de8444d07161725c751f458beec07c28034df2fd275d1aa587a239f" },
  { file: "general-sans-500.woff", url: `${cdn}/${general500}.woff`, sha256: "f5beb161290aa5a59727d1f693a142cdad5b36a65ee63995d7388589ec4cfb5c" },
  { file: "general-sans-600.woff2", url: `${cdn}/${general600}.woff2`, sha256: "94a2a0e1ef59728eb65498ed7fe26e5af7e2858a3a4a278a89ac1f83a0544945" },
];

const sha256 = (data) => createHash("sha256").update(data).digest("hex");

async function fetchFont({ file, url, sha256: expected }) {
  const path = join(outputDir, file);
  const existing = await readFile(path).catch(() => null);
  if (existing && sha256(existing) === expected) return;

  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${file}: Fontshare answered ${response.status}`);

  const data = Buffer.from(await response.arrayBuffer());
  if (sha256(data) !== expected) throw new Error(`${file}: checksum mismatch, the file at Fontshare has changed`);
  await writeFile(path, data);
  console.log(`Downloaded ${file}`);
}

await mkdir(outputDir, { recursive: true });
await Promise.all(fonts.map(fetchFont));
