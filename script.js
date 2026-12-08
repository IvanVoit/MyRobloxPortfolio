/* =========================================================
   IvanVoit Studio | Portfolio
   ---------------------------------------------------------
   1. CONFIG  -> lo que normalmente querrás cambiar
   2. TEXTOS  -> español e inglés
   3. Código de la web
   ========================================================= */

/* ===================== 1. CONFIG ===================== */
const CONFIG = {
  robloxUserId: 3092750017,
  groupId: 390316852,

  // Día en que empezaste a crear juegos. Los meses de experiencia se cuentan solos.
  startDate: '2026-06-01',

  // Tus enlaces. Cambia los '#' por tus enlaces reales.
  links: {
    discord: '#', // p. ej. 'https://discord.gg/tuinvitacion'
    tiktok: '#', // p. ej. 'https://www.tiktok.com/@tuusuario'
    youtube: '#', // p. ej. 'https://www.youtube.com/@tucanal'
    roblox: 'https://www.roblox.com/users/3092750017/profile',
    community: 'https://www.roblox.com/communities/390316852/IvanVoit-Studio',
  },

  // Imágenes propias (opcionales). Si existen en la carpeta Images, se usan
  // cuando no se puede cargar la imagen de Roblox.
  images: {
    logo: 'Images/logo.png',
    avatar: 'Images/avatar.png',
  },

  // Juegos que aparecen en "Mis juegos", en este orden.
  // Las visitas, likes, fotos e iconos se leen solos de Roblox.
  // Si quieres usar tus propias miniaturas, pon por ejemplo:
  //   thumbnails: ['Images/arrows-1.png', 'Images/arrows-2.png']
  games: [
    {
      universeId: 10778595938,
      placeId: 122346808725339,
      name: 'Shoot Arrows For Pets',
      link: 'https://www.roblox.com/games/122346808725339',
      thumbnails: [],
      badge: { es: 'Mi juego estrella', en: 'My flagship game' },
      description: {
        es: 'Dispara flechas lo más lejos que puedas, rompe geodas y consigue mascotas que generan dinero por ti. Con ese dinero compras flechas más potentes, entrenas tu puntería y desbloqueas nuevos biomas. Es el juego en el que más he trabajado y el que más ha gustado a los jugadores.',
        en: 'Shoot arrows as far as you can, crack open geodes and collect pets that earn cash for you. Spend it on stronger arrows, train your aim and unlock new biomes. It is the game I have put the most work into, and the one players have liked the most.',
      },
    },
    {
      universeId: 10777723974,
      placeId: 96725868034088,
      name: 'Vice Studio Tycoon',
      link: 'https://www.roblox.com/games/96725868034088',
      thumbnails: [],
      badge: null,
      description: {
        es: 'Un tycoon con estética synthwave: construye tu propio estudio de neón, compra mejoras, conduce coches, pilla los eventos de dinero aleatorios y haz rebirth para multiplicar lo que ganas. Tiene guardado automático y viene más contenido, como un ático y un helipuerto.',
        en: 'A synthwave tycoon: build your own neon studio, buy upgrades, drive cars, grab random cash drops and rebirth to multiply your earnings. It has auto-save, and more is on the way, like a penthouse and a helipad.',
      },
    },
  ],

  // Modelos de Blender: sube las imágenes a la carpeta Images con estos nombres.
  // La sección solo aparece si al menos una imagen existe.
  models: [
    { src: 'Images/modelo-1.png', caption: '' },
    { src: 'Images/modelo-2.png', caption: '' },
    { src: 'Images/modelo-3.png', caption: '' },
  ],
};

/* Copia de los datos de Roblox del 8/12/2026. Se usa solo si no se puede
   leer data/stats.json (por ejemplo, al abrir index.html con doble clic). */
