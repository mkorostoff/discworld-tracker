const STORAGE_KEY = 'discworld-reading-tracker-v3';

const arcOrder = [
  { name: 'Rincewind', note: 'Wizard disasters, luggage violence, and early Discworld chaos.', hue: 'rgba(155,211,255,.22)' },
  { name: 'Witches', note: 'Granny Weatherwax, Nanny Ogg, Magrat, Lancre, and headology.', hue: 'rgba(183,143,255,.22)' },
  { name: 'Death', note: 'Death, Mort, Susan, time, music, holidays, and metaphysics.', hue: 'rgba(220,220,240,.20)' },
  { name: 'City Watch', note: 'Guards, Vimes, Carrot, Angua, Ankh-Morpork, and crimes with feet.', hue: 'rgba(255,157,142,.22)' },
  { name: 'Tiffany Aching', note: 'The Chalk, the Feegles, and Tiffany growing into witchcraft.', hue: 'rgba(111,217,211,.22)' },
  { name: 'Moist von Lipwig', note: 'Post, money, railways, confidence tricks, and civic infrastructure.', hue: 'rgba(255,221,104,.22)' },
  { name: 'Industrial Revolution', note: 'Newspapers, movies, football, war, and modernity arriving sideways.', hue: 'rgba(131,209,143,.20)' },
  { name: 'Standalones', note: 'Mostly self-contained Discworld books and good palate cleansers.', hue: 'rgba(255,205,122,.22)' }
];

const arcMeta = Object.fromEntries(arcOrder.map(arc => [arc.name, arc]));

const books = [
  { n: 1, title: 'The Colour of Magic', year: 1983, arc: 'Rincewind', icon: '🧳' },
  { n: 2, title: 'The Light Fantastic', year: 1986, arc: 'Rincewind', icon: '✨' },
  { n: 3, title: 'Equal Rites', year: 1987, arc: 'Witches', icon: '🧙‍♀️' },
  { n: 4, title: 'Mort', year: 1987, arc: 'Death', icon: '💀' },
  { n: 5, title: 'Sourcery', year: 1988, arc: 'Rincewind', icon: '🪄' },
  { n: 6, title: 'Wyrd Sisters', year: 1988, arc: 'Witches', icon: '🧹' },
  { n: 7, title: 'Pyramids', year: 1989, arc: 'Standalones', icon: '🔺' },
  { n: 8, title: 'Guards! Guards!', year: 1989, arc: 'City Watch', icon: '🐉' },
  { n: 9, title: 'Eric', year: 1990, arc: 'Rincewind', icon: '😈' },
  { n: 10, title: 'Moving Pictures', year: 1990, arc: 'Industrial Revolution', icon: '🎬' },
  { n: 11, title: 'Reaper Man', year: 1991, arc: 'Death', icon: '⌛' },
  { n: 12, title: 'Witches Abroad', year: 1991, arc: 'Witches', icon: '🧚' },
  { n: 13, title: 'Small Gods', year: 1992, arc: 'Standalones', icon: '🐢' },
  { n: 14, title: 'Lords and Ladies', year: 1992, arc: 'Witches', icon: '👑' },
  { n: 15, title: 'Men at Arms', year: 1993, arc: 'City Watch', icon: '⚔️' },
  { n: 16, title: 'Soul Music', year: 1994, arc: 'Death', icon: '🎸' },
  { n: 17, title: 'Interesting Times', year: 1994, arc: 'Rincewind', icon: '🏮' },
  { n: 18, title: 'Maskerade', year: 1995, arc: 'Witches', icon: '🎭' },
  { n: 19, title: 'Feet of Clay', year: 1996, arc: 'City Watch', icon: '🗿' },
  { n: 20, title: 'Hogfather', year: 1996, arc: 'Death', icon: '🎁' },
  { n: 21, title: 'Jingo', year: 1997, arc: 'City Watch', icon: '🗺️' },
  { n: 22, title: 'The Last Continent', year: 1998, arc: 'Rincewind', icon: '🦘' },
  { n: 23, title: 'Carpe Jugulum', year: 1998, arc: 'Witches', icon: '🧛' },
  { n: 24, title: 'The Fifth Elephant', year: 1999, arc: 'City Watch', icon: '🐘' },
  { n: 25, title: 'The Truth', year: 2000, arc: 'Industrial Revolution', icon: '📰' },
  { n: 26, title: 'Thief of Time', year: 2001, arc: 'Death', icon: '⏱️' },
  { n: 27, title: 'The Last Hero', year: 2001, arc: 'Rincewind', icon: '🛡️' },
  { n: 28, title: 'The Amazing Maurice and his Educated Rodents', year: 2001, arc: 'Standalones', icon: '🐀' },
  { n: 29, title: 'Night Watch', year: 2002, arc: 'City Watch', icon: '🌃' },
  { n: 30, title: 'The Wee Free Men', year: 2003, arc: 'Tiffany Aching', icon: '🧚‍♂️' },
  { n: 31, title: 'Monstrous Regiment', year: 2003, arc: 'Industrial Revolution', icon: '🥾' },
  { n: 32, title: 'A Hat Full of Sky', year: 2004, arc: 'Tiffany Aching', icon: '🎩' },
  { n: 33, title: 'Going Postal', year: 2004, arc: 'Moist von Lipwig', icon: '✉️' },
  { n: 34, title: 'Thud!', year: 2005, arc: 'City Watch', icon: '🪨' },
  { n: 35, title: 'Wintersmith', year: 2006, arc: 'Tiffany Aching', icon: '❄️' },
  { n: 36, title: 'Making Money', year: 2007, arc: 'Moist von Lipwig', icon: '🪙' },
  { n: 37, title: 'Unseen Academicals', year: 2009, arc: 'Industrial Revolution', icon: '⚽' },
  { n: 38, title: 'I Shall Wear Midnight', year: 2010, arc: 'Tiffany Aching', icon: '🌙' },
  { n: 39, title: 'Snuff', year: 2011, arc: 'City Watch', icon: '🕵️' },
  { n: 40, title: 'Raising Steam', year: 2013, arc: 'Moist von Lipwig', icon: '🚂' },
  { n: 41, title: 'The Shepherd’s Crown', year: 2015, arc: 'Tiffany Aching', icon: '👒' }
].map(book => ({ ...book, id: slug(book.title) }));

