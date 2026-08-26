import './styles.css';

const HF_TOKEN_KEY = 'surer-hf-token';
const activeProject = {
  title: 'নীল আকাশের নিচে',
  latin: 'Neel Akasher Niche',
  genre: 'Bangla lo-fi pop',
  duration: '03:30',
  status: 'Draft',
};

const icons = {
  sparkles: '<path d="m12 3-1.2 3.6a2 2 0 0 1-1.3 1.3L6 9l3.5 1.1a2 2 0 0 1 1.3 1.3L12 15l1.2-3.6a2 2 0 0 1 1.3-1.3L18 9l-3.5-1.1a2 2 0 0 1-1.3-1.3L12 3Z"/><path d="m19 15-.6 1.8a1 1 0 0 1-.6.6L16 18l1.8.6a1 1 0 0 1 .6.6L19 21l.6-1.8a1 1 0 0 1 .6-.6L22 18l-1.8-.6a1 1 0 0 1-.6-.6L19 15Z"/><path d="m5 3-.5 1.5a1 1 0 0 1-.6.6L2.5 5.5 4 6l.5 1.5L5 6l1.5-.5L5 5l-.5-2Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  folder: '<path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H9l2 2h7.5A2.5 2.5 0 0 1 21 8.5v8A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-10Z"/>',
  upload: '<path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"/><path d="M5 14v3.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V14"/>',
  settings: '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a2 2 0 0 0-3.4 1.4v.3a2 2 0 1 1-4 0v-.2a2 2 0 0 0-3.4-1.4l-.1.1A2 2 0 1 1 3 15.2l.1-.1a2 2 0 0 0-1.4-3.4h-.2a2 2 0 1 1 0-4h.2a2 2 0 0 0 1.4-3.4L3 4.2A2 2 0 1 1 5.8 1.4l.1.1a2 2 0 0 0 3.4-1.4V0a2 2 0 1 1 4 0v.2a2 2 0 0 0 3.4 1.4l.1-.1A2 2 0 1 1 19.6 4l-.1.1a2 2 0 0 0 1.4 3.4h.2a2 2 0 1 1 0 4h-.2a2 2 0 0 0-1.5 3.5Z" transform="translate(0 2) scale(.83)"/>',
  play: '<path d="m8 5 11 7-11 7V5Z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/>',
  arrow: '<path d="M5 12h13m-5-5 5 5-5 5"/>',
  chevron: '<path d="m8 10 4 4 4-4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  more: '<circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m3 17 5-5 3 3 2-2 5 5"/>',
  music: '<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
  video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2a5 5 0 0 0 7.1 7.1l1.2-1.2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  sun: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Zm-8 13h4"/>',
  external: '<path d="M14 5h5v5m0-5-7 7"/><path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/>',
  download: '<path d="M12 4v11m0 0 4-4m-4 4-4-4M5 20h14"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h10M18 18h2"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>',
};

function icon(name, size = 18, className = '') {
  return `<svg class="icon ${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.sparkles}</svg>`;
}

function waveBars(count = 64, seed = 4) {
  const bars = [];
  for (let i = 0; i < count; i++) {
    const a = Math.abs(Math.sin(i * 1.73 + seed) * 0.65 + Math.sin(i * .39 + seed) * .35);
    const h = Math.max(18, Math.round(18 + a * 59));
    bars.push(`<i style="height:${h}%"></i>`);
  }
  return bars.join('');
}

function coverArt(extraClass = '') {
  return `<div class="cover-art ${extraClass}"><div class="cover-haze haze-one"></div><div class="cover-haze haze-two"></div><div class="cover-moon"></div><div class="cover-sun"></div><div class="cover-horizon"></div><div class="cover-copy"><span>সুরের স্টুডিও</span><strong>নীল আকাশের<br/>নিচে</strong><small>ORIGINAL · 2025</small></div><div class="cover-grain"></div></div>`;
}