const FALLBACK_STATS = {
  updatedAt: '2026-12-08T16:40:00.000Z',
  user: {
    displayName: 'IvanVoit',
    followers: 15,
    friends: 110,
    avatar: 'https://tr.rbxcdn.com/30DAY-Avatar-6A9440EE85BCA91FA9DE8784C3F37494-Png/720/720/Avatar/Png/noFilter',
  },
  group: {
    members: 22,
    icon: 'https://tr.rbxcdn.com/180DAY-e2a745f9982c985408a2a666664eaf6a/420/420/Image/Png/noFilter',
  },
  totals: { games: 2, visits: 427 },
  games: [
    {
      universeId: 10778595938, genre: 'Incremental Simulator', visits: 400, favorites: 4, maxPlayers: 4,
      upVotes: 5, downVotes: 1, created: '2026-11-23T02:14:51.129Z', updated: '2026-12-06T22:32:30.540Z',
      icon: 'https://tr.rbxcdn.com/180DAY-d1181d21c00c540b34a6a089296c0a83/512/512/Image/Png/noFilter',
      thumbnails: [
        'https://tr.rbxcdn.com/180DAY-5599042d836d1f90c136af7a0a85e63f/768/432/Image/Png/noFilter',
        'https://tr.rbxcdn.com/180DAY-5e7de018177361231ad098061bec9bf6/768/432/Image/Png/noFilter',
        'https://tr.rbxcdn.com/180DAY-25bbf178329fa32cd351da3c8b8bca1f/768/432/Image/Png/noFilter',
      ],
    },
    {
      universeId: 10777723974, genre: 'Tycoon', visits: 27, favorites: 1, maxPlayers: 6,
      upVotes: 2, downVotes: 0, created: '2026-11-19T00:28:55.993Z', updated: '2026-12-04T00:22:58.500Z',
      icon: 'https://tr.rbxcdn.com/180DAY-3105a2cb53f99d4c278b377ea0bb1410/512/512/Image/Png/noFilter',
      thumbnails: ['https://tr.rbxcdn.com/180DAY-8c53e5ca69471a659cada21c77c2c631/768/432/Image/Png/noFilter'],
    },
  ],
};

