// Generates the AZ icon set from one geometry. Run from the repo root: node brand/make-icons.cjs "$PWD"
// Keep the paths in sync with components/custom/BrandIcon.tsx.
const fs = require("fs");
const path = require("path");
const root = process.argv[2];
const sharp = require(path.join(root, "node_modules/sharp"));

// Glyph geometry on a 100-unit grid (x 4–98, y 8–90).
const A = "M4 90L38 8H56L72.2 47H54.2L47 29.7L22 90ZM76 78H85L90 90H74Z";
const Z = "M39.8 47H98L66 78H76L74 90H32L64 59H34.9Z";

const petrol = "#134E5E";
const petrolDeep = "#0C222D";
const white = "#FFFFFF";
const amber = "#F5A623";
const ink = "#202A30";

/** A square icon: background, optional corner radius, glyph scaled about the centre. */
function icon({ bg, a, z, radius = 24, scale = 0.76, seam = false }) {
  // Centre the glyph box (4..98, 8..90 → centre 51, 49) in the 100×100 canvas.
  const tx = 50 - 51 * scale;
  const ty = 50 - 49 * scale;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100"${radius ? ` rx="${radius}"` : ""} fill="${bg}"/>
  <g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale})">
    <path fill="${a}" d="${A}"/>
    <path fill="${z}" d="${Z}"${seam ? ` stroke="${bg}" stroke-width="5" paint-order="stroke"` : ""}/>
  </g>
</svg>
`;
}

/** The standalone monogram on a transparent background, cropped to the glyph. */
function monogram({ a, z }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="2 6 98 86">
  <path fill="${a}" d="${A}"/>
  <path fill="${z}" d="${Z}"/>
</svg>
`;
}

async function png(svg, size, file) {
  await sharp(Buffer.from(svg), { density: 1200 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(file);
}

/** A PNG-in-ICO file with one entry per buffer. */
function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, data } of pngs) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(entry);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

(async () => {
  const app = path.join(root, "app");
  const pub = path.join(root, "public/icons");
  const brand = path.join(root, "brand");
  fs.mkdirSync(pub, { recursive: true });
  fs.mkdirSync(brand, { recursive: true });

  const primary = icon({ bg: petrol, a: white, z: amber });
  // Tiny sizes: a larger glyph and tighter corners keep it legible at 16px.
  const favicon = icon({ bg: petrol, a: white, z: amber, radius: 20, scale: 0.86 });
  // iOS and Android apply their own masks: full bleed, no transparent corners.
  const fullBleed = icon({ bg: petrol, a: white, z: amber, radius: 0, scale: 0.7 });
  // Maskable: the glyph stays inside the central 80% safe zone.
  const maskable = icon({ bg: petrol, a: white, z: amber, radius: 0, scale: 0.56 });

  // Site icons (Next.js metadata files and the web manifest).
  fs.writeFileSync(path.join(app, "icon.svg"), favicon);
  await png(fullBleed, 180, path.join(app, "apple-icon.png"));
  await png(primary, 192, path.join(pub, "icon-192.png"));
  await png(primary, 512, path.join(pub, "icon-512.png"));
  await png(maskable, 512, path.join(pub, "icon-maskable-512.png"));
  const icoEntries = [];
  for (const size of [16, 32, 48]) {
    icoEntries.push({ size, data: await sharp(Buffer.from(favicon), { density: 1200 }).resize(size, size).png().toBuffer() });
  }
  fs.writeFileSync(path.join(app, "favicon.ico"), ico(icoEntries));

  // Brand source files (not served): every variant from the icon system sheet.
  const variants = {
    "az-app-icon.svg": primary,
    "az-app-icon-light.svg": icon({ bg: white, a: petrol, z: amber }),
    "az-app-icon-dark.svg": icon({ bg: petrolDeep, a: white, z: amber }),
    "az-app-icon-mono-light.svg": icon({ bg: "#FFFFFF", a: ink, z: ink, seam: true }),
    "az-app-icon-mono-dark.svg": icon({ bg: ink, a: "#FFFFFF", z: "#FFFFFF", seam: true }),
    "az-app-icon-maskable.svg": maskable,
    "az-favicon.svg": favicon,
    "az-monogram.svg": monogram({ a: petrol, z: amber }),
    "az-monogram-on-dark.svg": monogram({ a: white, z: amber }),
  };
  for (const [name, svg] of Object.entries(variants)) {
    fs.writeFileSync(path.join(brand, name), svg);
    await png(svg, 1024, path.join(brand, name.replace(".svg", "-1024.png")));
  }
  console.log("done");
})();