const app = document.querySelector('#app');
app.innerHTML = `
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark">${icon('sparkles', 19)}</div><span>Surer<span>Studio</span></span></div>
      <div class="workspace-switcher"><div class="workspace-avatar">T</div><div><b>Tithi's workspace</b><span>Creator plan</span></div>${icon('chevron', 15)}</div>
      <nav class="primary-nav" aria-label="Main navigation">
        <p class="nav-label">CREATE</p>
        <button class="nav-item active" data-page="studio">${icon('grid')}<span>Studio</span><em>⌘ 1</em></button>
        <button class="nav-item" data-page="discover">${icon('compass')}<span>Discover</span><em>⌘ 2</em></button>
        <button class="nav-item" data-page="projects">${icon('folder')}<span>My projects</span><b class="nav-badge">4</b></button>
        <p class="nav-label space-top">PUBLISH</p>
        <button class="nav-item" data-page="youtube">${icon('upload')}<span>YouTube export</span><em>⌘ 3</em></button>
      </nav>
      <div class="sidebar-bottom">
        <div class="credits-card"><div class="credits-head"><span>Generation credits</span>${icon('info', 15)}</div><div class="credit-number"><strong>84</strong><span>/ 100 left</span></div><div class="progress"><i></i></div><small>Resets in 12 days</small></div>
        <button class="nav-item" data-page="settings">${icon('settings')}<span>Settings</span></button>
        <div class="profile"><div class="profile-avatar">TN</div><div><b>Tithi Noor</b><span>tithi@example.com</span></div>${icon('more', 18)}</div>
      </div>
    </aside>
    <main class="main-content">
      <header class="topbar"><div class="breadcrumbs"><span id="crumb-parent">Studio</span><span>/</span><b id="crumb-current">New project</b></div><div class="top-actions"><button class="icon-button" aria-label="Toggle theme">${icon('sun', 18)}</button><button class="icon-button notification" aria-label="Notifications">${icon('bell', 18)}<i></i></button><button class="help-button">Need help?</button></div></header>
      <div id="page-content"></div>
    </main>
  </div>
  <div class="toast-region" aria-live="polite"></div>
  <div class="modal-backdrop" id="hf-modal" aria-hidden="true"><div class="modal"><button class="modal-close" data-close-modal>${icon('plus', 18)}</button><div class="modal-icon">${icon('lock', 21)}</div><h2>Connect Hugging Face</h2><p>Your token stays in this browser and is only sent to Hugging Face Inference Providers.</p><label class="field-label" for="hf-token">Access token</label><input id="hf-token" type="password" placeholder="hf_••••••••••••••••" autocomplete="off"/><div class="modal-note">Create a token with <b>Inference</b> permission in your Hugging Face settings.</div><button class="button button-primary full" data-save-token>Save token ${icon('arrow', 16)}</button><a class="modal-link" href="https://huggingface.co/settings/tokens" target="_blank" rel="noreferrer">Open Hugging Face settings ${icon('external', 14)}</a></div></div>
`;

const pageContent = document.querySelector('#page-content');
const crumbParent = document.querySelector('#crumb-parent');
const crumbCurrent = document.querySelector('#crumb-current');
let currentPage = 'studio';
let isPlaying = false;
let audioContext;
let playTimer;