let state = loadState();
let filter = 'all';
let orderMode = 'publication';
let layoutMode = 'list';

const bookList = document.getElementById('bookList');
const badge = document.getElementById('badge');
const progressText = document.getElementById('progressText');
const percentText = document.getElementById('percentText');
const progressBar = document.getElementById('progressBar');
const empty = document.getElementById('empty');
const toast = document.getElementById('toast');
const toolsMenu = document.getElementById('toolsMenu');
const toolsToggle = document.getElementById('toolsToggle');
const toolsPanel = document.getElementById('toolsPanel');

const showAll = document.getElementById('showAll');
const showUnread = document.getElementById('showUnread');
const showReading = document.getElementById('showReading');
const showRead = document.getElementById('showRead');
const listView = document.getElementById('listView');
const overviewView = document.getElementById('overviewView');
const exportBtn = document.getElementById('exportBtn');
const importFile = document.getElementById('importFile');
const resetBtn = document.getElementById('resetBtn');
const publicationView = document.getElementById('publicationView');
const seriesView = document.getElementById('seriesView');

render();

showAll.addEventListener('click', () => setFilter('all'));
showUnread.addEventListener('click', () => setFilter('unread'));
showReading.addEventListener('click', () => setFilter('reading'));
showRead.addEventListener('click', () => setFilter('read'));
listView.addEventListener('click', () => setLayoutMode('list'));
overviewView.addEventListener('click', () => setLayoutMode('overview'));
publicationView.addEventListener('click', () => setOrderMode('publication'));
seriesView.addEventListener('click', () => setOrderMode('series'));

toolsToggle.addEventListener('click', () => {
  setToolsMenuOpen(toolsPanel.hidden);
});

toolsPanel.addEventListener('click', event => {
  if (event.target.closest('button, .button-label')) setToolsMenuOpen(false);
});

document.addEventListener('click', event => {
  if (!toolsPanel.hidden && !toolsMenu.contains(event.target)) setToolsMenuOpen(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !toolsPanel.hidden) {
    setToolsMenuOpen(false);
    toolsToggle.focus();
  }
});