/* ===================== 2. TEXTOS ===================== */
const I18N = {
  es: {
    skip: 'Saltar al contenido',
    'nav.about': 'Sobre mí',
    'nav.games': 'Juegos',
    'nav.services': 'Servicios',
    'nav.contact': 'Contacto',
    'nav.community': 'Comunidad',
    'nav.menu': 'Abrir menú',
    socials: 'Redes sociales',
    'hero.status': 'Disponible para encargos',
    'hero.hello': 'Hola, soy Iván',
    'hero.lead': 'Creo juegos de Roblox con buenas mecánicas, animaciones y modelos, pensados para que la gente se lo pase bien y quiera volver. Fundador de IvanVoit Studio.',
    'hero.ctaGames': 'Ver mis juegos',
    'hero.ctaServices': 'Encargar un mapa',
    'hero.hint': 'Mueve el ratón por la baseplate y haz clic',
    'card.followers': 'Seguidores',
    'card.friends': 'Amigos',
    'card.profile': 'Ver perfil de Roblox',
    'card.avatarAlt': 'Avatar de Roblox de IvanVoit',
    'stats.title': 'IvanVoit Studio en números',
    'stats.month': 'Mes de experiencia',
    'stats.months': 'Meses de experiencia',
    'stats.year': 'Año de experiencia',
    'stats.years': 'Años de experiencia',
    'stats.games': 'Juegos publicados',
    'stats.visits': 'Visitas totales',
    'stats.members': 'Miembros en IvanVoit Studio',
    'stats.live': 'Datos reales de Roblox, actualizados {ago}',
    'stats.snapshot': 'Datos de Roblox del {date}',
    'about.title': 'Juegos que dan ganas de volver',
    'about.p1': 'Soy Iván. Llevaba tiempo queriendo crear juegos en Roblox; lo intenté una vez y no terminó de convencerme. Con Claude encontré la forma de convertir mis ideas en juegos de verdad, así que fundé IvanVoit Studio y me puse a ello.',
    'about.p2': 'Quiero hacer juegos con buenas mecánicas, animaciones cuidadas y modelos propios, que enganchen. Nada de juegos hechos solo para sacar Robux: tienen sus game passes, pero lo primero es que la gente disfrute y que se forme una comunidad alrededor.',
    'about.p3': 'Estoy empezando y me está yendo bien. Si necesitas un mapa para tu juego o quieres colaborar conmigo, escríbeme.',
    'about.f.name': 'Nombre',
    'about.f.alias': 'Alias',
    'about.f.roblox': 'En Roblox',
    'about.f.since': 'Creando juegos desde',
    'about.f.tools': 'Herramientas',
    'about.founder': 'Fundador de',
    'about.members': 'miembros en la comunidad',
    'about.view': 'Ver comunidad',
    'games.title': 'Mis juegos',
    'games.sub': 'Haz clic en un juego para ver sus datos y jugarlo en Roblox.',
    'games.visits': '{n} visitas',
    'games.liked': '{p} % de likes',
    'games.details': 'Ver detalles',
    'models.title': 'Modelos en Blender',
    'models.sub': 'Estoy aprendiendo a modelar. Estos son algunos de los modelos que he hecho para mis juegos.',
    'models.open': 'Ampliar imagen',
    'services.title': 'Qué puedo hacer por ti',
    'services.sub': 'Trabajo en Roblox Studio y Blender. Cuéntame tu idea y vemos cómo hacerla.',
    'services.map.t': 'Mapas para tu juego',
    'services.map.d': 'Diseño y construyo mapas en Roblox Studio: lobbies, obbies, zonas de tycoon o de simulador. Tú me das la idea y yo la monto.',
    'services.model.t': 'Modelos 3D sencillos',
    'services.model.d': 'Props y objetos low poly hechos en Blender, listos para usar en Roblox Studio.',
    'services.partner.t': 'Entra en uno de mis juegos',
    'services.partner.d': 'Busco socios que quieran comprar una parte de alguno de mis juegos. Lo que entre irá a anuncios para traer más jugadores.',
    'services.ask': 'Pedir presupuesto',
    'services.talk': 'Hablemos',
    'contact.title': 'Hablemos',
    'contact.sub': 'Para encargos, colaboraciones o cualquier duda, escríbeme por Discord. También subo contenido a TikTok y YouTube.',
    'contact.cta': 'Escríbeme por Discord',
    'contact.discord': 'Únete al servidor',
    'contact.tiktok': 'Sígueme en TikTok',
    'contact.youtube': 'Mira mi canal',
    'contact.community': 'Únete a la comunidad',
    'footer.note': 'Proyecto independiente, sin relación oficial con Roblox Corporation.',
    'footer.top': 'Volver arriba',
    'modal.visits': 'Visitas',
    'modal.favorites': 'Favoritos',
    'modal.rating': 'Valoración',
    'modal.players': 'Jugadores por servidor',
    'modal.noVotes': 'Sin votos',
    'modal.dates': 'Publicado el {created}. Última actualización: {updated}.',
    'modal.play': 'Jugar en Roblox',
    'modal.close': 'Cerrar',
    'modal.shot': 'Captura {n} de {name}',
  },
  en: {
    skip: 'Skip to content',
    'nav.about': 'About',
    'nav.games': 'Games',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.community': 'Community',
    'nav.menu': 'Open menu',
    socials: 'Social media',
    'hero.status': 'Open for commissions',
    'hero.hello': "Hi, I'm Iván",
    'hero.lead': 'I make Roblox games with solid mechanics, animations and models, built so people have fun and keep coming back. Founder of IvanVoit Studio.',
    'hero.ctaGames': 'See my games',
    'hero.ctaServices': 'Commission a map',
    'hero.hint': 'Move your mouse over the baseplate and click',
    'card.followers': 'Followers',
    'card.friends': 'Friends',
    'card.profile': 'View Roblox profile',
    'card.avatarAlt': "IvanVoit's Roblox avatar",
    'stats.title': 'IvanVoit Studio in numbers',
    'stats.month': 'Month of experience',
    'stats.months': 'Months of experience',
    'stats.year': 'Year of experience',
    'stats.years': 'Years of experience',
    'stats.games': 'Games published',
    'stats.visits': 'Total visits',
    'stats.members': 'IvanVoit Studio members',
    'stats.live': 'Live Roblox data, updated {ago}',
    'stats.snapshot': 'Roblox data from {date}',
    'about.title': 'Games worth coming back to',
    'about.p1': "I'm Iván. I'd wanted to make Roblox games for a long time; I tried once and it didn't quite click. With Claude I found a way to turn my ideas into real games, so I founded IvanVoit Studio and got to work.",
    'about.p2': 'I want to make games with solid mechanics, polished animations and my own models, games that actually hook people. No cash grabs: they have game passes, but what comes first is that players have a good time and a community grows around them.',
    'about.p3': "I'm just getting started and it's going well. If you need a map for your game or want to work with me, get in touch.",
    'about.f.name': 'Name',
    'about.f.alias': 'Alias',
    'about.f.roblox': 'On Roblox',
    'about.f.since': 'Making games since',
    'about.f.tools': 'Tools',
    'about.founder': 'Founder of',
    'about.members': 'community members',
    'about.view': 'View community',
    'games.title': 'My games',
    'games.sub': 'Click a game to see its stats and play it on Roblox.',
    'games.visits': '{n} visits',
    'games.liked': '{p}% liked',
    'games.details': 'View details',
    'models.title': 'Blender models',
    'models.sub': "I'm learning to model. Here are some of the models I've made for my games.",
    'models.open': 'Enlarge image',
    'services.title': 'What I can do for you',
    'services.sub': "I work in Roblox Studio and Blender. Tell me your idea and we'll figure out how to build it.",
    'services.map.t': 'Maps for your game',
    'services.map.d': 'I design and build maps in Roblox Studio: lobbies, obbies, tycoon or simulator areas. You bring the idea, I build it.',
    'services.model.t': 'Simple 3D models',
    'services.model.d': 'Low poly props and objects made in Blender, ready to use in Roblox Studio.',
    'services.partner.t': 'Join one of my games',
    'services.partner.d': "I'm looking for partners who want to buy a share of one of my games. Everything that comes in goes into ads to bring in more players.",
    'services.ask': 'Ask for a quote',
    'services.talk': "Let's talk",
    'contact.title': "Let's talk",
    'contact.sub': 'For commissions, collaborations or any questions, message me on Discord. I also post on TikTok and YouTube.',
    'contact.cta': 'Message me on Discord',
    'contact.discord': 'Join the server',
    'contact.tiktok': 'Follow me on TikTok',
    'contact.youtube': 'Watch my channel',
    'contact.community': 'Join the community',
    'footer.note': 'Independent project, not affiliated with Roblox Corporation.',
    'footer.top': 'Back to top',
    'modal.visits': 'Visits',
    'modal.favorites': 'Favorites',
    'modal.rating': 'Rating',
    'modal.players': 'Players per server',
    'modal.noVotes': 'No votes yet',
    'modal.dates': 'Published {created}. Last updated {updated}.',
    'modal.play': 'Play on Roblox',
    'modal.close': 'Close',
    'modal.shot': '{name} screenshot {n}',
  },
};