function studioPage() {
  return `
    <section class="page-heading"><div><p class="eyebrow">WEDNESDAY, AUGUST 26, 2026</p><h1>Good evening, Tithi <span class="wave-hello">✦</span></h1><p class="heading-sub">Shape a little more feeling into the world today.</p></div><button class="button button-secondary" data-open-token>${icon('link', 16)} Connect Hugging Face</button></section>
    <section class="hero-banner">
      <div class="hero-content"><div class="hero-kicker"><span class="live-dot"></span>AI MUSIC WORKSPACE <span class="hero-slash">/</span> BANGLA EDITION</div><h2>Your next song<br/><i>starts here.</i></h2><p>From a single feeling to a YouTube-ready release.<br/>Write in Bangla, English, or both.</p><div class="hero-meta"><span>${icon('sparkles', 14)} Powered by Hugging Face</span><span class="meta-separator"></span><span>${icon('clock', 14)} 3–4 min tracks</span></div></div>
      <div class="hero-visual"><div class="hero-orb orb-a"></div><div class="hero-orb orb-b"></div><div class="hero-ring"></div><div class="hero-spark spark-a">✦</div><div class="hero-spark spark-b">✧</div><div class="hero-note note-a">♪</div><div class="hero-note note-b">♫</div><div class="hero-wave">${waveBars(35, 12)}</div><div class="hero-caption">make something <span>real</span></div></div>
    </section>
    <div class="content-grid">
      <section class="create-card card">
        <div class="card-title-row"><div><span class="section-overline">NEW PROJECT</span><h2>Start with a vibe</h2></div><span class="step-pill">01 <i></i> 03</span></div>
        <div class="mode-tabs" role="tablist"><button class="mode-tab active" data-mode="audio">${icon('music', 17)} Audio</button><button class="mode-tab" data-mode="video">${icon('video', 17)} Music video</button><button class="mode-tab" data-mode="thumbnail">${icon('image', 17)} Thumbnail</button></div>
        <div class="prompt-wrap"><label for="prompt">Describe the feeling</label><textarea id="prompt" rows="3">একটি নরম, স্বপ্নময় বাংলা লো-ফাই পপ গান — বর্ষার রাতে হারিয়ে যাওয়া ভালোবাসার কথা। মৃদু গিটার, warm pads, soft tabla, intimate female vocal.</textarea><div class="prompt-footer"><span>Try a lyric, mood, or a full scene</span><b id="char-count">158 / 500</b></div></div>
        <div class="form-row"><div class="field-group"><label for="genre">Style</label><div class="select-wrap"><select id="genre"><option>Bangla lo-fi pop</option><option>Modern Baul fusion</option><option>Rabindra-inspired ambient</option><option>Bangla cinematic ballad</option><option>Dhaka indie rock</option></select>${icon('chevron', 15)}</div></div><div class="field-group"><label for="mood">Mood</label><div class="select-wrap"><select id="mood"><option>Dreamy & nostalgic</option><option>Joyful & bright</option><option>Heartfelt & slow</option><option>Rainy & intimate</option><option>Hopeful & cinematic</option></select>${icon('chevron', 15)}</div></div></div>
        <div class="form-group"><div class="label-line"><label>Length</label><span>Recommended for YouTube</span></div><div class="duration-options"><button data-duration="03:00">03:00</button><button class="selected" data-duration="03:30">03:30</button><button data-duration="04:00">04:00</button></div></div>
        <div class="form-group"><div class="label-line"><label>Sound palette</label><span>Pick up to 4</span></div><div class="chips"><button class="chip selected">Soft guitar</button><button class="chip selected">Warm pads</button><button class="chip">Tabla</button><button class="chip">Bansuri</button><button class="chip">Bass</button><button class="chip">Vinyl texture</button><button class="chip add-chip">${icon('plus', 13)} Add</button></div></div>
        <div class="create-actions"><button class="button button-primary generate-button" id="generate-button">${icon('sparkles', 16)} Generate ${icon('arrow', 16)}</button><span class="generation-hint">~ 2 min · uses 8 credits</span></div>
      </section>
      <section class="right-column">
        <div class="latest-card card"><div class="card-title-row compact"><div><span class="section-overline">IN PROGRESS</span><h2>Your latest project</h2></div><button class="more-button" aria-label="More options">${icon('more', 18)}</button></div><div class="project-preview"><div class="preview-cover">${coverArt()}</div><div class="preview-details"><div class="status-row"><span class="status-dot"></span><span>Draft · edited just now</span></div><h3>${activeProject.title}</h3><p>${activeProject.genre} <span>·</span> ${activeProject.duration}</p><div class="mini-wave">${waveBars(45, 5)}</div><div class="player-row"><button class="play-button" id="play-button" aria-label="Play preview">${icon('play', 15)}</button><span id="play-time">00:00</span><div class="player-line"><i></i></div><span>03:30</span><button class="volume-button">${icon('sliders', 15)}</button></div></div></div><div class="project-footer"><span>${icon('check', 14)} Cover art ready</span><span>${icon('check', 14)} Lyrics drafted</span><button data-page-link="youtube">Prepare release ${icon('arrow', 14)}</button></div></div>
        <div class="shortcut-card"><div class="shortcut-icon">${icon('sparkles', 19)}</div><div><span class="section-overline">QUICK IDEA</span><h3>“একটু বৃষ্টি, একটু তুমি”</h3><p>A rainy-day acoustic duet with a soft, hopeful ending.</p></div><button class="round-button" data-use-idea aria-label="Use idea">${icon('arrow', 16)}</button></div>
      </section>
    </div>
    <section class="discovery-section"><div class="section-heading-row"><div><span class="section-overline">CURATED FOR YOU</span><h2>Explore Bangla presets</h2></div><button class="text-button" data-page-link="discover">See all ${icon('arrow', 15)}</button></div><div class="preset-grid"><button class="preset-card preset-rain" data-preset="একটি বিষণ্ণ, cinematic বাংলা ballad — রাতের শহর, দূরের ট্রেন, এবং না বলা কথাগুলো।"><span class="preset-icon">☂</span><span><b>শহরের বৃষ্টি</b><small>Rainy cinematic ballad</small></span>${icon('arrow', 16)}</button><button class="preset-card preset-baulan" data-preset="আনন্দময় আধুনিক বাংলা বাউল fusion — dotara, hand claps, earthy percussion, and a joyful chorus."><span class="preset-icon">◌</span><span><b>মনের মানুষ</b><small>Modern Baul fusion</small></span>${icon('arrow', 16)}</button><button class="preset-card preset-sunset" data-preset="A warm Bengali indie pop song at golden hour — clean electric guitar, gentle drums, nostalgic female vocal."><span class="preset-icon">◒</span><span><b>শেষ বিকেল</b><small>Golden hour indie pop</small></span>${icon('arrow', 16)}</button></div></section>
  `;
}

