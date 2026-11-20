import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ImageAsset } from '../data/site';

/**
 * Fallback dimensions used when a hero image cannot be read at build time.
 * They match the layout the blog hero markup was originally designed around.
 */
const DEFAULT_DIMENSIONS = { width: 1672, height: 941 } as const;

interface Dimensions {
  width: number;
  height: number;
}

function parseWebp(buffer: Buffer): Dimensions | null {
  if (buffer.length < 30) return null;
  if (buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WEBP') return null;

  const chunk = buffer.toString('ascii', 12, 16);

  if (chunk === 'VP8X') {
    return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
  }

  if (chunk === 'VP8 ') {
    return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
  }

  if (chunk === 'VP8L') {
    const bits = buffer.readUInt32LE(21);
    return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
  }

  return null;
}

function parsePng(buffer: Buffer): Dimensions | null {
  if (buffer.length < 24) return null;
  if (buffer.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function parseJpeg(buffer: Buffer): Dimensions | null {
  if (buffer.length < 4 || buffer.readUInt16BE(0) !== 0xffd8) return null;

  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    const marker = buffer[offset + 1]!;
    const isStartOfFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);

    if (isStartOfFrame) {
      return { width: buffer.readUInt16BE(offset + 7), height: buffer.readUInt16BE(offset + 5) };
    }

    const segmentLength = buffer.readUInt16BE(offset + 2);
    if (segmentLength < 2) return null;
    offset += 2 + segmentLength;
  }

  return null;
}

/** Read intrinsic image dimensions from a file under `public/` at build time. */
export function readImageDimensions(publicPath: string): Dimensions | null {
  try {
    const relative = decodeURIComponent(publicPath).replace(/^\/+/, '');
    const buffer = readFileSync(join(process.cwd(), 'public', relative));
    return parseWebp(buffer) ?? parsePng(buffer) ?? parseJpeg(buffer);
  } catch {
    return null;
  }
}

/**
 * Build an `ImageAsset` for a blog hero image so it can be shared by the
 * on-page `<img>`, the Open Graph/Twitter preview tags and the BlogPosting JSON-LD.
 */
export function blogHeroImage(heroImage: string | undefined, alt: string): ImageAsset | undefined {
  if (!heroImage) return undefined;

  const dimensions = readImageDimensions(heroImage) ?? DEFAULT_DIMENSIONS;
  return { src: heroImage, width: dimensions.width, height: dimensions.height, alt };
}
