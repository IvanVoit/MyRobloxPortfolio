/* =========================================================
   IvanVoit Studio | Portfolio
   ---------------------------------------------------------
   1. CONFIG  -> lo que normalmente querrás cambiar
   2. TEXTOS  -> inglés y español
   3. Código de la web
   ========================================================= */

/* ===================== 1. CONFIG ===================== */
const CONFIG = {
  robloxUserId: 3092750017,
  groupId: 390316852,

  // Idioma con el que se abre la web: 'en' (inglés) o 'es' (español)
  defaultLanguage: 'en',

  // Día en que empezaste a crear juegos. Los meses de experiencia se cuentan solos.
  startDate: '2026-06-01',

  // Texto que se mueve en el fondo de la página
  backgroundText: 'IvanVoit Studio',

  links: {
    discord: 'https://discord.com/users/596993484490014741', // tu perfil (mensajes)
    discordServer: 'https://discord.gg/qrX8XD2XBx', // servidor de IvanVoit Studio
    tiktok: 'https://www.tiktok.com/@ivanvoit.studio',
    youtube: 'https://www.youtube.com/@IvanVoitStudio',
    roblox: 'https://www.roblox.com/users/3092750017/profile',
    community: 'https://www.roblox.com/communities/390316852/IvanVoit-Studio#!/about',
  },

  // Imágenes propias (opcionales). Se usan si no se puede cargar la imagen de Roblox.
  images: {
    logo: 'Images/logo.png',
    avatar: 'Images/avatar.png',
  },

  // Juegos que aparecen en "My games", en este orden.
  // El nombre, las visitas, likes, capturas e iconos se leen solos de Roblox
  // (si cambias el nombre del juego en Roblox, aquí cambia solo).
  // 'name' solo se usa si no se pueden leer los datos de Roblox.
  // Para usar tus propias capturas: thumbnails: ['Images/geodes-1.png', 'Images/geodes-2.png']
  // 'extra' son datos que Roblox no publica (los sacas del Creator Hub y los cambias a mano).
  // 'video': un vídeo del juego. Puede ser un archivo de la carpeta Videos
  //   (p. ej. 'Videos/shoot-geodes.mp4') o un enlace de YouTube. Sale primero en la ventana del juego.
  games: [
    {
      universeId: 10778595938,
      placeId: 122346808725339,
      name: 'Shoot Geodes For Animals',
      link: 'https://www.roblox.com/games/122346808725339/Shoot-Geodes-For-Animals',
      thumbnails: [],
      video: 'https://www.youtube.com/watch?v=tqze0q1lHq8',
      // Cambia capturas concretas de Roblox por imágenes tuyas: { posición: 'archivo' } (0 = la primera)
      replaceThumbnails: { 2: 'Images/shoot-geodes-lion.jpg' },
      badge: { en: 'My flagship game', es: 'Mi juego estrella' },
      description: {
        en: 'Shoot arrows at geodes, crack them open and collect animals that earn cash for you. Spend it on stronger arrows, train your aim and unlock new biomes. It is the game I have put the most work into and the one players like most: on average, people play it for over an hour.',
        es: 'Dispara flechas a las geodas, rómpelas y consigue animales que generan dinero por ti. Con ese dinero compras flechas más potentes, entrenas tu puntería y desbloqueas nuevos biomas. Es el juego en el que más he trabajado y el que más gusta: de media, la gente juega más de una hora.',
      },
      extra: [
        {
          label: { en: 'Average playtime', es: 'Tiempo medio de juego' },
          value: '77 min',
          note: { en: '7-day average, Creator Hub, Dec 2026', es: 'Media de 7 días, Creator Hub, dic. 2026' },
          onCard: true,
        },
      ],
    },
    {
      universeId: 10777723974,
      placeId: 96725868034088,
      name: 'Vice Studio Tycoon',
      link: 'https://www.roblox.com/games/96725868034088',
      thumbnails: [],
      video: '',
      badge: null,
      description: {
        en: 'A synthwave tycoon: build your own neon studio, buy upgrades, drive cars, grab random cash drops and rebirth to multiply your earnings. It has auto-save, and more is on the way, like a penthouse and a helipad.',
        es: 'Un tycoon con estética synthwave: construye tu propio estudio de neón, compra mejoras, conduce coches, pilla los eventos de dinero aleatorios y haz rebirth para multiplicar lo que ganas. Tiene guardado automático y viene más contenido, como un ático y un helipuerto.',
      },
      extra: [],
    },
  ],

  // Modelos de Blender: sube las imágenes a la carpeta Images con estos nombres.
  // La sección solo aparece si al menos una imagen existe.
  models: [
    { src: 'Images/modelo-1.png', caption: '' },
    { src: 'Images/modelo-2.png', caption: '' },
    { src: 'Images/modelo-3.png', caption: '' },
  ],

  // Vídeos de la sección "Videos". La sección solo aparece si hay alguno.
  // src: archivo de la carpeta Videos (.mp4, menos de 25 MB) o enlace de YouTube.
  // Ejemplos:
  //   { src: 'Videos/trailer.mp4', title: { en: 'Trailer', es: 'Tráiler' } },
  //   { src: 'https://www.youtube.com/watch?v=XXXXXXXXXXX', title: { en: 'Devlog 1', es: 'Devlog 1' } },
  videos: [],
};