function discoverPage() {
  return `<section class="page-heading"><div><p class="eyebrow">INSPIRATION LIBRARY</p><h1>Find your <i>sound.</i></h1><p class="heading-sub">Start with a Bangla story, then make it yours.</p></div><button class="button button-primary" data-page-link="studio">${icon('plus', 16)} New project</button></section><div class="discover-toolbar"><div class="search-input">${icon('search', 17)}<input id="preset-search" placeholder="Search moods, genres, instruments…"/><span>⌘ K</span></div><div class="filter-chips"><button class="filter-chip active">All</button><button class="filter-chip">Lo-fi</button><button class="filter-chip">Baul</button><button class="filter-chip">Cinematic</button></div></div><section class="discover-grid">${discoverCards()}</section>`;
}

function discoverCards() {
  const cards = [
    ['শহরের বৃষ্টি','Rainy cinematic ballad','একটি ধীর বাংলা গান, ভেজা জানালার পাশে বসে পুরোনো কথা মনে পড়ে। পিয়ানো, cello, soft female vocal.','rain','2.4k'],
    ['মনের মানুষ','Modern Baul fusion','Upbeat Bengali folk-pop with dotara, khol, handclaps, and a warm singalong hook about finding your person.','baul','1.8k'],
    ['শেষ বিকেল','Golden hour indie pop','Nostalgic indie pop in Bangla, clean guitar and gentle drums, the last light of a summer afternoon.','sunset','3.1k'],
    ['চাঁদের নৌকা','Dreamy folk ambient','স্বপ্নের মতো নরম বাংলা ambient folk, bansuri, tanpura drone, and a quiet river under moonlight.','moon','957'],
    ['ঢাকার রাত','Urban Bangla electronica','Late-night Dhaka city pop with analog synths, crisp beat, subtle tabla and a confident vocal.','city','1.2k'],
    ['ফিরে এসো','Acoustic heartbreak','An intimate acoustic Bengali heartbreak song, fingerpicked guitar, room reverb, and a hopeful final chorus.','heart','2.7k'],
  ];
  return cards.map(([title, sub, prompt, theme, uses]) => `<article class="inspiration-card" data-search="${title} ${sub} ${prompt}"><div class="inspiration-art art-${theme}"><div class="art-symbol">${theme === 'rain' ? '☂' : theme === 'baul' ? '◌' : theme === 'sunset' ? '◒' : theme === 'moon' ? '☾' : theme === 'city' ? '▥' : '♡'}</div><span>বাংলা preset</span></div><div class="inspiration-body"><div><h3>${title}</h3><p>${sub}</p></div><span class="uses">${uses} uses</span><button class="use-preset" data-preset="${prompt}">Use preset ${icon('arrow', 14)}</button></div></article>`).join('');
}