exportBtn.addEventListener('click', () => {
  const payload = {
    app: 'Discworld Reading Tracker',
    version: 4,
    exportedAt: new Date().toISOString(),
    read: state.read,
    reading: state.reading,
    titlesRead: books.filter(book => state.read.includes(book.id)).map(book => book.title),
    titlesReading: books.filter(book => state.reading.includes(book.id)).map(book => book.title)
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'discworld-reading-progress.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Progress exported');
});

importFile.addEventListener('change', async (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const imported = JSON.parse(text);
    if (!Array.isArray(imported.read)) throw new Error('Missing read list');
    state = sanitizeState(imported);
    saveState();
    render();
    showToast('Progress imported');
  } catch (err) {
    showToast('Could not import that file');
  } finally {
    importFile.value = '';
  }
});

resetBtn.addEventListener('click', () => {
  const ok = confirm('Reset all reading progress?');
  if (!ok) return;
  state = { read: [], reading: [] };
  saveState();
  render();
  showToast('Tracker reset');
});

function setToolsMenuOpen(open) {
  toolsPanel.hidden = !open;
  toolsToggle.setAttribute('aria-expanded', String(open));
  toolsToggle.setAttribute('aria-label', open ? 'Close tools menu' : 'Open tools menu');
}

function render() {
  const filtered = books.filter(matchesFilter);
  bookList.innerHTML = '';

  if (layoutMode === 'overview') {
    bookList.appendChild(createOverviewLegend());
    if (orderMode === 'series') {
      for (const arc of arcOrder) {
        const groupBooks = filtered.filter(book => book.arc === arc.name);
        if (!groupBooks.length) continue;
        bookList.appendChild(createArcSection(arc, groupBooks, true));
      }
    } else {
      const grid = document.createElement('div');
      grid.className = 'overview-grid';
      for (const book of filtered) grid.appendChild(createOverviewBook(book));
      bookList.appendChild(grid);
    }
  } else if (orderMode === 'series') {
    for (const arc of arcOrder) {
      const groupBooks = filtered.filter(book => book.arc === arc.name);
      if (!groupBooks.length) continue;
      bookList.appendChild(createArcSection(arc, groupBooks, false));
    }
  } else {
    const grid = document.createElement('div');
    grid.className = 'grid';
    for (const book of filtered) grid.appendChild(createBookButton(book));
    bookList.appendChild(grid);
  }

  empty.style.display = filtered.length ? 'none' : 'block';
  updateStats();
  updateFilterButtons();
  updateViewControls();
}

function createArcSection(arc, groupBooks, overview) {
  const section = document.createElement('section');
  section.className = 'arc-section';
  const readCount = groupBooks.filter(book => getStatus(book.id) === 'read').length;
  const readingCount = groupBooks.filter(book => getStatus(book.id) === 'reading').length;
  const statusText = readingCount ? `${readCount}/${groupBooks.length} · ${readingCount} reading` : `${readCount}/${groupBooks.length}`;
  section.innerHTML = `
    <div class="arc-heading">
      <div>
        <h2 class="arc-title">${arc.name}</h2>
        <p class="arc-note">${arc.note}</p>
      </div>
      <div class="badge small">${statusText}</div>
    </div>
  `;
  const grid = document.createElement('div');
  grid.className = overview ? 'overview-grid' : 'grid';
  for (const book of groupBooks) grid.appendChild(overview ? createOverviewBook(book) : createBookButton(book));
  section.appendChild(grid);
  return section;
}

function createOverviewLegend() {
  const legend = document.createElement('div');
  legend.className = 'overview-legend';
  legend.innerHTML = `
    <span class="legend-item"><span class="swatch"></span>Unread</span>
    <span class="legend-item"><span class="swatch reading"></span>Reading</span>
    <span class="legend-item"><span class="swatch read"></span>Read</span>
  `;
  return legend;
}

