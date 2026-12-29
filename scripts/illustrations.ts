// Makes the small files the site serves from the full-size drawings in the illustrations skill.
// A drawing is used as a mask, so only its transparency is kept: trimmed, scaled down and cut to 16 levels.
import { mkdir } from "node:fs/promises";
import { deflateSync, inflateSync } from "node:zlib";

const longest = 640;
const from = "skills/illustrations/assets/raw";
const to = "public/illustrations";

/** The alpha channel of an 8-bit RGBA PNG. */
function alpha(png: Buffer) {
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (png[24] !== 8 || png[25] !== 6 || png[28] !== 0) throw new Error("Expected an 8-bit RGBA PNG without interlacing");
  const data: Buffer[] = [];
  for (let at = 8; at < png.length; at += png.readUInt32BE(at) + 12) {
    if (png.toString("latin1", at + 4, at + 8) === "IDAT") data.push(png.subarray(at + 8, at + 8 + png.readUInt32BE(at)));
  }
  const raw = inflateSync(Buffer.concat(data));
  const stride = width * 4;
  const pixels = new Uint8Array(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    for (let x = 0; x < stride; x++) {
      const i = y * stride + x;
      const a = x >= 4 ? pixels[i - 4]! : 0;
      const b = y ? pixels[i - stride]! : 0;
      const c = x >= 4 && y ? pixels[i - stride - 4]! : 0;
      const p = a + b - c;
      const paeth = Math.abs(p - a) <= Math.abs(p - b) && Math.abs(p - a) <= Math.abs(p - c) ? a : Math.abs(p - b) <= Math.abs(p - c) ? b : c;
      pixels[i] = raw[y * (stride + 1) + 1 + x]! + [0, a, b, (a + b) >> 1, paeth][filter!]!;
    }
  }
  return { width, height, values: pixels.filter((_, i) => i % 4 === 3) };
}

function chunk(type: string, data: Uint8Array) {
  const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(Bun.hash.crc32(body), body.length + 4);
  return out;
}

export function shrink(png: Buffer) {
  const { width, height, values } = alpha(png);
  let left = width, right = 0, top = height, bottom = 0;
  for (let i = 0; i < values.length; i++) {
    if (values[i]! <= 16) continue;
    const x = i % width, y = Math.floor(i / width);
    left = Math.min(left, x), right = Math.max(right, x + 1);
    top = Math.min(top, y), bottom = Math.max(bottom, y + 1);
  }
  const scale = Math.min(1, longest / Math.max(right - left, bottom - top));
  const w = Math.round((right - left) * scale), h = Math.round((bottom - top) * scale);
  // Four bits a pixel, each row led by a zero for "no filter".
  const row = Math.ceil(w / 2) + 1;
  const rows = Buffer.alloc(row * h);
  for (let y = 0; y < h; y++) {
    const y0 = top + Math.floor(y / scale), y1 = Math.max(y0 + 1, top + Math.floor((y + 1) / scale));
    for (let x = 0; x < w; x++) {
      const x0 = left + Math.floor(x / scale), x1 = Math.max(x0 + 1, left + Math.floor((x + 1) / scale));
      let sum = 0;
      for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) sum += values[j * width + i]!;
      const level = Math.round(sum / ((x1 - x0) * (y1 - y0)) / 17);
      rows[y * row + 1 + (x >> 1)]! |= x % 2 ? level : level << 4;
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(w, 0);
  header.writeUInt32BE(h, 4);
  header.set([4, 3, 0, 0, 0], 8);
  return Buffer.concat([
    png.subarray(0, 8),
    chunk("IHDR", header),
    chunk("PLTE", new Uint8Array(16 * 3)),
    chunk("tRNS", Uint8Array.from({ length: 16 }, (_, level) => level * 17)),
    chunk("IDAT", deflateSync(rows, { level: 9 })),
    chunk("IEND", new Uint8Array()),
  ]);
}

if (import.meta.main) {
  await mkdir(to, { recursive: true });
  for (const file of new Bun.Glob("*.png").scanSync(from)) await Bun.write(`${to}/${file}`, shrink(Buffer.from(await Bun.file(`${from}/${file}`).arrayBuffer())));
}