/* Copia de los datos de Roblox del 11/12/2026. Se usa solo si no se puede
   leer data/stats.json (por ejemplo, al abrir index.html con doble clic). */
const FALLBACK_STATS = {
  updatedAt: '2026-12-11T00:05:00.000Z',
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
  totals: { games: 2, visits: 522 },
  games: [
    {
      universeId: 10778595938, name: '[🎄] Shoot Geodes For Animals', genre: 'Incremental Simulator', visits: 495,
      favorites: 4, maxPlayers: 5, upVotes: 5, downVotes: 2,
      created: '2026-11-23T02:14:51.129Z', updated: '2026-12-10T14:11:44.175Z',
      icon: 'https://tr.rbxcdn.com/180DAY-d1181d21c00c540b34a6a089296c0a83/512/512/Image/Png/noFilter',
      thumbnails: [
        'https://tr.rbxcdn.com/180DAY-5599042d836d1f90c136af7a0a85e63f/768/432/Image/Png/noFilter',
        'https://tr.rbxcdn.com/180DAY-5e7de018177361231ad098061bec9bf6/768/432/Image/Png/noFilter',
        'https://tr.rbxcdn.com/180DAY-25bbf178329fa32cd351da3c8b8bca1f/768/432/Image/Png/noFilter',
      ],
    },
    {
      universeId: 10777723974, name: 'Vice Studio Tycoon', genre: 'Tycoon', visits: 27,
      favorites: 1, maxPlayers: 6, upVotes: 2, downVotes: 0,
      created: '2026-11-19T00:28:55.993Z', updated: '2026-12-08T21:58:55.171Z',
      icon: 'https://tr.rbxcdn.com/180DAY-3105a2cb53f99d4c278b377ea0bb1410/512/512/Image/Png/noFilter',
      thumbnails: ['https://tr.rbxcdn.com/180DAY-8c53e5ca69471a659cada21c77c2c631/768/432/Image/Png/noFilter'],
    },
  ],
};