function projectsPage() {
  return `<section class="page-heading"><div><p class="eyebrow">YOUR CREATIVE ARCHIVE</p><h1>My projects</h1><p class="heading-sub">Every idea has a place to become a song.</p></div><button class="button button-primary" data-page-link="studio">${icon('plus', 16)} New project</button></section><div class="project-filter-row"><div class="filter-chips"><button class="filter-chip active">All projects <span>4</span></button><button class="filter-chip">Drafts <span>2</span></button><button class="filter-chip">Ready to publish <span>1</span></button></div><button class="sort-button">Recently edited ${icon('chevron', 14)}</button></div><section class="projects-table card"><div class="table-head"><span>PROJECT</span><span>FORMAT</span><span>STATUS</span><span>UPDATED</span><span></span></div>${[['নীল আকাশের নিচে','Bangla lo-fi pop','Audio + cover','Draft','Just now','rain'],['শহরের আলো','Cinematic pop','Audio','Ready to publish','Aug 24, 2026','city'],['মনের মানুষ','Baul fusion','Music video','Processing','Aug 21, 2026','baul'],['বৃষ্টির গান','Acoustic folk','Audio','Draft','Aug 17, 2026','moon']].map((p,i)=>`<div class="table-row"><div class="table-project"><div class="table-thumb art-${p[5]}">${p[5] === 'rain' ? '☂' : p[5] === 'city' ? '▥' : p[5] === 'baul' ? '◌' : '☾'}</div><div><b>${p[0]}</b><small>${p[1]}</small></div></div><span>${p[2]}</span><span class="table-status status-${i === 1 ? 'ready' : i === 2 ? 'processing' : 'draft'}"><i></i>${p[3]}</span><span>${p[4]}</span><button class="more-button">${icon('more', 18)}</button></div>`).join('')}</section>`;
}