/* ===================== 3. CÓDIGO ===================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* sin almacenamiento */ } },
};

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

let lang = store.get('lang') || ((navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en');
if (!I18N[lang]) lang = 'es';

let stats = FALLBACK_STATS;
let statsAreLive = false;
let countedUp = false;

const locale = () => (lang === 'es' ? 'es-ES' : 'en-US');
const t = (key, vars = {}) =>
  (I18N[lang][key] ?? I18N.es[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
const fmt = (n) => new Intl.NumberFormat(locale()).format(n);
const fmtDate = (iso, opts = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Intl.DateTimeFormat(locale(), opts).format(new Date(iso));

function timeAgo(iso) {
  const rtf = new Intl.RelativeTimeFormat(locale(), { numeric: 'auto' });
  const minutes = Math.round((new Date(iso) - Date.now()) / 60000);
  if (Math.abs(minutes) < 60) return rtf.format(minutes, 'minute');
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 48) return rtf.format(hours, 'hour');
  return rtf.format(Math.round(hours / 24), 'day');
}

function monthsSince(iso) {
  const start = new Date(iso);
  const now = new Date();
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) months--;
  return Math.max(0, months);
}

function experience() {
  const months = monthsSince(CONFIG.startDate);
  if (months < 12) return { value: months, suffix: '', label: t(months === 1 ? 'stats.month' : 'stats.months') };
  const years = Math.floor(months / 12);
  return { value: years, suffix: months % 12 ? '+' : '', label: t(years === 1 ? 'stats.year' : 'stats.years') };
}

/* Carga una imagen probando varias fuentes por orden */
function setImage(img, sources, onFail) {
  const list = sources.filter(Boolean);
  let i = 0;
  const next = () => {
    if (i >= list.length) {
      img.onerror = null;
      img.removeAttribute('src');
      img.classList.add('is-missing');
      if (onFail) onFail();
      return;
    }
    img.src = list[i++];
  };
  img.classList.remove('is-missing');
  img.onerror = next;
  next();
}

function cleanName(name = '') {
  return name.replace(/^\s*\[[^\]]*\]\s*/, '').trim();
}

function gameList() {
  return CONFIG.games.map((cfg) => {
    const live = (stats.games || []).find((g) => g.universeId === cfg.universeId) || {};
    const shots = cfg.thumbnails && cfg.thumbnails.length ? cfg.thumbnails : live.thumbnails || [];
    return {
      ...live,
      ...cfg,
      name: cfg.name || cleanName(live.name),
      thumbnails: shots,
      icon: cfg.icon || live.icon,
      link: cfg.link || `https://www.roblox.com/games/${cfg.placeId || live.placeId}`,
      description: cfg.description?.[lang] || live.description || '',
    };
  });
}

function likePercent(game) {
  const total = (game.upVotes || 0) + (game.downVotes || 0);
  return total ? Math.round((game.upVotes / total) * 100) : null;
}

/* ---------- Textos ---------- */
function applyLanguage() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  $$('[data-i18n-alt]').forEach((el) => el.setAttribute('alt', t(el.dataset.i18nAlt)));
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('#sinceDate').textContent = fmtDate(CONFIG.startDate, { month: 'long', year: 'numeric' });
  renderStats();
  renderGames();
  renderModels();
  if ($('#gameModal').open && currentGame !== null) fillModal(currentGame);
}

/* ---------- Enlaces e imágenes ---------- */
function applyLinks() {
  $$('[data-link]').forEach((a) => {
    const url = CONFIG.links[a.dataset.link];
    a.href = url || '#';
    if (!url || url === '#') a.removeAttribute('target');
  });
}

function applyImages() {
  $$('[data-img="logo"]').forEach((img) => setImage(img, [stats.group?.icon, CONFIG.images.logo, FALLBACK_STATS.group.icon]));
  $$('[data-img="avatar"]').forEach((img) => setImage(img, [stats.user?.avatar, CONFIG.images.avatar, FALLBACK_STATS.user.avatar]));
}

/* ---------- Estadísticas ---------- */
function statValues() {
  const exp = experience();
  return {
    experience: { value: exp.value, suffix: exp.suffix },
    games: { value: stats.totals?.games ?? CONFIG.games.length, suffix: '' },
    visits: { value: stats.totals?.visits ?? 0, suffix: '' },
    members: { value: stats.group?.members ?? 0, suffix: '' },
  };
}

function renderStats() {
  const values = statValues();
  $('#experienceLabel').textContent = experience().label;

  $$('[data-count]').forEach((el) => {
    const { value, suffix } = values[el.dataset.count];
    el.dataset.target = value;
    el.dataset.suffix = suffix;
    if (countedUp || reduceMotion) el.textContent = fmt(value) + suffix;
  });

  $$('[data-stat]').forEach((el) => {
    const key = el.dataset.stat;
    const value = key === 'members' ? stats.group?.members : stats.user?.[key];
    if (value !== undefined && value !== null) el.textContent = typeof value === 'number' ? fmt(value) : value;
  });

  $('#statsUpdated').textContent = statsAreLive
    ? t('stats.live', { ago: timeAgo(stats.updatedAt) })
    : t('stats.snapshot', { date: fmtDate(stats.updatedAt) });
}

function countUp() {
  if (countedUp) return;
  countedUp = true;
  const start = performance.now();
  const duration = 1400;
  const els = $$('[data-count]');
  const tick = (now) => {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    els.forEach((el) => {
      const target = Number(el.dataset.target || 0);
      el.textContent = fmt(Math.round(target * eased)) + (p === 1 ? el.dataset.suffix || '' : '');
    });
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function watchStats() {
  if (reduceMotion || !('IntersectionObserver' in window)) { countedUp = true; renderStats(); return; }
  $$('[data-count]').forEach((el) => { el.textContent = '0'; });
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { countUp(); io.disconnect(); }
  }, { threshold: 0.4 });
  io.observe($('.stats__grid'));
}

async function loadStats() {
  try {
    const res = await fetch(`data/stats.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    if (!data || !data.totals) throw new Error('datos vacíos');
    stats = data;
    statsAreLive = true;
  } catch {
    statsAreLive = false; // se quedan los datos de respaldo
  }
  applyImages();
  renderStats();
  renderGames();
}

/* ---------- Juegos ---------- */
let currentGame = null;

function renderGames() {
  const grid = $('#gamesGrid');
  grid.innerHTML = '';
  gameList().forEach((game, index) => {
    const pct = likePercent(game);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'game';
    card.setAttribute('aria-haspopup', 'dialog');
    card.innerHTML = `
      <span class="game__media">
        <img alt="" loading="lazy">
        ${game.badge ? `<span class="game__badge">${escapeHtml(game.badge[lang] || '')}</span>` : ''}
      </span>
      <span class="game__body">
        <img class="game__icon" alt="" width="64" height="64" loading="lazy">
        <span class="game__title">
          <span class="game__genre">${escapeHtml(game.genre || 'Roblox')}</span>
          <span class="game__name">${escapeHtml(game.name)}</span>
        </span>
        <span class="game__meta">
          <span><svg aria-hidden="true"><use href="#i-eye"/></svg>${t('games.visits', { n: fmt(game.visits || 0) })}</span>
          ${pct !== null ? `<span><svg aria-hidden="true"><use href="#i-thumb"/></svg>${t('games.liked', { p: pct })}</span>` : ''}
          <span class="game__more">${t('games.details')}</span>
        </span>
      </span>`;
    setImage($('.game__media img', card), [game.thumbnails[0], game.icon]);
    const icon = $('.game__icon', card);
    setImage(icon, [game.icon], () => { icon.style.visibility = 'hidden'; });
    card.addEventListener('click', () => openGame(index));
    grid.appendChild(card);
  });
}

function fillModal(index) {
  const game = gameList()[index];
  const pct = likePercent(game);
  $('#modalTitle').textContent = game.name;
  $('#modalGenre').textContent = game.genre || 'Roblox';
  $('#modalDesc').textContent = game.description;
  $('#modalPlay').href = game.link;
  setImage($('#modalIcon'), [game.icon]);

  const rows = [
    [t('modal.visits'), fmt(game.visits || 0)],
    [t('modal.favorites'), fmt(game.favorites || 0)],
    [t('modal.rating'), pct === null ? t('modal.noVotes') : `${pct} %`, pct],
    [t('modal.players'), game.maxPlayers ? fmt(game.maxPlayers) : '-'],
  ];
  $('#modalStats').innerHTML = rows
    .map(([label, value, bar]) => `<div><dt>${label}</dt><dd>${value}</dd>${
      typeof bar === 'number' ? `<span class="rating-bar"><span style="width:${bar}%"></span></span>` : ''
    }</div>`)
    .join('');

  $('#modalDates').textContent = game.created
    ? t('modal.dates', { created: fmtDate(game.created), updated: fmtDate(game.updated || game.created) })
    : '';

  const shot = $('#modalShot');
  const thumbs = $('#modalThumbs');
  const shots = game.thumbnails.length ? game.thumbnails : [game.icon].filter(Boolean);
  const show = (i) => {
    setImage(shot, [shots[i]]);
    $('.modal__media').style.setProperty('--shot', shots[i] ? `url("${shots[i]}")` : 'none');
    shot.alt = t('modal.shot', { n: i + 1, name: game.name });
    $$('button', thumbs).forEach((b, j) => b.setAttribute('aria-current', String(i === j)));
  };
  thumbs.innerHTML = '';
  thumbs.hidden = shots.length < 2;
  shots.forEach((src, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', t('modal.shot', { n: i + 1, name: game.name }));
    b.innerHTML = '<img alt="">';
    $('img', b).src = src;
    b.addEventListener('click', () => show(i));
    thumbs.appendChild(b);
  });
  show(0);
}

function openGame(index) {
  currentGame = index;
  fillModal(index);
  $('#gameModal').showModal();
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Modelos de Blender ---------- */
let modelsRendered = false;

function renderModels() {
  const grid = $('#modelsGrid');
  if (modelsRendered) {
    $$('.model', grid).forEach((b) => b.setAttribute('aria-label', t('models.open')));
    return;
  }
  modelsRendered = true;
  CONFIG.models.forEach((model) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'model';
    btn.hidden = true;
    btn.setAttribute('aria-label', t('models.open'));
    btn.innerHTML = `<img alt="${escapeHtml(model.caption || '')}" loading="lazy">${
      model.caption ? `<span class="model__caption">${escapeHtml(model.caption)}</span>` : ''
    }`;
    const img = $('img', btn);
    img.onload = () => { btn.hidden = false; $('#modelos').hidden = false; };
    img.onerror = () => btn.remove();
    img.src = model.src;
    btn.addEventListener('click', () => {
      const box = $('#lightbox');
      $('#lightboxImg').src = model.src;
      $('#lightboxImg').alt = model.caption || '';
      box.showModal();
    });
    grid.appendChild(btn);
  });
}

/* ---------- Ventanas ---------- */
function setupDialogs() {
  $$('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
    });
  });
  $('#gameModal').addEventListener('close', () => { currentGame = null; });
}

/* ---------- Navegación ---------- */
function setupNav() {
  const nav = $('#nav');
  const toggle = $('.nav__toggle');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  $$('#navLinks a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  $$('.lang button').forEach((b) => b.addEventListener('click', () => {
    lang = b.dataset.lang;
    store.set('lang', lang);
    applyLanguage();
  }));

  if ('IntersectionObserver' in window) {
    const links = $$('#navLinks a');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${entry.target.id}`)));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['sobre-mi', 'juegos', 'servicios', 'contacto'].forEach((id) => io.observe(document.getElementById(id)));
  }
}