/* ===================== 2. TEXTOS ===================== */
const I18N = {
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
    'hero.hello': "Hi, I'm Ivan",
    'hero.lead': 'I make Roblox games with solid mechanics, animations and models, built so people have fun and keep coming back. Founder of IvanVoit Studio.',
    'hero.ctaGames': 'See my games',
    'hero.ctaServices': 'Commission a map',
    'hero.hint': 'Move your mouse over the baseplate and click it',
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
    'about.p1': "I'm Ivan. I'd wanted to make Roblox games for a long time; I tried once and it didn't quite click. With Claude I found a way to turn my ideas into real games, so I founded IvanVoit Studio and got to work.",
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
    'videos.title': 'Videos',
    'videos.sub': 'Gameplay, trailers and behind the scenes of my games.',
    'games.video': 'Video',
    'modal.video': 'Play video',
    'models.title': 'Blender models',
    'models.sub': "I'm learning to model. Here are some of the models I've made for my games.",
    'models.open': 'Enlarge image',
    'community.title': 'Join IvanVoit Studio',
    'community.p': 'IvanVoit Studio is my Roblox community. I make games in different genres, from simulators and tycoons to collection games, always built to be fun first.',
    'community.perk1': 'Be the first to know about new games and updates',
    'community.perk2': 'Get free codes and in-game rewards',
    'community.perk3': 'Talk with me and other players on the Discord server',
    'community.join': 'Join on Roblox',
    'community.discord': 'Join the Discord',
    'community.type': 'Roblox community',
    'community.members': 'members',
    'community.games': 'games',
    'community.visits': 'visits',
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
    'contact.discord': 'Send me a message',
    'contact.serverName': 'IvanVoit Studio server',
    'contact.server': 'Join the Discord server',
    'contact.community': 'Roblox community',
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
    'hero.hello': 'Hola, soy Ivan',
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
    'about.p1': 'Soy Ivan. Llevaba tiempo queriendo crear juegos en Roblox; lo intenté una vez y no terminó de convencerme. Con Claude encontré la forma de convertir mis ideas en juegos de verdad, así que fundé IvanVoit Studio y me puse a ello.',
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
    'videos.title': 'Vídeos',
    'videos.sub': 'Gameplay, tráilers y cómo hago mis juegos.',
    'games.video': 'Vídeo',
    'modal.video': 'Ver vídeo',
    'models.title': 'Modelos en Blender',
    'models.sub': 'Estoy aprendiendo a modelar. Estos son algunos de los modelos que he hecho para mis juegos.',
    'models.open': 'Ampliar imagen',
    'community.title': 'Únete a IvanVoit Studio',
    'community.p': 'IvanVoit Studio es mi comunidad en Roblox. Hago juegos de distintos géneros, desde simuladores y tycoons hasta juegos de colección, siempre pensados para que primero sean divertidos.',
    'community.perk1': 'Entérate antes que nadie de los juegos nuevos y las actualizaciones',
    'community.perk2': 'Consigue códigos gratis y recompensas dentro del juego',
    'community.perk3': 'Habla conmigo y con otros jugadores en el servidor de Discord',
    'community.join': 'Unirme en Roblox',
    'community.discord': 'Entrar al Discord',
    'community.type': 'Comunidad de Roblox',
    'community.members': 'miembros',
    'community.games': 'juegos',
    'community.visits': 'visitas',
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
    'contact.discord': 'Envíame un mensaje',
    'contact.serverName': 'Servidor de IvanVoit Studio',
    'contact.server': 'Únete al servidor de Discord',
    'contact.community': 'Comunidad de Roblox',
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
};