function youtubePage() {
  return `<section class="page-heading"><div><p class="eyebrow">RELEASE WORKSPACE</p><h1>Make it <i>watchable.</i></h1><p class="heading-sub">Package your song, thumbnail, and metadata for YouTube.</p></div><div class="youtube-mark">${icon('upload', 16)} YouTube</div></section><div class="release-layout"><section class="release-main card"><div class="card-title-row"><div><span class="section-overline">01 · SELECT PROJECT</span><h2>Ready for release</h2></div><span class="ready-pill">${icon('check', 13)} 3 of 3 ready</span></div><div class="release-project"><div class="release-cover">${coverArt()}</div><div class="release-copy"><span class="status-badge">AUDIO + COVER ART</span><h3>${activeProject.title}</h3><p>Bangla lo-fi pop <span>·</span> 03:30 <span>·</span> 24-bit WAV</p><button class="text-button">Change project ${icon('arrow', 14)}</button></div></div><div class="release-divider"></div><div class="card-title-row compact"><div><span class="section-overline">02 · YOUTUBE DETAILS</span><h2>Tell your story</h2></div><span class="counter">0 / 100</span></div><div class="field-group full-field"><label for="yt-title">Video title</label><input id="yt-title" value="নীল আকাশের নিচে — Bangla Lo-fi Pop | Surer Studio"/><span class="field-tip">Clear titles help the right listeners find you.</span></div><div class="field-group full-field"><label for="yt-description">Description</label><textarea id="yt-description" rows="5">নীল আকাশের নিচে — একটি AI-assisted বাংলা লো-ফাই পপ গান। বর্ষার রাতে কিছু না বলা কথা, কিছু পুরোনো স্মৃতি। ☁️🌧️

Created with Surer Studio + Hugging Face AI.
Listen with headphones for the full texture.

#BanglaMusic #BanglaLofi #AIMusic</textarea></div><div class="field-group full-field"><label for="yt-tags">Tags</label><input id="yt-tags" value="bangla music, bangla lofi, ai music, bengali song, lo-fi pop, বাংলা গান"/></div><div class="release-actions"><button class="button button-primary" data-publish>${icon('upload', 16)} Export & publish</button><button class="button button-ghost" data-export>${icon('download', 16)} Download pack</button></div></section><aside class="release-side"><div class="checklist-card card"><div class="card-title-row compact"><div><span class="section-overline">PUBLISHING CHECKLIST</span><h2>Almost there</h2></div>${icon('check', 17, 'green-icon')}</div><ul class="checklist"><li class="done"><span>${icon('check', 14)}</span><div><b>Audio master</b><small>WAV · 24-bit · -14 LUFS</small></div></li><li class="done"><span>${icon('check', 14)}</span><div><b>Professional thumbnail</b><small>1280 × 720 · ready</small></div></li><li class="done"><span>${icon('check', 14)}</span><div><b>Title & description</b><small>Metadata added</small></div></li><li><span>${icon('upload', 14)}</span><div><b>Connect YouTube</b><small>Required for direct publishing</small></div><button class="tiny-link">Connect</button></li></ul><div class="checklist-foot">${icon('info', 14)} You keep full ownership of your generated files.</div></div><div class="thumbnail-card card"><div class="card-title-row compact"><div><span class="section-overline">THUMBNAIL PREVIEW</span><h2>Scroll-stopping</h2></div><button class="more-button">${icon('more', 18)}</button></div><div class="yt-thumbnail">${coverArt()}<div class="yt-duration">03:30</div></div><button class="button button-ghost full" data-mode-link="thumbnail">${icon('image', 15)} Regenerate thumbnail</button></div></aside></div>`;
}

function settingsPage() {
  const hasToken = Boolean(localStorage.getItem(HF_TOKEN_KEY));
  return `<section class="page-heading"><div><p class="eyebrow">WORKSPACE PREFERENCES</p><h1>Settings</h1><p class="heading-sub">Make Surer Studio feel like your own.</p></div></section><div class="settings-layout"><section class="settings-section card"><div class="card-title-row compact"><div><span class="section-overline">AI CONNECTION</span><h2>Hugging Face</h2></div><span class="connection-state ${hasToken ? 'connected' : ''}"><i></i>${hasToken ? 'Connected' : 'Not connected'}</span></div><p class="settings-copy">Use Hugging Face Inference API for music and thumbnail generation. Your token is stored locally in this browser.</p><div class="hf-model"><div class="model-icon">🤗</div><div><b>facebook/musicgen-small</b><small>Text to music · Audio</small></div><span>Primary</span></div><div class="hf-model"><div class="model-icon purple">✦</div><div><b>stabilityai/stable-diffusion-xl-base-1.0</b><small>Text to image · Thumbnail</small></div><span>Primary</span></div><button class="button button-secondary" data-open-token>${icon('settings', 15)} ${hasToken ? 'Update token' : 'Connect token'}</button></section><section class="settings-section card"><span class="section-overline">DEFAULTS</span><h2>Creative defaults</h2><div class="setting-line"><div><b>Preferred language</b><small>Used for starter prompts and metadata</small></div><span class="setting-select">বাংলা + English ${icon('chevron', 14)}</span></div><div class="setting-line"><div><b>Default track length</b><small>Long enough for a YouTube release</small></div><span class="setting-select">03:30 ${icon('chevron', 14)}</span></div><div class="setting-line"><div><b>Audio format</b><small>Best for mastering and upload</small></div><span class="setting-select">WAV · 24-bit ${icon('chevron', 14)}</span></div></section></div>`;
}