/* ---------- Efectos de ratón ---------- */
function setupPointerEffects() {
  if (reduceMotion || !finePointer) return;

  const glow = $('.cursor-glow');
  let gx = 0;
  let gy = 0;
  let queued = false;
  window.addEventListener('pointermove', (e) => {
    gx = e.clientX;
    gy = e.clientY;
    glow.classList.add('is-on');
    if (!queued) {
      queued = true;
      requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
        queued = false;
      });
    }
  }, { passive: true });
  document.addEventListener('pointerleave', () => glow.classList.remove('is-on'));

  // La tarjeta del avatar se inclina siguiendo el ratón
  const hero = $('.hero');
  const card = $('#avatarCard');
  hero.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
    card.classList.add('is-tilting');
    card.style.setProperty('--ry', `${(dx * 12).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${(-dy * 10).toFixed(2)}deg`);
    card.style.setProperty('--gx', `${((e.clientX - r.left) / r.width) * 100}%`);
    card.style.setProperty('--gy', `${((e.clientY - r.top) / r.height) * 100}%`);
    hero.style.setProperty('--mx', (e.clientX / window.innerWidth).toFixed(3));
  });
  hero.addEventListener('pointerleave', () => {
    card.classList.remove('is-tilting');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });
}

/* ---------- Baseplate interactiva del hero ----------
   Un suelo de studs en perspectiva, como la baseplate de Roblox Studio.
   Los studs se levantan y se iluminan donde está el ratón;
   al hacer clic sale una onda. */
