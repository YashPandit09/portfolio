// The hero uses public/portrait/photo.jpg, a full-color 4:5 crop.
// The optional dither.png is retained for older designs.
// Run after replacing the photo:  npm run portrait
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const src = path.join(root, 'public/yash-photo.jpg');
const outDir = path.join(root, 'public/portrait');
const W = 280; // Width of the dither, half the size of the color crop
const H = Math.round((W * 5) / 4);
const DOTS = [0xec, 0xed, 0xee];

async function crop() {
  const meta = await sharp(src).metadata();
  const width = Math.round(meta.width * 0.74);
  const height = Math.min(Math.round((width * 5) / 4), meta.height);
  const left = Math.round((meta.width - width) / 2);
  const top = Math.min(Math.round(meta.height * 0.075), meta.height - height);
  return sharp(src).extract({ left, top, width, height });
}

const smooth = (a, b, t) => {
  const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

// Fade the busy background towards `fadeTo` outside an ellipse around head and shoulders.
function vignette(gray, fadeTo) {
  const g = Float32Array.from(gray);
  const cx = W * 0.5, cy = H * 0.47, rx = W * 0.5, ry = H * 0.62;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const f = smooth(0.62, 1.08, Math.hypot((x - cx) / rx, (y - cy) / ry));
      const i = y * W + x;
      g[i] = g[i] * (1 - f) + fadeTo * f;
    }
  }
  return g;
}

// Atkinson dithering: pass 6/8 of the quantisation error to six neighbours.
function atkinson(px) {
  const out = new Uint8Array(W * H);
  const spread = [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const v = px[i] < 128 ? 0 : 255;
      out[i] = v;
      const err = (px[i] - v) / 8;
      for (const [dx, dy] of spread) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < W && ny < H) px[ny * W + nx] += err;
      }
    }
  }
  return out;
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });

  await (await crop()).resize(W * 2, H * 2).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(outDir, 'photo.jpg'));

  const { data: gray } = await (await crop())
    .resize(W, H)
    .grayscale()
    .normalise()
    .linear(1.15, -(128 * 1.15) + 128)
    .sharpen()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Dots where the photo is light; the background fades to black (no dots).
  const bits = atkinson(vignette(gray, 0));
  const rgba = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) rgba.set([...DOTS, bits[i] === 255 ? 255 : 0], i * 4);
  await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
    .png({ palette: true, compressionLevel: 9 })
    .toFile(path.join(outDir, 'dither.png'));

  for (const f of fs.readdirSync(outDir)) {
    console.log(`public/portrait/${f}  ${(fs.statSync(path.join(outDir, f)).size / 1024).toFixed(1)} KB`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