function renderPage(page = currentPage) {
  currentPage = page;
  const pages = { studio: studioPage, discover: discoverPage, projects: projectsPage, youtube: youtubePage, settings: settingsPage };
  pageContent.innerHTML = (pages[page] || studioPage)();
  document.querySelectorAll('.nav-item').forEach((item) => item.classList.toggle('active', item.dataset.page === page));
  const labels = { studio: ['Studio', 'New project'], discover: ['Discover', 'Inspiration library'], projects: ['My projects', 'All projects'], youtube: ['YouTube export', 'Release workspace'], settings: ['Settings', 'Preferences'] };
  crumbParent.textContent = labels[page][0];
  crumbCurrent.textContent = labels[page][1];
  bindPageEvents();
}

function toast(message, type = 'default') {
  const region = document.querySelector('.toast-region');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `${type === 'success' ? icon('check', 16) : icon('info', 16)}<span>${message}</span>`;
  region.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, 4300);
}

function bindPageEvents() {
  document.querySelectorAll('[data-page-link]').forEach((el) => el.addEventListener('click', () => renderPage(el.dataset.pageLink)));
  document.querySelectorAll('[data-mode-link]').forEach((el) => el.addEventListener('click', () => { renderPage('studio'); setTimeout(() => document.querySelector('[data-mode="thumbnail"]')?.click(), 0); }));
  document.querySelectorAll('.mode-tab').forEach((tab) => tab.addEventListener('click', () => {
    document.querySelectorAll('.mode-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const button = document.querySelector('#generate-button');
    const mode = tab.dataset.mode;
    if (mode === 'video') { button.innerHTML = `${icon('video', 16)} Generate video pack ${icon('arrow', 16)}`; toast('Video mode creates a visual pack around your track.'); }
    else if (mode === 'thumbnail') { button.innerHTML = `${icon('image', 16)} Generate thumbnail ${icon('arrow', 16)}`; toast('Thumbnail mode turns your story into cover art.'); }
    else { button.innerHTML = `${icon('sparkles', 16)} Generate ${icon('arrow', 16)}`; }
  }));
  document.querySelectorAll('.duration-options button').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('.duration-options button').forEach((b) => b.classList.remove('selected')); button.classList.add('selected'); }));
  document.querySelectorAll('.chip:not(.add-chip)').forEach((chip) => chip.addEventListener('click', () => chip.classList.toggle('selected')));
  document.querySelectorAll('.preset-card, .use-preset').forEach((el) => el.addEventListener('click', (event) => { if (el.classList.contains('use-preset') || el.dataset.preset) { renderPage('studio'); setTimeout(() => { const prompt = document.querySelector('#prompt'); if (prompt) { prompt.value = el.dataset.preset || el.closest('[data-preset]')?.dataset.preset || ''; updateCharCount(); prompt.focus(); } }, 0); } }));
  document.querySelector('#prompt')?.addEventListener('input', updateCharCount);
  document.querySelector('#play-button')?.addEventListener('click', togglePreview);
  document.querySelector('#generate-button')?.addEventListener('click', generateProject);
  document.querySelector('#preset-search')?.addEventListener('input', (event) => { const query = event.target.value.toLowerCase(); document.querySelectorAll('.inspiration-card').forEach((card) => { card.style.display = card.dataset.search.toLowerCase().includes(query) ? '' : 'none'; }); });
  document.querySelectorAll('.filter-chip').forEach((chip) => chip.addEventListener('click', () => { chip.parentElement.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active')); chip.classList.add('active'); }));
  document.querySelector('[data-publish]')?.addEventListener('click', () => toast('Connect YouTube in Settings to publish directly. Your release pack is ready to export.', 'success'));
  document.querySelector('[data-export]')?.addEventListener('click', () => toast('Release pack prepared — audio, thumbnail, and metadata are ready.', 'success'));
}

function updateCharCount() {
  const prompt = document.querySelector('#prompt');
  const counter = document.querySelector('#char-count');
  if (prompt && counter) counter.textContent = `${prompt.value.length} / 500`;
}

function togglePreview() {
  const button = document.querySelector('#play-button');
  const time = document.querySelector('#play-time');
  if (!button) return;
  isPlaying = !isPlaying;
  button.innerHTML = icon(isPlaying ? 'pause' : 'play', 15);
  if (isPlaying) {
    playSoftPreview();
    let seconds = 0;
    playTimer = setInterval(() => { seconds = (seconds + 1) % 211; if (time) time.textContent = `00:${String(seconds).padStart(2, '0')}`; }, 1000);
  } else { clearInterval(playTimer); if (time) time.textContent = '00:00'; }
}

function playSoftPreview() {
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const notes = [261.63, 329.63, 392, 493.88];
    notes.forEach((freq, index) => { const osc = audioContext.createOscillator(); const gain = audioContext.createGain(); osc.type = 'sine'; osc.frequency.value = freq; gain.gain.setValueAtTime(0.0001, audioContext.currentTime + index * .08); gain.gain.exponentialRampToValueAtTime(.035, audioContext.currentTime + index * .08 + .04); gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + index * .08 + 1.5); osc.connect(gain).connect(audioContext.destination); osc.start(audioContext.currentTime + index * .08); osc.stop(audioContext.currentTime + 1.6); });
  } catch { /* Preview is optional in browsers without Web Audio. */ }
}

