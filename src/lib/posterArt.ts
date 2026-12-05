import type { TitleItem } from '../data/catalog';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getMotifSvg(item: TitleItem): string {
  const [c1, c2, c3] = item.palette;
  switch (item.motif) {
    case 'cosmic':
      return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="poster-svg" aria-hidden="true">
        <defs>
          <radialGradient id="g-${item.id}" cx="70%" cy="28%" r="72%">
            <stop offset="0%" stop-color="${c3}" stop-opacity="0.72"/>
            <stop offset="45%" stop-color="${c2}" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="${c1}" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="320" height="200" fill="url(#g-${item.id})"/>
        <circle cx="228" cy="64" r="46" fill="${c3}" fill-opacity="0.22"/>
        <circle cx="228" cy="64" r="30" fill="${c1}" fill-opacity="0.7" stroke="${c3}" stroke-opacity="0.55" stroke-width="1.5"/>
        <ellipse cx="228" cy="64" rx="74" ry="15" transform="rotate(-16 228 64)" fill="none" stroke="${c3}" stroke-opacity="0.45" stroke-width="1.5"/>
        <circle cx="48" cy="40" r="1.5" fill="#fff" fill-opacity="0.8"/>
        <circle cx="96" cy="24" r="1" fill="#fff" fill-opacity="0.7"/>
        <circle cx="148" cy="54" r="1.5" fill="#fff" fill-opacity="0.6"/>
        <circle cx="66" cy="112" r="1.2" fill="#fff" fill-opacity="0.5"/>
        <circle cx="284" cy="120" r="1.5" fill="#fff" fill-opacity="0.75"/>
      </svg>`;
    case 'neon':
      return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="poster-svg" aria-hidden="true">
        <defs>
          <linearGradient id="g-${item.id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="55%" stop-color="${c2}" stop-opacity="0.78"/>
            <stop offset="100%" stop-color="${c3}" stop-opacity="0.62"/>
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#g-${item.id})"/>
        <line x1="0" y1="150" x2="320" y2="105" stroke="${c3}" stroke-opacity="0.45" stroke-width="2"/>
        <line x1="0" y1="168" x2="320" y2="128" stroke="${c2}" stroke-opacity="0.55" stroke-width="1.5"/>
        <rect x="206" y="28" width="44" height="104" rx="4" fill="${c1}" fill-opacity="0.52" stroke="${c3}" stroke-opacity="0.38"/>
        <rect x="258" y="52" width="34" height="84" rx="4" fill="${c1}" fill-opacity="0.45" stroke="${c2}" stroke-opacity="0.45"/>
        <circle cx="88" cy="68" r="42" fill="${c3}" fill-opacity="0.16"/>
      </svg>`;
    case 'sunset':
      return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="poster-svg" aria-hidden="true">
        <defs>
          <linearGradient id="g-${item.id}" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="58%" stop-color="${c2}" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="${c3}" stop-opacity="0.75"/>
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#g-${item.id})"/>
        <circle cx="222" cy="74" r="48" fill="${c3}" fill-opacity="0.42"/>
        <path d="M0 144 Q90 108 185 138 T320 124 L320 200 L0 200 Z" fill="${c1}" fill-opacity="0.72"/>
        <path d="M0 164 Q130 132 240 162 T320 150 L320 200 L0 200 Z" fill="#0d0d0d" fill-opacity="0.58"/>
      </svg>`;
    case 'crimson':
      return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="poster-svg" aria-hidden="true">
        <defs>
          <linearGradient id="g-${item.id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="60%" stop-color="${c2}" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="${c3}" stop-opacity="0.48"/>
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#g-${item.id})"/>
        <polygon points="180,0 320,0 240,200 110,200" fill="${c2}" fill-opacity="0.28"/>
        <polygon points="245,0 320,0 320,160 190,200" fill="#000" fill-opacity="0.35"/>
        <line x1="176" y1="0" x2="108" y2="200" stroke="${c3}" stroke-opacity="0.5" stroke-width="2"/>
      </svg>`;
    case 'ocean':
      return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="poster-svg" aria-hidden="true">
        <defs>
          <linearGradient id="g-${item.id}" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="55%" stop-color="${c2}" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="${c3}" stop-opacity="0.5"/>
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#g-${item.id})"/>
        <circle cx="242" cy="54" r="28" fill="${c3}" fill-opacity="0.3"/>
        <path d="M0 124 Q80 108 160 124 T320 120 L320 200 L0 200 Z" fill="${c1}" fill-opacity="0.55"/>
        <path d="M0 148 Q70 134 150 148 T320 144 L320 200 L0 200 Z" fill="#090d16" fill-opacity="0.65"/>
      </svg>`;
    case 'forest':
      return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="poster-svg" aria-hidden="true">
        <defs>
          <linearGradient id="g-${item.id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="65%" stop-color="${c2}" stop-opacity="0.78"/>
            <stop offset="100%" stop-color="${c3}" stop-opacity="0.4"/>
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#g-${item.id})"/>
        <polygon points="210,165 245,56 280,165" fill="#07120c" fill-opacity="0.65"/>
        <polygon points="162,175 196,76 230,175" fill="#07120c" fill-opacity="0.5"/>
        <polygon points="256,175 288,88 320,175" fill="#07120c" fill-opacity="0.6"/>
        <circle cx="240" cy="48" r="26" fill="${c3}" fill-opacity="0.25"/>
      </svg>`;
    case 'gold':
      return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="poster-svg" aria-hidden="true">
        <defs>
          <radialGradient id="g-${item.id}" cx="75%" cy="30%" r="80%">
            <stop offset="0%" stop-color="${c3}" stop-opacity="0.75"/>
            <stop offset="50%" stop-color="${c2}" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="${c1}"/>
          </radialGradient>
        </defs>
        <rect width="320" height="200" fill="url(#g-${item.id})"/>
        <rect x="26" y="22" width="268" height="156" rx="10" fill="none" stroke="${c3}" stroke-opacity="0.3" stroke-width="1.5"/>
        <circle cx="240" cy="70" r="56" fill="${c3}" fill-opacity="0.16"/>
      </svg>`;
    case 'velvet':
      return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="poster-svg" aria-hidden="true">
        <defs>
          <radialGradient id="g-${item.id}" cx="35%" cy="25%" r="85%">
            <stop offset="0%" stop-color="${c2}" stop-opacity="0.88"/>
            <stop offset="65%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="#0a0a0c"/>
          </radialGradient>
        </defs>
        <rect width="320" height="200" fill="url(#g-${item.id})"/>
        <path d="M180 0 C220 60 220 140 180 200 L320 200 L320 0 Z" fill="${c3}" fill-opacity="0.15"/>
        <circle cx="244" cy="96" r="54" fill="none" stroke="${c3}" stroke-opacity="0.32" stroke-width="1.5"/>
      </svg>`;
    case 'ember':
      return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="poster-svg" aria-hidden="true">
        <defs>
          <linearGradient id="g-${item.id}" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="55%" stop-color="${c2}" stop-opacity="0.82"/>
            <stop offset="100%" stop-color="${c3}" stop-opacity="0.62"/>
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#g-${item.id})"/>
        <circle cx="248" cy="54" r="64" fill="${c3}" fill-opacity="0.24"/>
        <path d="M0 130 L320 72 L320 200 L0 200 Z" fill="#0a0a0c" fill-opacity="0.52"/>
      </svg>`;
    case 'noir':
    default:
      return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" class="poster-svg" aria-hidden="true">
        <defs>
          <linearGradient id="g-${item.id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="65%" stop-color="${c2}" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="${c3}" stop-opacity="0.35"/>
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill="url(#g-${item.id})"/>
        <line x1="205" y1="0" x2="125" y2="200" stroke="#fff" stroke-opacity="0.09" stroke-width="24"/>
        <line x1="252" y1="0" x2="172" y2="200" stroke="#fff" stroke-opacity="0.06" stroke-width="14"/>
        <circle cx="246" cy="58" r="34" fill="${c3}" fill-opacity="0.16"/>
      </svg>`;
  }
}

export function renderPosterHtml(
  item: TitleItem,
  options: { variant?: 'landscape' | 'portrait' | 'square'; showTitle?: boolean; badge?: string } = {}
): string {
  const { variant = 'landscape', showTitle = true, badge } = options;
  const tagLabel = item.type === 'TV Shows' ? 'ORIGINAL SERIES' : 'ORIGINAL FILM';
  const badgeHtml = badge ? `<span class="poster-corner-badge">${escapeHtml(badge)}</span>` : '';
  const titleHtml = showTitle
    ? `<div class="poster-overlay-text">
        <span class="poster-n-label">${tagLabel}</span>
        <span class="poster-art-title">${escapeHtml(item.title)}</span>
      </div>`
    : `<span class="poster-n-corner">${tagLabel}</span>`;

  return `
    <div class="poster-art poster-art--${variant}">
      ${getMotifSvg(item)}
      <div class="poster-vignette"></div>
      ${badgeHtml}
      ${titleHtml}
    </div>
  `;
}
