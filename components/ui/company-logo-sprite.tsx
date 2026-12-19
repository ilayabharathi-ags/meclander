import type { CSSProperties } from 'react';
import { sitePath } from '@/lib/site-path';
import logoSizes from '@/components/company-logo-sizes.json';

const RASTER_SPRITE_URL = sitePath('/company-logos/company-logos-sprite.webp');
const SVG_SPRITE_URL = sitePath('/company-logos/company-logos-svg-sprite.svg');

const RASTER_INDEX: Record<string, number> = {
  'adobe.webp': 0,
  'intel.webp': 1,
  'salesforce.webp': 2,
  'cisco.webp': 3,
  'oracle.webp': 4,
  'atlassian.webp': 5,
  'paypal.webp': 6,
  'linkedin.webp': 7,
  'dell.png': 8,
  'sap.webp': 9,
  'qualcomm.webp': 10,
  'vmware.webp': 11,
  'redhat.webp': 12,
  'siemens.webp': 13,
  'service-now.webp': 14,
  'hpe.webp': 15,
};

const SVG_IDS = new Set([
  'google.svg',
  'microsoft.svg',
  'microsoft-on-white.svg',
  'amazon.svg',
  'amazon-on-white.svg',
  'meta.svg',
  'ibm.svg',
  'github.svg',
  'autodesk.svg',
  'figma.svg',
]);

const SHEET_W = 1120;
const SHEET_H = 384;
const CELL_W = 280;
const CELL_H = 96;
const COLS = 4;

export function CompanyLogoSprite({
  file,
  name,
  width,
  height,
  className,
  style,
}: {
  file: string;
  name: string;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const meta = (logoSizes as Record<string, { width: number; height: number }>)[file];
  const w = width ?? meta?.width ?? 100;
  const h = height ?? meta?.height ?? 32;

  if (SVG_IDS.has(file)) {
    const symId = file.replace('.svg', '');
    return (
      <svg
        role={name ? 'img' : undefined}
        aria-label={name || undefined}
        aria-hidden={!name || undefined}
        width={w}
        height={h}
        preserveAspectRatio="xMidYMid meet"
        data-logo={file}
        className={className}
        style={style}
      >
        <use href={`${SVG_SPRITE_URL}#${symId}`} />
      </svg>
    );
  }

  const idx = RASTER_INDEX[file];
  if (idx !== undefined && meta) {
    const col = idx % COLS;
    const row = Math.floor(idx / COLS);
    const boxW = meta.width * 2;
    const boxH = meta.height * 2;
    const x = col * CELL_W + (CELL_W - boxW) / 2;
    const y = row * CELL_H + (CELL_H - boxH) / 2;

    return (
      <span
        role={name ? 'img' : undefined}
        aria-label={name || undefined}
        aria-hidden={!name || undefined}
        data-logo={file}
        className={className ? `relative inline-block overflow-hidden ${className}` : 'relative inline-block overflow-hidden'}
        style={{
          width: `${w}px`,
          aspectRatio: `${meta.width} / ${meta.height}`,
          ...style,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={RASTER_SPRITE_URL}
          alt=""
          aria-hidden="true"
          width={SHEET_W}
          height={SHEET_H}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute max-w-none"
          style={{
            width: `${(SHEET_W / boxW) * 100}%`,
            height: `${(SHEET_H / boxH) * 100}%`,
            left: `${-(x / boxW) * 100}%`,
            top: `${-(y / boxH) * 100}%`,
            maxWidth: 'none',
            maxHeight: 'none',
          }}
        />
      </span>
    );
  }

  return (
    // Fallback for company logos outside the homepage sprite (e.g. program pages)
    <img src={sitePath(`/company-logos/${file}`)} alt={name} loading="lazy" width={w} height={h} className={className} style={style} />
  );
}