/* ===================== 3. CÓDIGO ===================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

let lang = I18N[CONFIG.defaultLanguage] ? CONFIG.defaultLanguage : 'en';
let stats = FALLBACK_STATS;
let statsAreLive = false;
let countedUp = false;

const locale = () => (lang === 'es' ? 'es-ES' : 'en-US');
const t = (key, vars = {}) =>
  (I18N[lang][key] ?? I18N.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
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

const cleanName = (name = '') => name.replace(/^\s*\[[^\]]*\]\s*/, '').trim();

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function gameList() {
  return CONFIG.games.map((cfg) => {
    const live = (stats.games || []).find((g) => g.universeId === cfg.universeId) || {};
    const shots = [...(cfg.thumbnails && cfg.thumbnails.length ? cfg.thumbnails : live.thumbnails || [])];
    Object.entries(cfg.replaceThumbnails || {}).forEach(([i, src]) => { shots[Math.min(Number(i), shots.length)] = src; });
    return {
      ...live,
      ...cfg,
      name: cleanName(live.name) || cfg.name,
      thumbnails: shots,
      icon: cfg.icon || live.icon,
      link: cfg.link || `https://www.roblox.com/games/${cfg.placeId || live.placeId}`,
      description: cfg.description?.[lang] || live.description || '',
      extra: cfg.extra || [],
      video: cfg.video || '',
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
  renderVideos();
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

  const plain = {
    displayName: stats.user?.displayName,
    followers: stats.user?.followers,
    friends: stats.user?.friends,
    members: stats.group?.members,
    games: stats.totals?.games,
    visits: stats.totals?.visits,
  };
  $$('[data-stat]').forEach((el) => {
    const value = plain[el.dataset.stat];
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
    const cardExtra = game.extra.find((x) => x.onCard);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'game';
    card.dataset.tilt = '6';
    card.setAttribute('aria-haspopup', 'dialog');
    card.innerHTML = `
      <span class="game__media">
        <img alt="" loading="lazy">
        ${game.video && !youtubeId(game.video) ? `<video class="game__preview" src="${escapeHtml(game.video)}" muted loop playsinline preload="none"></video>` : ''}
        ${game.badge ? `<span class="game__badge">${escapeHtml(game.badge[lang] || '')}</span>` : ''}
        ${game.video ? `<span class="game__video"><svg aria-hidden="true"><use href="#i-play"/></svg>${t('games.video')}</span>` : ''}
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
          ${cardExtra ? `<span title="${escapeHtml(cardExtra.note?.[lang] || '')}"><svg aria-hidden="true"><use href="#i-clock"/></svg>${escapeHtml(cardExtra.value)}</span>` : ''}
          <span class="game__more">${t('games.details')}</span>
        </span>
      </span>`;
    setImage($('.game__media img', card), [game.thumbnails[0], game.icon]);
    const icon = $('.game__icon', card);
    setImage(icon, [game.icon], () => { icon.style.visibility = 'hidden'; });
    card.addEventListener('click', () => openGame(index));
    const preview = $('.game__preview', card);
    if (preview && finePointer && !reduceMotion) {
      card.addEventListener('pointerenter', () => preview.play().catch(() => {}));
      card.addEventListener('pointerleave', () => preview.pause());
    }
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
    { label: t('modal.visits'), value: fmt(game.visits || 0) },
    { label: t('modal.favorites'), value: fmt(game.favorites || 0) },
    { label: t('modal.rating'), value: pct === null ? t('modal.noVotes') : `${pct} %`, bar: pct },
    { label: t('modal.players'), value: game.maxPlayers ? fmt(game.maxPlayers) : '-' },
    ...game.extra.map((x) => ({ label: x.label[lang], value: x.value, note: x.note?.[lang], wide: true })),
  ];
  $('#modalStats').innerHTML = rows
    .map((r) => `<div${r.wide ? ' class="is-wide"' : ''}><dt>${escapeHtml(r.label)}</dt><dd>${escapeHtml(r.value)}${
      r.note ? ` <small>${escapeHtml(r.note)}</small>` : ''
    }</dd>${typeof r.bar === 'number' ? `<span class="rating-bar"><span style="width:${r.bar}%"></span></span>` : ''}</div>`)
    .join('');

  $('#modalDates').textContent = game.created
    ? t('modal.dates', { created: fmtDate(game.created), updated: fmtDate(game.updated || game.created) })
    : '';

  const shot = $('#modalShot');
  const player = $('#modalPlayer');
  const thumbs = $('#modalThumbs');
  const shots = game.thumbnails.length ? game.thumbnails : [game.icon].filter(Boolean);
  const media = [...(game.video ? [{ video: game.video }] : []), ...shots.map((src) => ({ src }))];
  const show = (i) => {
    const item = media[i];
    player.innerHTML = '';
    if (item.video) {
      player.appendChild(makePlayer(item.video, { autoplay: false, poster: shots[0] }));
      player.hidden = false;
      shot.hidden = true;
    } else {
      player.hidden = true;
      shot.hidden = false;
      setImage(shot, [item.src]);
      shot.alt = t('modal.shot', { n: i + 1, name: game.name });
    }
    const bg = item.src || videoPoster(item.video) || shots[0];
    $('.modal__media').style.setProperty('--shot', bg ? `url("${bg}")` : 'none');
    $$('button', thumbs).forEach((b, j) => b.setAttribute('aria-current', String(i === j)));
  };
  thumbs.innerHTML = '';
  thumbs.hidden = media.length < 2;
  media.forEach((item, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', item.video ? t('modal.video') : t('modal.shot', { n: i + 1, name: game.name }));
    b.innerHTML = `<img alt="">${item.video ? '<svg class="thumb-play" aria-hidden="true"><use href="#i-play"/></svg>' : ''}`;
    const src = item.src || videoPoster(item.video) || shots[0];
    if (src) $('img', b).src = src;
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

/* ---------- Vídeos ---------- */
function youtubeId(url = '') {
  const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m ? m[1] : null;
}

function videoPoster(src) {
  const id = youtubeId(src);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

function makePlayer(src, { autoplay = true, poster } = {}) {
  const id = youtubeId(src);
  if (id) {
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0${autoplay ? '&autoplay=1' : ''}`;
    frame.title = 'YouTube';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    return frame;
  }
  const video = document.createElement('video');
  video.src = src;
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  if (poster) video.poster = poster;
  if (autoplay) video.autoplay = true;
  return video;
}

function openLightbox(node) {
  const content = $('#lightboxContent');
  content.innerHTML = '';
  content.appendChild(node);
  $('#lightbox').showModal();
}

function renderVideos() {
  const list = (CONFIG.videos || []).filter((v) => v && v.src);
  $('#videos').hidden = list.length === 0;
  const grid = $('#videosGrid');
  grid.innerHTML = '';
  list.forEach((item) => {
    const title = item.title?.[lang] || item.title?.en || '';
    const poster = item.poster || videoPoster(item.src);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'video-card';
    btn.dataset.tilt = '6';
    btn.setAttribute('aria-label', title || t('modal.video'));
    btn.innerHTML = `
      <span class="video-card__media">
        ${poster
          ? `<img src="${escapeHtml(poster)}" alt="" loading="lazy">`
          : `<video src="${escapeHtml(item.src)}#t=0.5" muted loop playsinline preload="metadata"></video>`}
        <span class="video-card__play"><svg aria-hidden="true"><use href="#i-play"/></svg></span>
      </span>
      ${title ? `<span class="video-card__title">${escapeHtml(title)}</span>` : ''}`;
    const preview = $('video', btn);
    if (preview && finePointer && !reduceMotion) {
      btn.addEventListener('pointerenter', () => preview.play().catch(() => {}));
      btn.addEventListener('pointerleave', () => preview.pause());
    }
    btn.addEventListener('click', () => openLightbox(makePlayer(item.src, { autoplay: true })));
    grid.appendChild(btn);
  });
}

/* ---------- Fondo de la página: texto que se mueve solo ----------
   No reacciona al ratón; solo se desliza despacio. */
function setupDrift() {
  const layer = $('.drift');
  if (!layer) return;
  const word = escapeHtml(CONFIG.backgroundText || 'IvanVoit Studio');
  const stud = '<svg class="drift__stud" viewBox="0 0 64 64"><ellipse cx="32" cy="40" rx="20" ry="9"/><rect x="12" y="24" width="40" height="16"/><ellipse class="drift__top" cx="32" cy="24" rx="20" ry="9"/></svg>';
  const half = `<span class="drift__item">${word}</span>${stud}`.repeat(3);
  let rows = '';
  for (let i = 0; i < 9; i++) rows += `<div class="drift__row"><div class="drift__track">${half}${half}</div></div>`;
  layer.innerHTML = `<div class="drift__inner">${rows}</div>`;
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
    btn.dataset.tilt = '8';
    btn.hidden = true;
    btn.setAttribute('aria-label', t('models.open'));
    btn.innerHTML = `<img alt="${escapeHtml(model.caption || '')}" loading="lazy">${
      model.caption ? `<span class="model__caption">${escapeHtml(model.caption)}</span>` : ''
    }`;
    const img = $('img', btn);
    img.onload = () => { btn.hidden = false; $('#models').hidden = false; };
    img.onerror = () => btn.remove();
    img.src = model.src;
    btn.addEventListener('click', () => {
      const big = document.createElement('img');
      big.src = model.src;
      big.alt = model.caption || '';
      openLightbox(big);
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
  $('#gameModal').addEventListener('close', () => {
    currentGame = null;
    $('#modalPlayer').innerHTML = ''; // para el vídeo al cerrar
  });
  $('#lightbox').addEventListener('close', () => { $('#lightboxContent').innerHTML = ''; });
}

/* ---------- Navegación ---------- */
function setupNav() {
  const nav = $('#nav');
  const toggle = $('.nav__toggle');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  $$('#navLinks a, .nav__community').forEach((a) => a.addEventListener('click', closeMenu));

  $$('.lang button').forEach((b) => b.addEventListener('click', () => {
    lang = b.dataset.lang;
    applyLanguage();
    setupTitle();
  }));

  if ('IntersectionObserver' in window) {
    const links = $$('#navLinks a, .nav__community');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${entry.target.id}`)));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'about', 'games', 'community', 'services', 'contact'].forEach((id) => io.observe(document.getElementById(id)));
  }
}

/* ---------- Título: cada letra se levanta cerca del ratón ---------- */
let titleLetters = [];

function setupTitle() {
  const h1 = $('#heroTitle');
  const text = h1.dataset.text || h1.textContent.trim();
  h1.dataset.text = text;
  h1.setAttribute('aria-label', text);
  const stops = [[255, 255, 255], [236, 229, 255], [191, 168, 255], [95, 141, 255]];
  const colorAt = (p) => {
    const x = p * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(x));
    const f = x - i;
    return stops[i].map((c, k) => Math.round(c + (stops[i + 1][k] - c) * f));
  };
  h1.innerHTML = [...text]
    .map((ch, i, all) => `<span class="letter" aria-hidden="true" style="color:rgb(${colorAt(i / Math.max(1, all.length - 1)).join(',')})">${escapeHtml(ch)}</span>`)
    .join('');
  titleLetters = $$('.letter', h1).map((el) => ({ el, x: 0, y: 0, lift: 0 }));
  measureTitle();
}

function measureTitle() {
  titleLetters.forEach((l) => {
    const prev = l.el.style.transform;
    l.el.style.transform = 'none';
    const r = l.el.getBoundingClientRect();
    l.x = r.left + r.width / 2 + window.scrollX;
    l.y = r.top + r.height / 2 + window.scrollY;
    l.el.style.transform = prev;
  });
}

/* ---------- Efectos de ratón ---------- */
function setupPointerEffects() {
  if (reduceMotion || !finePointer) return;

  const hero = $('.hero');
  const card = $('#avatarCard');
  let mx = -9999;
  let my = -9999;
  let queued = false;

  const frame = () => {
    queued = false;

    // Letras del título
    const px = mx + window.scrollX;
    const py = my + window.scrollY;
    titleLetters.forEach((l) => {
      const dx = px - l.x;
      const dy = (py - l.y) * 1.3;
      const d = Math.sqrt(dx * dx + dy * dy);
      const k = Math.max(0, 1 - d / 240);
      const e = k * k * (3 - 2 * k);
      l.el.style.transform = e > 0.001 ? `translateY(${(-e * 20).toFixed(1)}px) scale(${(1 + e * 0.08).toFixed(3)})` : '';
    });
  };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX;
    my = e.clientY;
    if (!queued) { queued = true; requestAnimationFrame(frame); }
  }, { passive: true });
  window.addEventListener('resize', measureTitle);
  document.fonts?.ready.then(measureTitle);
  setTimeout(measureTitle, 1300); // después de la animación de entrada

  // La tarjeta del avatar se inclina siguiendo el ratón
  hero.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
    card.classList.add('is-tilting');
    card.style.setProperty('--ry', `${(dx * 12).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${(-dy * 10).toFixed(2)}deg`);
    card.style.setProperty('--gx', `${((e.clientX - r.left) / r.width) * 100}%`);
    card.style.setProperty('--gy', `${((e.clientY - r.top) / r.height) * 100}%`);
  });
  hero.addEventListener('pointerleave', () => {
    card.classList.remove('is-tilting');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });

  // Tarjetas que se inclinan (data-tilt) con una luz que sigue al ratón
  let tilted = null;
  const resetTilt = (el) => {
    el.classList.remove('is-tilting');
    el.style.transform = '';
  };
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest('[data-tilt]');
    if (tilted && tilted !== el) resetTilt(tilted);
    tilted = el;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const max = Number(el.dataset.tilt) || 6;
    el.classList.add('is-tilting');
    el.style.setProperty('--sx', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--sy', `${(y * 100).toFixed(1)}%`);
    el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * max).toFixed(2)}deg) rotateY(${((x - 0.5) * max).toFixed(2)}deg) translateY(-4px)`;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { if (tilted) resetTilt(tilted); tilted = null; });

  // Botones "magnéticos": se mueven un poco hacia el ratón
  const MAGNETS = '.btn, .socials a, .nav__links a, .lang button, .service__link, .brand, .nav__toggle, .modal__close';
  let magnet = null;
  const release = (el) => { el.style.translate = ''; };
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest(MAGNETS);
    if (magnet && magnet !== el) release(magnet);
    magnet = el;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const pull = el.classList.contains('btn--block') ? 0.08 : 0.25;
    el.style.translate = `${(dx * pull).toFixed(1)}px ${(dy * pull * 1.2).toFixed(1)}px`;
  }, { passive: true });
}

/* ---------- Baseplate interactiva (solo en la parte de arriba) ----------
   Un suelo de studs en perspectiva, como la baseplate de Roblox Studio.
   Los studs se levantan y se iluminan donde está el ratón y al hacer clic
   sale una onda. Sin ratón encima, solo se mueve una ola suave. */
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
  let zTop = 60;
  let rows = [];
  let running = false;
  let inView = true;
  const t0 = performance.now();
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false };
  const ripples = [];
  const now = () => (performance.now() - t0) / 1000;

  // Pantalla -> posición en el suelo
  function toFloor(sx, sy) {
    if (sy <= horizon + 2) return null;
    const z = (F * camH) / (sy - horizon);
    return { u: ((sx - W / 2) * z) / F, z };
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const small = W < 700;
    const near = small ? 50 : 66; // separación de studs abajo (px)
    const far = small ? 15 : 14; // separación de studs arriba (px)
    camH = H / (near - far);
    horizon = -camH * far; // horizonte por encima: el suelo cubre todo el hero
    zNear = F / near;
    zTop = F / far;

    rows = [];
    for (let z = Math.ceil(zTop + 1); z >= Math.floor(zNear * 0.9); z--) {
      const scale = F / z;
      const half = Math.ceil(W / 2 / scale) + 1;
      rows.push({ z, scale, half, lifts: new Float32Array(half * 2 + 1) });
    }
    if (!running) draw();
  }

  function draw() {
    const time = now();
    let pu = 0;
    let pz = -999;
    let radius = 0;
    let sx = 0;
    let sy = 0;
    if (pointer.active) {
      pointer.x += (pointer.tx - pointer.x) * 0.2;
      pointer.y += (pointer.ty - pointer.y) * 0.2;
      sx = pointer.x;
      sy = pointer.y;
      const f = toFloor(sx, sy);
      if (f) {
        pu = f.u;
        pz = f.z;
        radius = ((W < 700 ? 140 : 210) * f.z) / F;
      }
    }
    for (let i = ripples.length - 1; i >= 0; i--) if (time - ripples[i].t > 2.4) ripples.splice(i, 1);

    ctx.clearRect(0, 0, W, H);

    // Luz en el suelo bajo el cursor
    if (radius > 0) {
      const gr = 315;
      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, gr);
      glow.addColorStop(0, 'rgba(140,108,242,0.26)');
      glow.addColorStop(1, 'rgba(140,108,242,0)');
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(1, Math.min(1, camH / pz + 0.2));
      ctx.translate(-sx, -sy);
      ctx.fillStyle = glow;
      ctx.fillRect(sx - gr, sy - gr, gr * 2, gr * 2);
      ctx.restore();
    }

    const span = zTop - zNear;
    const lit = [];
    for (const row of rows) {
      const { z, scale, half, lifts } = row;
      const y = horizon + camH * scale;
      const rx = 0.3 * scale;
      const ry = rx * Math.min(0.75, camH / z + 0.08);
      const fog = Math.min(1, Math.max(0, (z - zNear) / span));
      const withSides = scale > 22; // los studs lejanos son tan pequeños que basta con la parte de arriba
      const sides = new Path2D();
      const tops = new Path2D();

      for (let u = -half; u <= half; u++) {
        let target = 0.09 * (0.5 + 0.5 * Math.sin(u * 0.45 + z * 0.32 - time * 1.4));
        if (radius > 0) {
          const du = u - pu;
          const dz = z - pz;
          if (Math.abs(du) < radius && Math.abs(dz) < radius) {
            const d = Math.sqrt(du * du + dz * dz);
            if (d < radius) {
              const k = 1 - d / radius;
              target += k * k * (3 - 2 * k);
            }
          }
        }
        for (const rp of ripples) {
          const age = time - rp.t;
          const du = u - rp.u;
          const dz = z - rp.z;
          const rd = Math.sqrt(du * du + dz * dz);
          const unit = rp.z / F; // 1 px en pantalla, en unidades del suelo
          const k = 1 - Math.abs(rd - age * 520 * unit) / (80 * unit);
          if (k > 0) target += k * (1 - age / 2.4);
        }
        const i = u + half;
        const lift = (lifts[i] += (Math.min(target, 1.2) - lifts[i]) * 0.16);

        const x = W / 2 + u * scale;
        const h = (0.14 + lift * 0.6) * scale;
        if (lift > 0.16) {
          lit.push(x, y, rx, ry, h, lift, fog);
          continue;
        }
        const top = y - h;
        if (withSides) {
          sides.moveTo(x - rx, top);
          sides.lineTo(x - rx, y);
          sides.ellipse(x, y, rx, ry, 0, Math.PI, 0, true);
          sides.lineTo(x + rx, top);
          sides.closePath();
        }
        tops.moveTo(x + rx, top);
        tops.ellipse(x, top, rx, ry, 0, 0, Math.PI * 2);
      }

      // Studs en reposo de esta fila (de una vez)
      const dim = 1 - 0.7 * fog;
      if (withSides) {
        ctx.fillStyle = `rgb(${(10 + 8 * dim) | 0},${(8 + 6 * dim) | 0},${(33 + 15 * dim) | 0})`;
        ctx.fill(sides);
      }
      ctx.fillStyle = `rgb(${(10 + 22 * dim) | 0},${(8 + 18 * dim) | 0},${(33 + 45 * dim) | 0})`;
      ctx.fill(tops);

      // Studs iluminados de esta fila
      for (let j = 0; j < lit.length; j += 7) {
        const x = lit[j];
        const yy = lit[j + 1];
        const srx = lit[j + 2];
        const sry = lit[j + 3];
        const h = lit[j + 4];
        const l = Math.min(1, lit[j + 5]);
        const f = 1 - 0.35 * lit[j + 6];
        const k = Math.min(1, Math.max(0, x / W));
        const cr = 191 + (95 - 191) * k;
        const cg = 168 + (141 - 168) * k;
        const mix = (a, b) => (a + (b - a) * l) * f + 10 * (1 - f);
        const top = yy - h;

        ctx.fillStyle = `rgb(${mix(18, cr * 0.42) | 0},${mix(14, cg * 0.38) | 0},${mix(48, 190) | 0})`;
        ctx.beginPath();
        ctx.moveTo(x - srx, top);
        ctx.lineTo(x - srx, yy);
        ctx.ellipse(x, yy, srx, sry, 0, Math.PI, 0, true);
        ctx.lineTo(x + srx, top);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = `rgb(${mix(32, cr) | 0},${mix(26, cg) | 0},${mix(78, 255) | 0})`;
        ctx.beginPath();
        ctx.ellipse(x, top, srx, sry, 0, 0, Math.PI * 2);
        ctx.fill();

        if (l > 0.3) {
          ctx.fillStyle = `rgba(255,255,255,${(0.45 * (l - 0.3) * f).toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(x - srx * 0.3, top - sry * 0.15, srx * 0.38, sry * 0.36, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      lit.length = 0;
    }
  }

  function loop() {
    if (!running) return;
    draw();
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
    if (!pointer.active) { pointer.x = p.x; pointer.y = p.y; }
    pointer.tx = p.x;
    pointer.ty = p.y;
    pointer.active = true;
  });
  hero.addEventListener('pointerleave', () => { pointer.active = false; });

  // Clic (o toque) en la baseplate, fuera de botones y enlaces: onda
  hero.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button, .avatar-card')) return;
    const p = local(e);
    const f = toFloor(p.x, p.y);
    if (f) ripples.push({ u: f.u, z: f.z, t: now() });
  });

  // Recalcula cuando cambia el tamaño del hero
  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 120);
  };
  if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(hero);
  else window.addEventListener('resize', onResize);

  // Solo se dibuja mientras la parte de arriba está a la vista
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      setRunning(inView && !document.hidden);
    }).observe(hero);
  }
  document.addEventListener('visibilitychange', () => setRunning(inView && !document.hidden));

  resize();
  setRunning(true);
}

/* ---------- Inicio ---------- */
$('#year').textContent = new Date().getFullYear();
setupDrift();
applyLinks();
applyImages();
setupDialogs();
setupNav();
applyLanguage();
setupTitle();
watchStats();
setupPointerEffects();
setupBaseplate();
loadStats();