function setupBaseplate() {
  const canvas = $('#plate');
  const hero = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  const F = 800; // distancia focal de la "cámara"

  let W = 0;
  let H = 0;
  let horizon = 0;
  let camH = 10;
  let zNear = 10;
  let zFar = 60;
  let studs = [];
  let running = false;
  let inView = true;
  const t0 = performance.now();
  const pointer = { u: 0, z: 0, tu: 0, tz: 0, active: false, onFloor: false };
  const ripples = [];

  // Pantalla -> posición en el suelo
  function toFloor(sx, sy) {
    if (sy <= horizon + 4) return null;
    const z = (F * camH) / (sy - horizon);
    return { u: ((sx - W / 2) * z) / F, z };
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const small = W < 700;
    horizon = Math.min(H * 0.26, 250);
    const nearSpacing = small ? 46 : 66; // separación de studs abajo del todo (px)
    const farSpacing = small ? 12 : 13; // separación de los más lejanos (px)
    camH = (H - horizon) / nearSpacing;
    zNear = F / nearSpacing;
    zFar = F / farSpacing;

    studs = [];
    for (let z = Math.ceil(zFar); z >= Math.floor(zNear); z--) {
      const half = Math.ceil((W / 2) * z / F) + 1;
      for (let u = -half; u <= half; u++) studs.push({ u, z, lift: 0 });
    }
    if (!running) draw(performance.now());
  }

  function update(now) {
    const time = (now - t0) / 1000;
    pointer.u += (pointer.tu - pointer.u) * 0.18;
    pointer.z += (pointer.tz - pointer.z) * 0.18;

    // Sin ratón: un "cursor fantasma" se pasea despacio por la baseplate
    let pu = pointer.u;
    let pz = pointer.z;
    let strength = pointer.active && pointer.onFloor ? 1 : 0;
    if (!pointer.active) {
      pz = zNear + 5 + 9 * (0.5 + 0.5 * Math.sin(time * 0.43 + 1.1));
      pu = Math.sin(time * 0.29) * ((W / 2) * pz / F) * 0.55 + ((W * 0.12) * pz) / F;
      strength = 0.65;
    }

    for (let i = ripples.length - 1; i >= 0; i--) if (time - ripples[i].t > 2.2) ripples.splice(i, 1);

    const radius = 4.2;
    for (const s of studs) {
      let target = 0;
      if (strength > 0) {
        const du = s.u - pu;
        const dz = s.z - pz;
        const d = Math.sqrt(du * du + dz * dz);
        if (d < radius) {
          const k = 1 - d / radius;
          target = k * k * (3 - 2 * k) * strength;
        }
      }
      target += 0.05 * (0.5 + 0.5 * Math.sin(s.u * 0.45 + s.z * 0.3 - time * 1.5));
      for (const rp of ripples) {
        const age = time - rp.t;
        const du = s.u - rp.u;
        const dz = s.z - rp.z;
        const rd = Math.sqrt(du * du + dz * dz);
        const k = 1 - Math.abs(rd - age * 13) / 1.6;
        if (k > 0) target += k * (1 - age / 2.2);
      }
      s.lift += (Math.min(target, 1.2) - s.lift) * 0.16;
    }
    return { pu, pz, strength };
  }

  function draw(now) {
    const { pu, pz, strength } = update(now);
    ctx.clearRect(0, 0, W, H);

    // Línea de horizonte con brillo
    const hz = ctx.createLinearGradient(0, horizon - 60, 0, horizon + 120);
    hz.addColorStop(0, 'rgba(140,108,242,0)');
    hz.addColorStop(0.35, 'rgba(140,108,242,0.18)');
    hz.addColorStop(1, 'rgba(140,108,242,0)');
    ctx.fillStyle = hz;
    ctx.fillRect(0, horizon - 60, W, 180);

    // Luz en el suelo bajo el cursor
    if (strength > 0) {
      const gx = W / 2 + (F * pu) / pz;
      const gy = horizon + (F * camH) / pz;
      const gr = (F * 6) / pz;
      const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
      glow.addColorStop(0, `rgba(140,108,242,${0.28 * strength})`);
      glow.addColorStop(1, 'rgba(140,108,242,0)');
      ctx.save();
      ctx.translate(gx, gy);
      ctx.scale(1, Math.min(1, camH / pz + 0.15));
      ctx.translate(-gx, -gy);
      ctx.fillStyle = glow;
      ctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
      ctx.restore();
    }

    const span = zFar - zNear;
    for (const s of studs) {
      const scale = F / s.z;
      const x = W / 2 + s.u * scale;
      if (x < -scale || x > W + scale) continue;
      const y = horizon + camH * scale;
      const rx = 0.3 * scale;
      const ry = rx * Math.min(0.75, camH / s.z + 0.08);
      const h = (0.16 + s.lift * 0.62) * scale;
      const top = y - h;
      const l = Math.min(1, s.lift);
      const fog = 1 - 0.75 * Math.min(1, Math.max(0, (s.z - zNear) / span));

      // Lila a la izquierda, azul a la derecha
      const k = Math.min(1, Math.max(0, x / W));
      const cr = 191 + (95 - 191) * k;
      const cg = 168 + (141 - 168) * k;
      const mix = (a, b) => (a + (b - a) * l) * fog + 10 * (1 - fog);

      ctx.fillStyle = `rgb(${mix(17, cr * 0.42) | 0},${mix(13, cg * 0.38) | 0},${mix(46, 190) | 0})`;
      ctx.beginPath();
      ctx.moveTo(x - rx, top);
      ctx.lineTo(x - rx, y);
      ctx.ellipse(x, y, rx, ry, 0, Math.PI, 0, true);
      ctx.lineTo(x + rx, top);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = `rgb(${mix(30, cr) | 0},${mix(24, cg) | 0},${mix(74, 255) | 0})`;
      ctx.beginPath();
      ctx.ellipse(x, top, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      if (l > 0.2) {
        ctx.fillStyle = `rgba(255,255,255,${(0.45 * (l - 0.2) * fog).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(x - rx * 0.3, top - ry * 0.15, rx * 0.38, ry * 0.36, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function loop(now) {
    if (!running) return;
    draw(now);
    requestAnimationFrame(loop);
  }

  function setRunning(on) {
    if (reduceMotion) return;
    if (on && !running) {
      running = true;
      requestAnimationFrame(loop);
    } else if (!on) {
      running = false;
    }
  }

  const local = (e) => {
    const r = hero.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const p = local(e);
    const f = toFloor(p.x, p.y);
    pointer.onFloor = Boolean(f);
    if (!f) return;
    if (!pointer.active) { pointer.u = f.u; pointer.z = f.z; }
    pointer.tu = f.u;
    pointer.tz = f.z;
    pointer.active = true;
  });
  hero.addEventListener('pointerleave', () => { pointer.active = false; });
  hero.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button, .avatar-card')) return;
    const p = local(e);
    const f = toFloor(p.x, p.y);
    if (f) ripples.push({ u: f.u, z: f.z, t: (performance.now() - t0) / 1000 });
  });

  // Recalcula cuando cambia el tamaño del hero (ventana, fuentes o imágenes cargadas)
  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 100);
  };
  if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(hero);
  else window.addEventListener('resize', onResize);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      setRunning(inView && !document.hidden);
    }).observe(hero);
  }
  document.addEventListener('visibilitychange', () => setRunning(inView && !document.hidden));

  resize();
  if (!reduceMotion) {
    // Onda de bienvenida al cargar, desde los pies del avatar
    setTimeout(() => {
      const card = $('#avatarCard').getBoundingClientRect();
      const r = hero.getBoundingClientRect();
      const f = toFloor(card.left - r.left + card.width / 2, Math.min(card.bottom - r.top, H - 40)) ||
        { u: 0, z: zNear + 4 };
      ripples.push({ u: f.u, z: f.z, t: (performance.now() - t0) / 1000 });
    }, 450);
    setRunning(true);
  }
}

/* ---------- Inicio ---------- */
$('#year').textContent = new Date().getFullYear();
applyLinks();
applyImages();
setupDialogs();
setupNav();
applyLanguage();
watchStats();
setupPointerEffects();
setupBaseplate();
loadStats();
