import fs from 'node:fs';
import path from 'node:path';

const REPO = 'GregTech-Odyssey/GregTech-Odyssey';

const THEMES = {
  light: {
    bg: '#ffffff',
    border: '#d1d9e0',
    divider: '#d1d9e0',
    subtleDivider: '#eaeef2',
    fg: '#1f2328',
    muted: '#59636e',
    accent: '#0969da',
    pillBg: '#f6f8fa',
    pillBorder: '#d1d9e0',
    pillFg: '#59636e',
    icon: '#59636e',
    starIcon: '#9a6700',
  },
  dark: {
    bg: '#0d1117',
    border: '#30363d',
    divider: '#30363d',
    subtleDivider: '#21262d',
    fg: '#e6edf3',
    muted: '#8b949e',
    accent: '#4493f8',
    pillBg: '#161b22',
    pillBorder: '#30363d',
    pillFg: '#8b949e',
    icon: '#8b949e',
    starIcon: '#d29922',
  },
};

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatNumber(n) {
  return Number(n).toLocaleString('en-US');
}

function renderCard({ themeName, imageDataUri, stars, forks, version }) {
  const t = THEMES[themeName];
  const starsText = formatNumber(stars);
  const forksText = formatNumber(forks);
  const versionText = version || '0.6.0';

  const pillWidth = Math.max(76, Math.round(versionText.length * 6.9 + 22));
  const pillX = 808 - pillWidth;
  const pillCenterX = pillX + pillWidth / 2;

  const starWidth = 19 + starsText.length * 7.6 + 40;
  const forkX = Math.round(300 + starWidth + 16);
  const forkWidth = 19 + forksText.length * 7.6 + 40;
  const mcX = Math.round(forkX + forkWidth + 16);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="832" height="172" viewBox="0 0 832 172" role="img" aria-label="GregTech Odyssey Repository Card">
  <defs>
    <clipPath id="card-inner">
      <rect x="1" y="1" width="830" height="170" rx="9.5" ry="9.5"/>
    </clipPath>
    <clipPath id="hero-pane">
      <rect x="1" y="1" width="275" height="170"/>
    </clipPath>
    <style>
      .sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif; }
      .mono { font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace; }
    </style>
  </defs>

  <rect x="0.5" y="0.5" width="831" height="171" rx="10" ry="10" fill="${t.bg}" stroke="${t.border}" stroke-width="1"/>

  <g clip-path="url(#card-inner)">
    <g clip-path="url(#hero-pane)">
      <image href="${imageDataUri}" x="1" y="1" width="275" height="170" preserveAspectRatio="xMidYMid slice"/>
    </g>
    <line x1="276" y1="1" x2="276" y2="171" stroke="${t.divider}" stroke-width="1"/>
  </g>

  <!-- Repo Header -->
  <g transform="translate(300, 27)">
    <path fill="${t.icon}" fill-rule="evenodd" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"/>
  </g>
  <text x="323" y="39" class="sans" font-size="14.5">
    <tspan fill="${t.muted}" font-weight="400">GregTech-Odyssey / </tspan><tspan fill="${t.accent}" font-weight="600">GregTech-Odyssey</tspan>
  </text>

  <!-- Version Pill -->
  <rect x="${pillX}" y="23" width="${pillWidth}" height="22" rx="11" ry="11" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
  <text x="${pillCenterX}" y="37.5" class="mono" font-size="11.5" fill="${t.pillFg}" text-anchor="middle">${escapeXml(versionText)}</text>

  <!-- Title & Description -->
  <text x="300" y="75" class="sans" font-size="16.5" font-weight="600" fill="${t.fg}">GregTech Odyssey 整合包</text>
  <text x="300" y="101" class="sans" font-size="13.5" font-weight="400" fill="${t.muted}">以 GregTech Modern 为核心的深度科技整合包，融合原创多方块机制与深度性能优化。</text>

  <!-- Bottom Divider -->
  <line x1="300" y1="123" x2="808" y2="123" stroke="${t.subtleDivider}" stroke-width="1"/>

  <!-- Stars -->
  <g transform="translate(300, 138) scale(0.875)">
    <path fill="${t.starIcon}" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"/>
  </g>
  <text x="319" y="149.5" class="sans" font-size="12.5">
    <tspan fill="${t.fg}" font-weight="600">${escapeXml(starsText)}</tspan><tspan fill="${t.muted}" font-weight="400"> Stars</tspan>
  </text>

  <!-- Forks -->
  <g transform="translate(${forkX}, 138) scale(0.875)">
    <path fill="${t.icon}" fill-rule="evenodd" d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"/>
  </g>
  <text x="${forkX + 19}" y="149.5" class="sans" font-size="12.5">
    <tspan fill="${t.fg}" font-weight="600">${escapeXml(forksText)}</tspan><tspan fill="${t.muted}" font-weight="400"> Forks</tspan>
  </text>

  <!-- Platform -->
  <g transform="translate(${mcX}, 138) scale(0.875)">
    <path fill="${t.icon}" d="m8.878.392 5.25 3.045c.54.314.872.89.872 1.514v6.098a1.75 1.75 0 0 1-.872 1.514l-5.25 3.045a1.75 1.75 0 0 1-1.756 0l-5.25-3.045A1.75 1.75 0 0 1 1 11.049V4.951c0-.624.332-1.201.872-1.514L7.122.392a1.75 1.75 0 0 1 1.756 0ZM7.875 1.69l-4.63 2.685L8 7.133l4.755-2.758-4.63-2.685a.248.248 0 0 0-.25 0ZM2.5 5.677v5.372c0 .09.047.171.125.216l4.625 2.683V8.432Zm6.25 8.271 4.625-2.683a.25.25 0 0 0 .125-.216V5.677L8.75 8.432Z"/>
  </g>
  <text x="${mcX + 19}" y="149.5" class="sans" font-size="12.5" fill="${t.muted}">Minecraft 1.20.1</text>

  <!-- Action Cue -->
  <text x="808" y="149.5" class="sans" font-size="12.5" fill="${t.accent}" text-anchor="end">查看仓库 ↗</text>
</svg>
`;
}

async function fetchStats() {
  if (process.env.STATIC_STATS) {
    return JSON.parse(process.env.STATIC_STATS);
  }
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'xinxinsuried-profile-card',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const repoRes = await fetch(`https://api.github.com/repos/${REPO}`, { headers });
  if (!repoRes.ok) {
    throw new Error(`Failed to fetch repo info: ${repoRes.status}`);
  }
  const repo = await repoRes.json();

  let version = '0.6.0';
  const relRes = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=1`, { headers });
  if (relRes.ok) {
    const releases = await relRes.json();
    if (Array.isArray(releases) && releases[0]?.tag_name) {
      version = releases[0].tag_name;
    }
  }

  return {
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    version,
  };
}

async function main() {
  const rootDir = process.env.OUT_DIR || process.cwd();
  const assetsDir = path.join(rootDir, 'assets');
  const heroPath = path.join(assetsDir, 'hero-crop.jpg');
  const imageDataUri = `data:image/jpeg;base64,${fs.readFileSync(heroPath).toString('base64')}`;

  const stats = await fetchStats();
  fs.writeFileSync(
    path.join(assetsDir, 'gto-card-light.svg'),
    renderCard({ themeName: 'light', imageDataUri, ...stats }),
    'utf8'
  );
  fs.writeFileSync(
    path.join(assetsDir, 'gto-card-dark.svg'),
    renderCard({ themeName: 'dark', imageDataUri, ...stats }),
    'utf8'
  );
  console.log('Updated cards:', stats);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