function createOverviewBook(book) {
  const status = getStatus(book.id);
  const div = document.createElement('div');
  div.className = `overview-book ${status === 'read' ? 'read' : status === 'reading' ? 'reading' : ''}`;
  div.style.setProperty('--arc-color', arcMeta[book.arc].hue);
  div.title = `${book.n}. ${book.title} — ${statusLabel(status)}`;
  div.setAttribute('aria-label', div.title);
  div.innerHTML = `<span>${book.n}</span><span class="tiny-icon" aria-hidden="true">${status === 'read' ? '✓' : status === 'reading' ? '•' : book.icon}</span>`;
  return div;
}

function createBookButton(book) {
  const status = getStatus(book.id);
  const button = document.createElement('button');
  button.className = `book ${status}`;
  button.type = 'button';
  button.setAttribute('aria-pressed', status !== 'unread' ? 'true' : 'false');
  button.setAttribute('aria-label', `Change status: ${book.title} is currently ${statusLabel(status)}`);
  button.dataset.bookId = book.id;
  button.style.setProperty('--arc-color', arcMeta[book.arc].hue);
  button.innerHTML = `
    <div class="icon" aria-hidden="true">${book.icon}</div>
    <div class="book-copy">
      <h2 class="title">${book.title}</h2>
      <div class="meta"><span><span class="publication-number">#${book.n}</span> · ${book.year}</span><span class="pill">${book.arc}</span></div>
    </div>
    <div class="status">${statusLabel(status)}</div>
  `;
  button.addEventListener('click', () => cycleBook(book.id, book.title));
  return button;
}

function matchesFilter(book) {
  const status = getStatus(book.id);
  if (filter === 'all') return true;
  if (filter === 'read') return status === 'read';
  if (filter === 'reading') return status === 'reading';
  return status === 'unread';
}

function getStatus(id) {
  if (state.read.includes(id)) return 'read';
  if (state.reading.includes(id)) return 'reading';
  return 'unread';
}

function cycleBook(id, title) {
  const status = getStatus(id);
  const read = new Set(state.read);
  const reading = new Set(state.reading);
  if (status === 'unread') {
    read.delete(id);
    reading.add(id);
    showToast(`Currently reading: ${title}`);
  } else if (status === 'reading') {
    reading.delete(id);
    read.add(id);
    showToast(`Marked read: ${title}`);
  } else {
    read.delete(id);
    reading.delete(id);
    showToast(`Marked unread: ${title}`);
  }
  state.read = sortIds([...read]);
  state.reading = sortIds([...reading]);
  saveState();
  render();
}

function updateStats() {
  const count = state.read.length;
  const total = books.length;
  const percent = Math.round((count / total) * 100);
  badge.textContent = `🐢 ${count}/${total}`;
  progressText.textContent = `${count} ${count === 1 ? 'book' : 'books'} read`;
  percentText.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
}

function setFilter(next) {
  filter = next;
  render();
}

function setOrderMode(next) {
  orderMode = next;
  render();
}

function setLayoutMode(next) {
  layoutMode = next;
  render();
}

function updateFilterButtons() {
  showAll.classList.toggle('active', filter === 'all');
  showUnread.classList.toggle('active', filter === 'unread');
  showReading.classList.toggle('active', filter === 'reading');
  showRead.classList.toggle('active', filter === 'read');
}

function updateViewControls() {
  listView.classList.toggle('active', layoutMode === 'list');
  overviewView.classList.toggle('active', layoutMode === 'overview');
  publicationView.classList.toggle('active', orderMode === 'publication');
  seriesView.classList.toggle('active', orderMode === 'series');
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.read)) return sanitizeState(saved);
  } catch (err) {}
  return { read: [], reading: [] };
}

function sanitizeState(raw) {
  const validIds = new Set(books.map(book => book.id));
  const read = sortIds([...new Set(raw.read || [])].filter(id => validIds.has(id)));
  const reading = sortIds([...new Set(raw.reading || [])].filter(id => validIds.has(id) && !read.includes(id)));
  return { read, reading };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function sortIds(ids) {
  return ids.sort((a, b) => books.findIndex(book => book.id === a) - books.findIndex(book => book.id === b));
}

function statusLabel(status) {
  return status === 'read' ? 'Read' : status === 'reading' ? 'Reading' : 'Unread';
}

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1600);
}

function slug(value) {
  return value
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  });
}