async function generateProject() {
  const button = document.querySelector('#generate-button');
  const prompt = document.querySelector('#prompt')?.value.trim();
  const mode = document.querySelector('.mode-tab.active')?.dataset.mode || 'audio';
  const token = localStorage.getItem(HF_TOKEN_KEY);
  if (!prompt) { toast('Add a feeling or scene before generating.'); return; }
  const original = button.innerHTML;
  button.disabled = true;
  button.innerHTML = `<span class="spinner"></span> ${mode === 'thumbnail' ? 'Painting your cover…' : 'Composing your idea…'}`;
  if (!token) {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    button.disabled = false; button.innerHTML = original;
    toast(`Demo ${mode} ready. Connect your Hugging Face token for a real generation.`, 'success');
    document.querySelector('.latest-card')?.classList.add('pulse-card');
    return;
  }
  try {
    const endpoint = mode === 'thumbnail' ? 'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0' : 'https://api-inference.huggingface.co/models/facebook/musicgen-small';
    const response = await fetch(endpoint, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ inputs: prompt, parameters: mode === 'audio' ? { max_new_tokens: 512 } : undefined }) });
    if (!response.ok) { const info = await response.json().catch(() => ({})); throw new Error(info.error || `Hugging Face returned ${response.status}`); }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = mode === 'thumbnail' ? 'surer-studio-thumbnail.png' : 'surer-studio-track.wav'; a.click(); URL.revokeObjectURL(url);
    toast(`${mode === 'thumbnail' ? 'Thumbnail' : 'Audio'} generated and downloaded.`, 'success');
  } catch (error) { toast(error.message || 'Generation failed. Check your Hugging Face token.'); }
  finally { button.disabled = false; button.innerHTML = original; }
}

document.querySelectorAll('.nav-item').forEach((item) => item.addEventListener('click', () => renderPage(item.dataset.page)));
document.addEventListener('click', (event) => { if (event.target.closest('[data-open-token]')) openTokenModal(); if (event.target.closest('[data-close-modal]')) closeTokenModal(); if (event.target.closest('[data-save-token]')) saveToken(); });
function openTokenModal() { const modal = document.querySelector('#hf-modal'); modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.querySelector('#hf-token').value = localStorage.getItem(HF_TOKEN_KEY) || ''; setTimeout(() => document.querySelector('#hf-token').focus(), 100); }
function closeTokenModal() { const modal = document.querySelector('#hf-modal'); modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }
function saveToken() { const token = document.querySelector('#hf-token').value.trim(); if (!token) { toast('Paste a Hugging Face access token to connect.'); return; } localStorage.setItem(HF_TOKEN_KEY, token); closeTokenModal(); toast('Hugging Face connected. You can generate real assets now.', 'success'); if (currentPage === 'settings') renderPage('settings'); }
document.querySelector('#hf-modal').addEventListener('click', (event) => { if (event.target.id === 'hf-modal') closeTokenModal(); });
renderPage('studio');
