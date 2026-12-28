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

function renderRepoCard({ themeName, imageDataUri, stars, forks, version }) {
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

function renderSiteCard({ themeName, logoDataUri }) {
  const t = THEMES[themeName];
  const pillText = '官方网站';
  const pillWidth = 72;
  const pillX = 808 - pillWidth;
  const pillCenterX = pillX + pillWidth / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="832" height="172" viewBox="0 0 832 172" role="img" aria-label="GregTech Odyssey Official Website Card">
  <defs>
    <clipPath id="site-card-inner">
      <rect x="1" y="1" width="830" height="170" rx="9.5" ry="9.5"/>
    </clipPath>
    <clipPath id="site-logo-pane">
      <rect x="1" y="1" width="275" height="170"/>
    </clipPath>
    <linearGradient id="space-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#090d16"/>
      <stop offset="100%" stop-color="#111827"/>
    </linearGradient>
    <radialGradient id="nebula-glow" cx="50%" cy="50%" r="58%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.16"/>
      <stop offset="55%" stop-color="#6366f1" stop-opacity="0.07"/>
      <stop offset="100%" stop-color="#090d16" stop-opacity="0"/>
    </radialGradient>
    <pattern id="bp-grid" width="22" height="22" patternUnits="userSpaceOnUse">
      <path d="M 22 0 L 0 0 0 22" fill="none" stroke="#94a3b8" stroke-width="0.6" stroke-opacity="0.08"/>
    </pattern>
    <style>
      .sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif; }
      .mono { font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace; }
    </style>
  </defs>

  <rect x="0.5" y="0.5" width="831" height="171" rx="10" ry="10" fill="${t.bg}" stroke="${t.border}" stroke-width="1"/>

  <g clip-path="url(#site-card-inner)">
    <g clip-path="url(#site-logo-pane)">
      <rect x="1" y="1" width="275" height="170" fill="url(#space-bg)"/>
      <rect x="1" y="1" width="275" height="170" fill="url(#bp-grid)"/>
      <rect x="1" y="1" width="275" height="170" fill="url(#nebula-glow)"/>
      <circle cx="138.5" cy="86" r="68" fill="none" stroke="#94a3b8" stroke-width="0.75" stroke-opacity="0.14"/>
      <circle cx="138.5" cy="86" r="102" fill="none" stroke="#94a3b8" stroke-width="0.75" stroke-opacity="0.08"/>
      <path d="M 15 24 L 15 15 L 24 15 M 262 24 L 262 15 L 253 15 M 15 148 L 15 157 L 24 157 M 262 148 L 262 157 L 253 157" fill="none" stroke="#94a3b8" stroke-width="1" stroke-opacity="0.28"/>
      <image href="${logoDataUri}" x="24.5" y="48" width="228" height="76" preserveAspectRatio="xMidYMid meet"/>
    </g>
    <line x1="276" y1="1" x2="276" y2="171" stroke="${t.divider}" stroke-width="1"/>
  </g>

  <!-- Site Header -->
  <g transform="translate(300, 27)">
    <path fill="${t.icon}" d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM5.78 8.75a9.64 9.64 0 0 0 1.363 4.177c.255.426.542.832.857 1.215.245-.296.551-.705.857-1.215A9.64 9.64 0 0 0 10.22 8.75Zm4.44-1.5a9.64 9.64 0 0 0-1.363-4.177c-.307-.51-.612-.919-.857-1.215a9.927 9.927 0 0 0-.857 1.215A9.64 9.64 0 0 0 5.78 7.25Zm-5.944 1.5H1.543a6.507 6.507 0 0 0 4.666 5.5c-.123-.181-.24-.365-.352-.552-.715-1.192-1.437-2.874-1.581-4.948Zm-2.733-1.5h2.733c.144-2.074.866-3.756 1.58-4.948.12-.197.237-.381.353-.552a6.507 6.507 0 0 0-4.666 5.5Zm10.181 1.5c-.144 2.074-.866 3.756-1.58 4.948-.12.197-.237.381-.353.552a6.507 6.507 0 0 0 4.666-5.5Zm2.733-1.5a6.507 6.507 0 0 0-4.666-5.5c.123.181.24.365.353.552.714 1.192 1.436 2.874 1.58 4.948Z"/>
  </g>
  <text x="323" y="39" class="mono" font-size="14" font-weight="600" fill="${t.accent}">gtodyssey.com</text>

  <!-- Site Pill -->
  <rect x="${pillX}" y="23" width="${pillWidth}" height="22" rx="11" ry="11" fill="${t.pillBg}" stroke="${t.pillBorder}" stroke-width="1"/>
  <text x="${pillCenterX}" y="37.5" class="sans" font-size="11.5" fill="${t.pillFg}" text-anchor="middle">${pillText}</text>

  <!-- Title & Description -->
  <text x="300" y="75" class="sans" font-size="16.5" font-weight="600" fill="${t.fg}">GregTech Odyssey 官方网站</text>
  <text x="300" y="101" class="sans" font-size="13.5" font-weight="400" fill="${t.muted}">提供整合包在线图鉴与配方查询、新手入门指南、文档及版本更新日志。</text>

  <!-- Bottom Divider -->
  <line x1="300" y1="123" x2="808" y2="123" stroke="${t.subtleDivider}" stroke-width="1"/>

  <!-- Feature 1: Compendium -->
  <g transform="translate(300, 138) scale(0.875)">
    <path fill="${t.icon}" d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z"/>
  </g>
  <text x="319" y="149.5" class="sans" font-size="12.5" fill="${t.muted}">在线图鉴与攻略</text>

  <!-- Feature 2: Docs & Changelogs -->
  <g transform="translate(428, 138) scale(0.875)">
    <path fill="${t.icon}" d="M1.75 1h8.5c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0 1 10.25 10H7.061l-2.574 2.573A1.458 1.458 0 0 1 2 11.543V10h-.25A1.75 1.75 0 0 1 0 8.25v-5.5C0 1.784.784 1 1.75 1ZM1.5 2.75v5.5c0 .138.112.25.25.25h1a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h3.5a.25.25 0 0 0 .25-.25v-5.5a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25Zm13 2a.25.25 0 0 0-.25-.25h-.5a.75.75 0 0 1 0-1.5h.5c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0 1 14.25 12H14v1.543a1.458 1.458 0 0 1-2.487 1.03L9.22 12.28a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215l2.22 2.22v-2.19a.75.75 0 0 1 .75-.75h1a.25.25 0 0 0 .25-.25Z"/>
  </g>
  <text x="447" y="149.5" class="sans" font-size="12.5" fill="${t.muted}">社区与更新日志</text>

  <!-- Feature 3: Traffic -->
  <g transform="translate(556, 138) scale(0.875)">
    <path fill="${t.icon}" d="M6 2a.75.75 0 0 1 .696.471L10 10.731l1.304-3.26A.75.75 0 0 1 12 7h3.25a.75.75 0 0 1 0 1.5h-2.742l-1.812 4.528a.751.751 0 0 1-1.392 0L6 4.77 4.696 8.03A.75.75 0 0 1 4 8.5H.75a.75.75 0 0 1 0-1.5h2.742l1.812-4.529A.751.751 0 0 1 6 2Z"/>
  </g>
  <text x="575" y="149.5" class="sans" font-size="12.5">
    <tspan fill="${t.muted}" font-weight="400">日均 </tspan><tspan fill="${t.fg}" font-weight="600">2,000</tspan><tspan fill="${t.muted}" font-weight="400"> PV</tspan>
  </text>

  <!-- Action Cue -->
  <text x="808" y="149.5" class="sans" font-size="12.5" fill="${t.accent}" text-anchor="end">访问官网 ↗</text>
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
  const logoPath = path.join(assetsDir, 'gto-logo.png');

  const imageDataUri = `data:image/jpeg;base64,${fs.readFileSync(heroPath).toString('base64')}`;
  const stats = await fetchStats();
  fs.writeFileSync(
    path.join(assetsDir, 'gto-card-light.svg'),
    renderRepoCard({ themeName: 'light', imageDataUri, ...stats }),
    'utf8'
  );
  fs.writeFileSync(
    path.join(assetsDir, 'gto-card-dark.svg'),
    renderRepoCard({ themeName: 'dark', imageDataUri, ...stats }),
    'utf8'
  );

  if (fs.existsSync(logoPath)) {
    const logoDataUri = `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}`;
    fs.writeFileSync(
      path.join(assetsDir, 'gto-site-light.svg'),
      renderSiteCard({ themeName: 'light', logoDataUri }),
      'utf8'
    );
    fs.writeFileSync(
      path.join(assetsDir, 'gto-site-dark.svg'),
      renderSiteCard({ themeName: 'dark', logoDataUri }),
      'utf8'
    );
  }

  console.log('Updated cards:', stats);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
