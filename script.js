const appFrame = document.getElementById('appFrame');
const viewerName = document.getElementById('viewer-name');
const viewerLink = document.getElementById('viewer-link');

const appSources = {
  calculator: {
    title: 'Calculator (Local)',
    url: 'apps/calculator/index.html',
  },
  weather: {
    title: 'Weather (State: Coming Soon)',
    url: 'apps/weather/index.html',
  },
  games: {
    title: 'Games (Local)',
    url: 'apps/games/index.html',
  },
};

function setViewer(appKey) {
  const app = appSources[appKey];
  if (!app) return;
  viewerName.textContent = app.title;
  viewerLink.href = app.url;
  appFrame.src = app.url;
}

document.querySelectorAll('button[data-app]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setViewer(btn.dataset.app);
    document.getElementById('live').scrollIntoView({ behavior: 'smooth' });
  });
});

const root = document.documentElement;

function adjustBrightness(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16);
  let r = (num >> 16) + amount;
  let g = ((num >> 8) & 0x00FF) + amount;
  let b = (num & 0x0000FF) + amount;
  r = Math.max(Math.min(255, r), 0);
  g = Math.max(Math.min(255, g), 0);
  b = Math.max(Math.min(255, b), 0);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function getContrastYIQ(hexcolor){
  const c = hexcolor.replace('#', '');
  const r = parseInt(c.substr(0,2),16);
  const g = parseInt(c.substr(2,2),16);
  const b = parseInt(c.substr(4,2),16);
  const yiq = (r*299 + g*587 + b*114)/1000;
  return (yiq >= 128) ? '#2b1950' : '#ffffff';
}

function applyTheme(color) {
  root.style.setProperty('--accent', color);
  root.style.setProperty('--accent-2', adjustBrightness(color, 35));
  root.style.setProperty('--border', `${color}40`);
  root.style.setProperty('--shadow', `0 15px 45px ${color}35`);
  root.style.setProperty('--hero-start', color);
  root.style.setProperty('--hero-end', adjustBrightness(color, 60));

  const textColor = getContrastYIQ(color);
  root.style.setProperty('--text', textColor);
  root.style.setProperty('--text-light', textColor === '#ffffff' ? 'rgba(255,255,255,0.85)' : '#7b609a');

  document.querySelectorAll('.project-image').forEach(img => {
    img.style.filter = 'brightness(0.95)';
  });
}

document.querySelectorAll('.color-swatch').forEach((swatch) => {
  swatch.style.cursor = 'pointer';
  swatch.addEventListener('click', () => {
    const color = swatch.dataset.label;
    applyTheme(color);
  });
});

// initial load
setViewer('calculator');
applyTheme('#be4b7b');
