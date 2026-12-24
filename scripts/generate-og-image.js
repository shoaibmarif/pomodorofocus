import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function generateOgImage() {
  const width = 1200;
  const height = 630;

  const svg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#080D1A"/>
        <stop offset="50%" stop-color="#0F172A"/>
        <stop offset="100%" stop-color="#080D1A"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="40%" r="50%">
        <stop offset="0%" stop-color="rgba(239, 68, 68, 0.28)"/>
        <stop offset="100%" stop-color="rgba(239, 68, 68, 0)"/>
      </radialGradient>
      <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#EF4444"/>
        <stop offset="100%" stop-color="#F59E0B"/>
      </linearGradient>
    </defs>

    <!-- Background -->
    <rect width="${width}" height="${height}" fill="url(#bg)"/>
    <rect width="${width}" height="${height}" fill="url(#glow)"/>

    <!-- Subtle Grid Overlay -->
    <g opacity="0.06" stroke="#FFFFFF" stroke-width="1">
      <path d="M0 105 H1200 M0 210 H1200 M0 315 H1200 M0 420 H1200 M0 525 H1200" />
      <path d="M150 0 V630 M300 0 V630 M450 0 V630 M600 0 V630 M750 0 V630 M900 0 V630 M1050 0 V630" />
    </g>

    <!-- Center Card / Decorative Container -->
    <rect x="80" y="60" width="1040" height="510" rx="36" fill="rgba(30, 41, 59, 0.55)" stroke="rgba(255, 255, 255, 0.12)" stroke-width="2"/>

    <!-- Brand Emblem -->
    <g transform="translate(140, 120)">
      <rect width="90" height="90" rx="28" fill="url(#badgeGrad)"/>
      <text x="45" y="62" font-size="52" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif">🍅</text>
    </g>

    <!-- Brand Name -->
    <text x="255" y="180" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="54" fill="#FFFFFF" letter-spacing="-1">
      Pomodoro <tspan fill="#EF4444">Focus</tspan>
    </text>

    <!-- Badge -->
    <g transform="translate(675, 142)">
      <rect width="190" height="36" rx="18" fill="rgba(239, 68, 68, 0.18)" stroke="rgba(239, 68, 68, 0.45)" stroke-width="1.5"/>
      <text x="95" y="23" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="14" fill="#F87171" text-anchor="middle" letter-spacing="1">100% PRIVATE &amp; FREE</text>
    </g>

    <!-- Main Headline -->
    <text x="140" y="285" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="46" fill="#F8FAFC" letter-spacing="-0.8">
      Free Online Focus Timer &amp; Productivity App
    </text>

    <!-- Subtitle -->
    <text x="140" y="340" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="400" font-size="24" fill="#94A3B8">
      Drift-free intervals, synthesized soundscapes, task management &amp; deep flow analytics.
    </text>

    <!-- Feature Pills -->
    <g transform="translate(140, 400)">
      <!-- Pill 1 -->
      <rect x="0" y="0" width="210" height="48" rx="16" fill="rgba(15, 23, 42, 0.75)" stroke="rgba(255, 255, 255, 0.15)" stroke-width="1.5"/>
      <text x="105" y="30" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="16" fill="#E2E8F0" text-anchor="middle">⏱️ Drift-Free Precision</text>

      <!-- Pill 2 -->
      <rect x="225" y="0" width="220" height="48" rx="16" fill="rgba(15, 23, 42, 0.75)" stroke="rgba(255, 255, 255, 0.15)" stroke-width="1.5"/>
      <text x="335" y="30" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="16" fill="#E2E8F0" text-anchor="middle">🔒 Zero Remote Tracking</text>

      <!-- Pill 3 -->
      <rect x="460" y="0" width="210" height="48" rx="16" fill="rgba(15, 23, 42, 0.75)" stroke="rgba(255, 255, 255, 0.15)" stroke-width="1.5"/>
      <text x="565" y="30" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="16" fill="#E2E8F0" text-anchor="middle">📝 Integrated Tasks</text>

      <!-- Pill 4 -->
      <rect x="685" y="0" width="235" height="48" rx="16" fill="rgba(15, 23, 42, 0.75)" stroke="rgba(255, 255, 255, 0.15)" stroke-width="1.5"/>
      <text x="802" y="30" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="16" fill="#E2E8F0" text-anchor="middle">📊 7-Day Activity Trends</text>
    </g>

    <!-- Bottom URL Footer -->
    <text x="140" y="525" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="18" fill="#F87171" letter-spacing="0.5">
      pomodorofocus-three.vercel.app
    </text>
    <text x="1000" y="525" font-family="system-ui, -apple-system, sans-serif" font-weight="500" font-size="16" fill="#64748B" text-anchor="end">
      Developed by Shoaib Arif
    </text>
  </svg>
  `;

  const outputPath = path.resolve('public/og-image.png');
  await sharp(Buffer.from(svg))
    .png({ quality: 90, compressionLevel: 8 })
    .toFile(outputPath);

  console.log('og-image.png created successfully at', outputPath);
}

generateOgImage().catch(console.error);
