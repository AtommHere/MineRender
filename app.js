// The website of MineRender. The wall, the slider and the dots work like on atomstudios.in.
// All texts and pictures that repeat are in the lists right below; everything else is in index.html.

// The pictures of the wall: file in images/, the two words in its corner, and the text of its window.
const pictures = [
  { file: 'look-golden', tag: 'Golden hour\nLook', title: 'Golden hour', note: 'A saved mountain village, one character, one click for the light.' },
  { file: 'dragon', tag: 'Neon\nThe End', title: 'Neon', note: 'The End with the dragon and four players from NPC Studio.' },
  { file: 'boat', tag: 'Sunset\nRealistic water', title: 'Sunset on realistic water', note: 'Ripples, reflections and a path of light under the sun.' },
  { file: 'clash', tag: 'Light burst\nTrail and sparks', title: 'Light burst', note: 'Sword trail and hit sparks are part of the add-on.' },
  { file: 'swords', tag: 'Glow\nAny color', title: 'Glow in any color', note: 'Three swords, three colors. Each one lights up the forest.' },
  { file: 'flight', tag: 'Bright adventure\nElytra', title: 'Bright adventure', note: 'An elytra flight along a snowy island in the sky.' },
  { file: 'wither', tag: 'Lava glow\nEmbers', title: 'Lava glow', note: 'A dark hall, lit from below by the lava.' },
  { file: 'robot', tag: 'Custom models\nWith bones', title: 'Custom models', note: 'A Blockbench model with its bones, posed in Blender.' },
  { file: 'army', tag: 'Epic battle\n100,000 soldiers', title: 'Epic battle', note: 'One hundred thousand soldiers in one scene.' },
  { file: 'cape', tag: 'Sunset\nFlying cape', title: 'Sunset', note: 'The cape blows in the wind and moves with the timeline.' },
  { file: 'lantern', tag: 'Moonlight\nGlowing lantern', title: 'Moonlight', note: 'Lanterns and torches glow by themselves.' },
  { file: 'trims', tag: 'Studio\nArmor trims', title: 'Studio', note: 'Armor trims and enchantment glint, changed in Blender.' },
  { file: 'horror', tag: 'Horror\nMobs', title: 'Horror', note: 'Sick green light, thick fog, and a Warden.' },
  { file: 'snow', tag: 'Bright adventure\nSnowfall', title: 'Snowfall', note: 'Snow and rain are one choice in the effects panel.' },
  { file: 'camel', tag: 'Golden hour\nDesert village', title: 'Desert village', note: 'Camels, golems and villagers of the world come in too.' },
  { file: 'creeper', tag: 'Moonlight\nRain', title: 'Charged creeper', note: 'Rain at night, with the glow of the charge.' },
  { file: 'army2', tag: 'Epic battle\nCrowds', title: 'The front row', note: 'Every soldier of a crowd is the full model.' },
];

// The cast of the stage picture, from left to right: name, text, and where it stands in percent of the picture.
const cast = [
  ['Boats', 'And minecarts', 12.2],
  ['Mobs', 'Posed, every kind', 25.6],
  ['Armor', 'With trims and glint', 37.4],
  ['Players', 'Pose, skin and size', 50],
  ['Capes', 'And elytra', 62.8],
  ['Custom models', 'With their bones', 75.9],
  ['Items', 'And props', 86.7],
];

const looks = [
  ['golden', 'Golden hour', 'Low warm sun behind the characters and glowing haze'],
  ['sunset', 'Sunset', 'Pink and purple sky with an orange edge'],
  ['day', 'Bright adventure', 'Clean sunny day with a crisp white edge'],
  ['moon', 'Moonlight', 'Dark blue night, stars, a cold edge and mist on the ground'],
  ['neon', 'Neon', 'Magenta on one side, cyan on the other'],
  ['burst', 'Light burst', 'Night with a blue light breaking out of the fog'],
  ['epic', 'Epic battle', 'Fiery light from behind with strong contrast'],
  ['lava', 'Lava glow', 'Thick orange air and light from below'],
  ['horror', 'Horror', 'Nearly black, with sick green light and a red edge'],
  ['studio', 'Studio', 'Neutral portrait light on a plain background'],
];

// file, title, text, width in the grid, part of the picture that has to stay visible
const features = [
  ['boat', 'Realistic water', 'Ripples, reflections and a bottom that fades with depth. You set the color, the waves and how clear it is.', 'wide', '40% 60%'],
  ['snow', 'Rain, snow, embers, dust', 'Weather and small lights in the air, as strong as you want.', '', '55% 40%'],
  ['pose', 'Pose it in Blender', 'A round handle at every joint. Turn it, set keyframes, or go back to the imported pose.', '', '30% 50%'],
  ['clash', 'Sword trails and hit sparks', 'A glowing swing, and a burst where the weapon hits.', '', '45% 30%'],
  ['skins', 'Change the skin', 'With a username, a NameMC link or your own picture.', '', '50% 30%'],
  ['trims', 'Armor, trims, items, glint', 'Swap what a character wears and holds. The search knows every item of the game.', 'wide', '50% 46%'],
  ['cape', 'Capes that fly', 'Blow the cape back or to the side, with waves in the cloth.', '', '60% 40%'],
  ['views', 'Depth, normal, height', 'The DMS, NMS and HMS views for your edits, plus ambient occlusion.', 'half', '50% 50%'],
  ['batch', 'Full HD, 4K, or a whole batch', 'Transparent sky, hidden players or background, and many cameras, looks and hours in one go.', 'half', '50% 50%'],
];

const steps = [
  ['step-pose', 'Pose it in Minecraft', 'Place characters and a camera with NPC Studio, then save and quit the world.', '50% 50%'],
  ['step-import', 'Import it', 'Pick the world in Blender and click “Import whole Minecraft scene”.', '50% 100%'],
  ['step-look', 'Pick a look', 'MineRender shows your own scene in all ten looks. Click the one you like.', '50% 50%'],
  ['step-render', 'Render it', 'Press F12. Your camera, your characters, finished picture.', '50% 50%'],
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const modulo = (n, m) => ((n % m) + m) % m;
const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const dialogs = $$('dialog');
let effects = true, wallVisible = true;

// Lists into the page ------------------------------------------------------------------------------------------
$('#cards').innerHTML = features.map(([file, title, text, wide, at]) => `<article class="card${wide && ` card--${wide}`}"><div class="card-picture"><img src="images/${file}.webp" alt="" style="--at:${at}" width="1600" height="900" loading="lazy" decoding="async" /></div><div><h3>${title}</h3><p>${text}</p></div></article>`).join('');
$('#steps').innerHTML = steps.map(([file, title, text, at]) => `<li><img src="images/${file}.webp" alt="" style="--at:${at}" width="800" height="600" loading="lazy" decoding="async" /><h3>${title}</h3><p>${text}</p></li>`).join('');

// The wall -----------------------------------------------------------------------------------------------------
const viewport = $('#viewport'), plane = $('#plane');
let width, height, cardWidth, cardHeight, detail, stepX, stepY, columns, rows;
let tiles = [], x = 0, y = 0, goalX = 0, goalY = 0, frame = 0, lastTime = 0;
let pointer = null, cursorX = 0, cursorY = 0, lens = 0, lensGoal = 0, rest = 0;
const loaded = new Set();

// The wall floats slowly on its own until someone drags, opens a window, tabs into it or pauses motion.
const isDrifting = () => effects && wallVisible && !pointer && !calm.matches && !document.hidden && !dialogs.some(d => d.open)
  && !(document.activeElement?.parentNode === plane && document.activeElement.matches(':focus-visible'));

// Map a rectangle onto four projected corners.
function projectRectangle([a, b, c, d], w, h) {
  const bx = b.x - d.x, by = b.y - d.y, cx = c.x - d.x, cy = c.y - d.y;
  const ex = a.x - b.x - c.x + d.x, ey = a.y - b.y - c.y + d.y;
  const det = bx * cy - cx * by;
  const g = det ? (ex * cy - cx * ey) / det : 0, k = det ? (bx * ey - ex * by) / det : 0;
  return `matrix3d(${(b.x - a.x + g * b.x) / w},${(b.y - a.y + g * b.y) / w},0,${g / w},${(c.x - a.x + k * c.x) / h},${(c.y - a.y + k * c.y) / h},0,${k / h},0,0,1,0,${a.x},${a.y},0,1)`;
}
function projectPoint(px, py) {
  const nx = px / (width / 2), ny = py / (height / 2), bend = 1 + .15 * (nx * nx + ny * ny);
  let sx = px * bend, sy = py * bend;
  const dx = sx - cursorX, dy = sy - cursorY, radius = cardWidth * 1.5;
  const push = .19 * lens * Math.exp(-(dx * dx + dy * dy) / (radius * radius));
  return { x: sx + dx * push, y: sy + dy * push };
}
function createTile() {
  const button = document.createElement('button'), image = new Image(), label = document.createElement('span');
  const tile = { button, image, label, index: -1, visible: null, ready: false, shiftX: 0, shiftY: 0 };
  button.className = 'tile';
  image.decoding = 'async'; image.draggable = false; image.alt = '';
  const ready = () => { tile.ready = true; button.classList.remove('is-loading'); };
  image.addEventListener('load', () => { loaded.add(image.src); ready(); });
  image.addEventListener('error', ready);
  button.append(image, label);
  button.addEventListener('click', event => { if (event.detail === 0) openPicture(Number(button.dataset.picture)); });
  plane.append(button);
  return tile;
}
function measure() {
  if (width === viewport.clientWidth && height === viewport.clientHeight) return;
  width = viewport.clientWidth; height = viewport.clientHeight;
  cardWidth = clamp(width / 3.12, 245, 560); cardHeight = cardWidth * 9 / 16;
  detail = devicePixelRatio < 2 ? 1.5 : 1.25;
  const gap = Math.max(5, cardWidth * .014);
  stepX = cardWidth + gap; stepY = cardHeight + gap;
  columns = Math.ceil(width / stepX) + 3; rows = Math.ceil(height / stepY) + 3;
  plane.style.setProperty('--tile-radius', `${cardWidth * .036 * detail}px`);
  plane.style.setProperty('--tile-mono', `${Math.max(8, cardWidth * .022) * detail}px`);
  while (tiles.length > columns * rows) tiles.pop().button.remove();
  while (tiles.length < columns * rows) tiles.push(createTile());
  for (const { button } of tiles) { button.style.width = `${cardWidth * detail}px`; button.style.height = `${cardHeight * detail}px`; }
  paint();
}
function paint() {
  // The first picture starts above the headline, a little left of the middle.
  const originY = -height * .17;
  const firstCol = Math.floor((-width / 2 - x) / stepX) - 1, firstRow = Math.floor((-height / 2 - y - originY) / stepY) - 1;
  const lead = 48 + Math.min(240, Math.abs(goalX - x) + Math.abs(goalY - y));
  for (let row = 0; row < rows; row++) for (let col = 0; col < columns; col++) {
    const column = firstCol + col, line = firstRow + row, tile = tiles[row * columns + col];
    const px = column * stepX + x, py = line * stepY + y + originY;
    const left = px - cardWidth / 2, right = px + cardWidth / 2, top = py - cardHeight / 2, bottom = py + cardHeight / 2;
    const corners = [projectPoint(left, top), projectPoint(right, top), projectPoint(left, bottom), projectPoint(right, bottom)];
    const edgeX = width / 2 + lead + (tile.visible ? 40 : 0), edgeY = height / 2 + lead + (tile.visible ? 40 : 0);
    const visible = Math.min(corners[0].x, corners[2].x) < edgeX && Math.max(corners[1].x, corners[3].x) > -edgeX
      && Math.min(corners[0].y, corners[1].y) < edgeY && Math.max(corners[2].y, corners[3].y) > -edgeY;
    if (tile.visible !== visible) {
      tile.visible = visible;
      tile.button.style.visibility = visible ? 'visible' : 'hidden';
      tile.button.classList.toggle('is-loading', visible && !tile.ready);
      tile.button.tabIndex = visible ? 0 : -1;
      tile.button.setAttribute('aria-hidden', String(!visible));
    }
    if (!visible) continue;
    const index = modulo(column + line * 5, pictures.length);
    if (tile.index !== index) {
      const picture = pictures[index];
      tile.index = index;
      tile.button.dataset.picture = index;
      tile.button.setAttribute('aria-label', `Open the picture ${picture.title}`);
      tile.image.src = `images/${picture.file}.webp`;
      tile.ready = tile.image.complete || loaded.has(tile.image.src);
      tile.button.classList.toggle('is-loading', !tile.ready);
      tile.label.textContent = picture.tag;
    }
    tile.button.style.transform = projectRectangle(corners, cardWidth * detail, cardHeight * detail);
    // Pictures lean towards the cursor.
    const shiftX = Math.round(clamp((cursorX - px) / (stepX * 1.5), -1, 1) * 36 * lens) / 4, shiftY = Math.round(clamp((cursorY - py) / (stepX * 1.5), -1, 1) * 36 * lens) / 4;
    if (tile.shiftX !== shiftX || tile.shiftY !== shiftY) {
      tile.shiftX = shiftX; tile.shiftY = shiftY;
      tile.image.style.transform = `translate(${shiftX * detail}px,${shiftY * detail}px) scale(1.045)`;
    }
  }
}
function tick(time) {
  frame = 0;
  const dt = clamp(time - lastTime, 0, 40), drifting = isDrifting();
  lastTime = time;
  if (drifting) { goalX -= dt * .018; goalY -= dt * .007; }
  const moveBlend = calm.matches ? 1 : 1 - Math.pow(.82, dt / 16.67), lensBlend = calm.matches ? 1 : 1 - Math.pow(.88, dt / 16.67);
  x += (goalX - x) * moveBlend; y += (goalY - y) * moveBlend; lens += (lensGoal - lens) * lensBlend;
  if (Math.abs(goalX - x) < .1) x = goalX;
  if (Math.abs(goalY - y) < .1) y = goalY;
  if (Math.abs(lensGoal - lens) < .001) lens = lensGoal;
  paint();
  // Floating alone is so slow that 50 to 70 steps a second look the same as every refresh of a fast screen.
  if (drifting && lens === lensGoal && Math.abs(goalX - x) + Math.abs(goalY - y) < 4) rest = setTimeout(() => { rest = 0; frame = requestAnimationFrame(tick); }, 12);
  else if (drifting || x !== goalX || y !== goalY || lens !== lensGoal) frame = requestAnimationFrame(tick);
}
function wake() {
  if (frame) return;
  if (rest) { clearTimeout(rest); rest = 0; } else lastTime = performance.now();
  frame = requestAnimationFrame(tick);
}
const moveBy = (dx, dy) => { goalX += dx; goalY += dy; wake(); };
const resetWall = () => { goalX = 0; goalY = 0; lensGoal = 0; wake(); };

viewport.addEventListener('pointerdown', event => {
  if (event.button !== 0 || pointer) return;
  const tile = event.target.closest('.tile');
  pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, startX: goalX, startY: goalY, picture: tile ? Number(tile.dataset.picture) : null, distance: 0 };
  viewport.setPointerCapture(event.pointerId);
  viewport.classList.add('is-dragging');
});
viewport.addEventListener('pointermove', event => {
  if (event.pointerType === 'mouse') {
    const box = viewport.getBoundingClientRect();
    cursorX = event.clientX - box.left - width / 2; cursorY = event.clientY - box.top - height / 2;
    lensGoal = effects && !calm.matches ? 1 : 0;
    wake();
  }
  if (!pointer || pointer.id !== event.pointerId) return;
  const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y, speed = event.pointerType === 'touch' ? 1.65 : 1.3;
  pointer.distance = Math.max(pointer.distance, Math.hypot(dx, dy));
  goalX = pointer.startX + dx * speed; goalY = pointer.startY + dy * speed;
  wake();
});
function release(event, cancelled = false) {
  if (!pointer || pointer.id !== event.pointerId) return;
  const last = pointer;
  pointer = null;
  viewport.classList.remove('is-dragging');
  if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
  if (!cancelled && last.distance < 7 && last.picture !== null) openPicture(last.picture);
  wake();
}
viewport.addEventListener('pointerup', event => release(event));
viewport.addEventListener('pointercancel', event => release(event, true));
viewport.addEventListener('lostpointercapture', event => release(event, true));
viewport.addEventListener('pointerleave', () => { lensGoal = 0; wake(); });
$('.gallery').addEventListener('wheel', event => {
  if (event.ctrlKey || dialogs.some(d => d.open)) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1;
  moveBy(-event.deltaX * unit, -event.deltaY * unit * .6);
}, { passive: true });
for (const id of ['#home', '#reset', '#reset-top']) $(id).addEventListener('click', resetWall);
$('#motion-toggle').addEventListener('click', ({ currentTarget: button }) => {
  effects = !effects; lensGoal = 0;
  document.documentElement.classList.toggle('motion-paused', !effects);
  button.setAttribute('aria-pressed', String(!effects));
  button.title = effects ? 'Pause motion' : 'Resume motion';
  button.setAttribute('aria-label', button.title);
  $('path', button).setAttribute('d', effects ? 'M9 5v14M15 5v14' : 'M8 5l11 7-11 7z');
  wake();
});
addEventListener('resize', measure);
measure();
plane.classList.add('is-ready');
wake();
document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
plane.addEventListener('focusout', wake);
dialogs.forEach(dialog => dialog.addEventListener('close', wake));
new IntersectionObserver(([entry]) => {
  wallVisible = entry.isIntersecting;
  $('#float-cta').hidden = wallVisible;
  $('.gallery').classList.toggle('is-away', !wallVisible);
  if (wallVisible) wake();
}).observe(viewport);

// Windows: pictures, search, download ----------------------------------------------------------------------------
const pictureDialog = $('#picture-dialog'), searchDialog = $('#search-dialog'), downloadDialog = $('#download-dialog');
let shownPicture = 0;
function openPicture(index) {
  shownPicture = modulo(index, pictures.length);
  const picture = pictures[shownPicture];
  $('#picture-image').src = `images/${picture.file}.webp`;
  $('#picture-image').alt = picture.note;
  $('#picture-title').textContent = picture.title;
  $('#picture-note').textContent = picture.note;
  lensGoal = 0; wake();
  if (!pictureDialog.open) pictureDialog.showModal();
}
$('#picture-back').addEventListener('click', () => openPicture(shownPicture - 1));
$('#picture-next').addEventListener('click', () => openPicture(shownPicture + 1));
pictureDialog.addEventListener('keydown', event => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (step) { event.preventDefault(); openPicture(shownPicture + step); }
});
$$('[data-download]').forEach(button => button.addEventListener('click', () => downloadDialog.showModal()));
$$('[data-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
dialogs.forEach(dialog => dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (dialog !== pictureDialog || event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
}));

const go = target => () => $(target).scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
const places = [
  ['Pictures', 'Page', go('#top')], ['Import from NPC Studio', 'Page', go('#cast')], ['Before and after', 'Page', go('#before')], ['Ten looks', 'Page', go('#looks')],
  ['Time of day and glow', 'Page', go('#play')], ['Features', 'Page', go('#features')], ['How it works', 'Page', go('#how')],
  ['Install', 'Page', go('#install')], ['Made by AtommHere', 'Page', go('#about')], ['Questions? Answers.', 'Page', go('#faq')], ['Download', 'Window', () => downloadDialog.showModal()],
  ...looks.map(([id, name]) => [name, 'Look', () => { showLook(id); go('#looks')(); }]),
  ...features.map(([, title]) => [title, 'Feature', go('#features')]),
  ...$$('.faq details').map(item => [$('summary', item).textContent, 'Answer', () => { item.open = true; item.scrollIntoView({ behavior: 'smooth', block: 'center' }); }]),
];
const searchInput = $('#search-input'), searchResults = $('#search-results');
let found = [], selected = 0;
function drawSearch() {
  const words = searchInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  found = words.length ? places.filter(([name, type]) => words.every(word => `${name} ${type}`.toLowerCase().includes(word))) : places.slice(0, 12);
  selected = clamp(selected, 0, Math.max(0, found.length - 1));
  searchResults.replaceChildren(...found.map(([name, type], index) => {
    const button = document.createElement('button'), label = document.createElement('span'), kind = document.createElement('small');
    button.type = 'button'; button.setAttribute('role', 'option'); button.setAttribute('aria-selected', String(index === selected));
    label.textContent = name; kind.textContent = type;
    button.append(label, kind);
    button.addEventListener('mouseenter', () => { selected = index; [...searchResults.children].forEach((row, n) => row.setAttribute('aria-selected', String(n === index))); });
    button.addEventListener('click', () => choose(index));
    return button;
  }));
  if (!found.length) { const none = document.createElement('p'); none.textContent = 'Nothing found. Try “glow” or “4K”.'; searchResults.append(none); }
}
function choose(index) { if (found[index]) { searchDialog.close(); found[index][2](); } }
function openSearch() { searchInput.value = ''; selected = 0; drawSearch(); searchDialog.showModal(); searchInput.focus(); }
$('#search-open').addEventListener('click', openSearch);
searchInput.addEventListener('input', () => { selected = 0; drawSearch(); });
searchInput.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    selected = modulo(selected + (event.key === 'ArrowDown' ? 1 : -1), Math.max(1, found.length));
    drawSearch();
    searchResults.children[selected]?.scrollIntoView({ block: 'nearest' });
  } else if (event.key === 'Enter') { event.preventDefault(); choose(selected); }
});
document.addEventListener('keydown', event => {
  const open = dialogs.some(d => d.open);
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !open) { event.preventDefault(); openSearch(); return; }
  if (!wallVisible || open || event.target.closest?.('input') || event.altKey || event.ctrlKey || event.metaKey || scrollY > 40) return;
  const step = { ArrowLeft: 1, ArrowRight: -1 }[event.key];
  if (step) { event.preventDefault(); moveBy(step * stepX * .7, 0); }
});

// The big number ---------------------------------------------------------------------------------------------------
{
  const counter = $('#counter'), last = 100000, write = n => { counter.textContent = n.toLocaleString('en-US'); };
  const start = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    start.disconnect();
    if (calm.matches) return write(last);
    const began = performance.now();
    const step = now => {
      const t = Math.min(1, (now - began) / 1900);
      write(t < 1 ? Math.max(1, Math.round(last ** (1 - (1 - t) ** 2.4))) : last);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, { threshold: .35 });
  start.observe($('.impact-stat div'));
}

// The cast: a spotlight goes from one to the next until somebody picks one -------------------------------------------------
{
  const stage = $('#cast-stage'), picture = $('#cast-picture');
  picture.insertAdjacentHTML('beforeend', cast.map(([name, text, at], n) => `<button type="button" style="--at:${at}%" data-n="${n}"><strong>${name}</strong><small>${text}</small></button>`).join(''));
  const buttons = $$('button', picture);
  let current = -1, auto = true, seen = false;
  const show = n => {
    current = n;
    picture.style.setProperty('--x', `${cast[n][2]}%`);
    buttons.forEach((button, k) => button.setAttribute('aria-pressed', String(k === n)));
    // On a phone the picture is wider than the screen and slides along.
    if (picture.offsetWidth > stage.clientWidth + 4) stage.scrollTo({ left: picture.offsetWidth * cast[n][2] / 100 - stage.clientWidth / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  };
  const pick = event => { const button = event.target.closest('button'); if (button) { auto = false; if (Number(button.dataset.n) !== current) show(Number(button.dataset.n)); } };
  picture.addEventListener('click', pick);
  picture.addEventListener('focusin', event => { if (event.target.matches(':focus-visible')) pick(event); });
  picture.addEventListener('pointerover', event => { if (event.pointerType === 'mouse') pick(event); });
  for (const type of ['pointerdown', 'wheel']) stage.addEventListener(type, event => { if (event.pointerType !== 'mouse' && (event.deltaX || type === 'pointerdown')) auto = false; }, { passive: true });
  // After a swipe the light goes to whoever is in the middle.
  let settle = 0;
  stage.addEventListener('scroll', () => {
    clearTimeout(settle);
    if (auto) return;
    settle = setTimeout(() => {
      const middle = (stage.scrollLeft + stage.clientWidth / 2) / picture.offsetWidth * 100;
      const near = cast.reduce((best, one, n) => Math.abs(one[2] - middle) < Math.abs(cast[best][2] - middle) ? n : best, 0);
      if (near !== current) { current = near; picture.style.setProperty('--x', `${cast[near][2]}%`); buttons.forEach((button, k) => button.setAttribute('aria-pressed', String(k === near))); }
    }, 90);
  }, { passive: true });
  show(3);
  addEventListener('resize', () => show(current));
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: .45 }).observe(stage);
  if (!calm.matches) setInterval(() => { if (auto && seen && effects && !document.hidden) show((current + 1) % cast.length); }, 2600);
}

// Before and after -------------------------------------------------------------------------------------------------
{
  const box = $('#compare'), range = $('#compare-range'), pairs = $$('.compare-pair'), names = ['Golden hour', 'Moonlight', 'Lava glow'];
  let at = 50, goal = 50, moving = 0, last = 0, sweep = 0, holding = false, seen = false, shown = 0, used = 0;
  const show = value => { at = value; box.style.setProperty('--at', `${value.toFixed(3)}%`); };
  // The handle glides to the pointer instead of jumping to it.
  const follow = now => {
    const blend = calm.matches ? 1 : 1 - Math.exp(-Math.min(now - last, 50) / 45), gap = goal - at;
    last = now;
    show(Math.abs(gap) < .02 ? goal : at + gap * blend);
    moving = at === goal ? 0 : requestAnimationFrame(follow);
  };
  const takeOver = () => { used = performance.now(); if (!sweep) return; cancelAnimationFrame(sweep); sweep = 0; range.value = goal = at; };
  range.addEventListener('pointerdown', () => { takeOver(); holding = true; });
  range.addEventListener('keydown', takeOver);
  for (const type of ['pointerup', 'pointercancel']) addEventListener(type, () => { holding = false; });
  range.addEventListener('input', () => {
    const value = Number(range.value);
    takeOver();
    range.value = goal = value;
    if (!moving) { last = performance.now(); moving = requestAnimationFrame(follow); }
    range.setAttribute('aria-valuetext', `${Math.round(goal)}% light of the game`);
  });
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: .3 }).observe(box);
  if (!calm.matches) setInterval(() => {
    if (holding || sweep || !effects || !seen || document.hidden || performance.now() - used < 6000) return;
    shown = (shown + 1) % pairs.length;
    pairs.forEach((pair, n) => { pair.classList.toggle('is-active', n === shown); pair.setAttribute('aria-hidden', String(n !== shown)); });
    $('#compare-name').textContent = names[shown];
  }, 4200);
  // Slides the handle across once, to show that it moves.
  const once = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    once.disconnect();
    if (!effects || calm.matches) return;
    const began = performance.now();
    const step = now => {
      const t = clamp((now - began) / 3600, 0, 1), eased = t * t * t * (t * (t * 6 - 15) + 10);
      show(50 + Math.sin(eased * Math.PI * 2) * 30);
      sweep = t < 1 ? requestAnimationFrame(step) : 0;
    };
    sweep = requestAnimationFrame(step);
  }, { threshold: .55 });
  once.observe(box);
}

// Ten looks ----------------------------------------------------------------------------------------------------------
const film = $('#look-film'), lookStage = $('#look-stage');
let currentLook = 0, lookTurn = 0, showLook;
{
  film.innerHTML = looks.map(([id, name], n) => `<button type="button" aria-label="${name}" title="${name}" aria-pressed="${!n}" data-look="${id}"><img src="images/looks/${id}.webp" alt="" width="240" height="150" loading="lazy" decoding="async" /><i></i></button>`).join('');
  const buttons = [...film.children];
  let auto = true, seen = false, base = $('#look-base');
  showLook = async (id, byItself = false) => {
    const next = looks.findIndex(look => look[0] === id), turn = ++lookTurn;
    if (!byItself) { auto = false; film.classList.remove('is-running'); }
    if (next < 0 || next === currentLook) return;
    const forward = next > currentLook, image = new Image(1600, 900);
    image.src = `images/look-${id}.webp`; image.alt = '';
    try { await image.decode(); } catch { /* It fades in as soon as it is there. */ }
    if (turn !== lookTurn) return;
    currentLook = next;
    buttons.forEach((button, n) => button.setAttribute('aria-pressed', String(n === next)));
    $('#look-name').textContent = looks[next][1]; $('#look-note').textContent = looks[next][2];
    base.after(image);
    if (!calm.matches) await image.animate([{ clipPath: forward ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 850, easing: 'cubic-bezier(.65,0,.2,1)' }).finished.catch(() => {});
    $$('img', lookStage).forEach(old => { if (old !== image && (old === base || turn === lookTurn)) old.remove(); });
    base = image;
    if (!byItself && matchMedia('(max-width: 700px)').matches) film.scrollTo({ left: buttons[next].offsetLeft - film.clientWidth / 2 + 52, behavior: 'smooth' });
  };
  film.addEventListener('click', event => { const button = event.target.closest('button'); if (button) showLook(button.dataset.look); });
  // The bar on the small picture is the timer.
  film.addEventListener('animationend', event => { if (event.animationName === 'fill' && auto && seen) showLook(looks[(currentLook + 1) % looks.length][0], true); });
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; film.classList.toggle('is-running', seen && auto && !calm.matches); }, { threshold: .4 }).observe(lookStage);
}

// Any hour: thirteen pictures of one day, two of them blended at a time. The light of the game only changes around dusk and
// dawn, so most of them are from there. times: the clock of the game divided by 2000, 0 is six in the morning -----------------
{
  const box = $('#hours'), range = $('#hours-range'), clock = $('#hours-clock'), times = [0, .5, 3, 5.8, 6.15, 6.45, 6.75, 7.1, 9, 11, 11.4, 11.7, 12], files = times.map((_, n) => `images/hours/${String(n).padStart(2, '0')}.webp`);
  let images = [], at = 3, goal = 3, moving = 0, last = 0, played = false;
  const load = () => {
    if (images.length) return;
    const first = $('img', box);
    images = files.map((file, n) => {
      const image = n === 2 ? first : Object.assign(new Image(960, 600), { src: file, alt: '', decoding: 'async' });
      if (image !== first) box.insertBefore(image, clock);
      return image;
    });
    images.forEach(image => box.insertBefore(image, clock));
    draw();
  };
  const draw = () => {
    const n = Math.max(0, times.findLastIndex(time => time <= at)), part = n < 12 ? (at - times[n]) / (times[n + 1] - times[n]) : 0, hour = (at * 2 + 6) % 24;
    images.forEach((image, i) => { image.style.opacity = i === n ? 1 : i === n + 1 ? part : 0; });
    clock.textContent = `${String(Math.floor(hour + 1e-6)).padStart(2, '0')}:${String(Math.floor((hour * 60 + 1e-4) % 60)).padStart(2, '0')}`;
    range.style.setProperty('--p', `${at / 12 * 100}%`);
    range.setAttribute('aria-valuetext', clock.textContent);
  };
  const follow = now => {
    const blend = calm.matches ? 1 : 1 - Math.exp(-Math.min(now - last, 50) / 90);
    last = now; at += (goal - at) * blend;
    if (Math.abs(goal - at) < .002) at = goal;
    draw();
    moving = at === goal ? 0 : requestAnimationFrame(follow);
  };
  range.addEventListener('input', () => { load(); played = true; goal = Number(range.value); if (!moving) { last = performance.now(); moving = requestAnimationFrame(follow); } });
  draw();
  const near = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { near.disconnect(); load(); } }, { rootMargin: '500px' });
  near.observe(box);
  // Runs from noon into the evening once, to show what the slider does.
  const once = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    once.disconnect();
    if (calm.matches || !effects) return;
    const began = performance.now(), from = at;
    const step = now => {
      if (played) return;
      const t = clamp((now - began - 500) / 3400, 0, 1);
      at = goal = from + (7.1 - from) * t * t * (3 - 2 * t); range.value = at;
      draw();
      if (t < 1) requestAnimationFrame(step);
    };
    Promise.all(images.slice(2, 9).map(image => image.decode().catch(() => {}))).then(() => requestAnimationFrame(step));
  }, { threshold: .7 });
  once.observe(box);
}

// Any color --------------------------------------------------------------------------------------------------------------
{
  const box = $('#glow'), colors = [['Blue', '#2fa8ff'], ['Red', '#ff2a3d'], ['Purple', '#a03bff'], ['Green', '#38ff5a'], ['Gold', '#ffb020'], ['Pink', '#ff3fb4']];
  $('#swatches').innerHTML = colors.map(([name, color], n) => `<button type="button" style="--c:${color}" data-color="${color}" aria-label="${name}" title="${name}" aria-pressed="${!n}"></button>`).join('')
    + '<label title="Your own color"><input type="color" id="glow-color" value="#2fa8ff" aria-label="Your own color" /></label>';
  const buttons = $$('#swatches button');
  let auto = true, turn = 0, seen = false;
  const set = color => {
    box.style.setProperty('--glow', color);
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.color === color)));
  };
  set(colors[0][1]);
  $('#swatches').addEventListener('click', event => { const color = event.target.dataset?.color; if (color) { auto = false; set(color); } });
  $('#glow-color').addEventListener('input', event => { auto = false; set(event.target.value); });
  new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: .5 }).observe(box);
  if (!calm.matches) setInterval(() => { if (auto && seen && effects && !document.hidden) set(colors[++turn % colors.length][1]); }, 2200);
}

// The dotted background: waves of light run slowly over a grid of dots. The canvas has one pixel per dot; styles.css turns them into dots.
{
  const sheet = $('#dots'), canvas = sheet.firstElementChild, context = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
  const spacing = 16, black = 10;
  let across = 0, down = 0, first = 0, picture, pixels, bright, falling, rising, time = 0, last = performance.now();
  const layout = () => {
    const page = document.documentElement.clientWidth, box = sheet.getBoundingClientRect();
    const marginX = page % spacing / 2, marginY = box.height % spacing / 2;
    first = Math.max(0, Math.ceil((box.left - marginX - 2) / spacing));
    across = Math.max(1, Math.min(Math.floor(page / spacing), Math.floor((box.right - marginX + 2) / spacing)) - first + 1);
    down = Math.floor(box.height / spacing) + 1;
    sheet.style.setProperty('--x', `${marginX + first * spacing - box.left - spacing / 2}px`);
    sheet.style.setProperty('--y', `${marginY - spacing / 2}px`);
    canvas.width = across; canvas.height = down;
    canvas.style.width = `${across * spacing}px`; canvas.style.height = `${down * spacing}px`;
    picture = context.createImageData(across, down);
    pixels = new Uint32Array(picture.data.buffer);
    falling = new Float32Array(across + down); rising = new Float32Array(across + down);
    // A few dots always shine at full strength.
    bright = Uint8Array.from(pixels, (_, k) => {
      const spark = Math.sin((first + k % across) * 12.34) * Math.cos(Math.floor(k / across) * 56.78);
      return spark > .98 ? 101 : spark < -.98 ? 93 : 0;
    });
    draw();
  };
  const draw = () => {
    for (let n = 0; n < across + down; n++) {
      const up = n + first - down;
      falling[n] = .5 * Math.sin((n + first) * .1 + time * .2);
      rising[n] = .5 * Math.sin(up * .1 + time * .8) + Math.sin(up * .05 + time * .8);
    }
    for (let row = 0, k = 0; row < down; row++) for (let col = 0; col < across; col++, k++) {
      const wave = falling[col + row] + rising[col - row + down] - .1;
      pixels[k] = 0xff000000 + ((wave <= 0 ? black : bright[k] || black + 121 * Math.min(.6, wave * .8)) | 0) * 0x010101;
    }
    context.putImageData(picture, 0, 0);
  };
  layout();
  addEventListener('resize', layout);
  setInterval(() => {
    const now = performance.now(), passed = Math.min(now - last, 100);
    last = now;
    if (!effects || document.hidden || calm.matches) return;
    time += passed * .0016;
    draw();
  }, 40);
}

// Sections move in the first time they are reached. Without JavaScript or with less motion, everything is simply visible.
if (!calm.matches) {
  const reveal = (selector, name, threshold = .2) => {
    const watch = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      watch.unobserve(entry.target);
      entry.target.classList.add('is-in');
    }), { threshold });
    $$(selector).forEach(element => {
      element.classList.add(name);
      if (name === 'reveal-group') [...element.children].forEach((child, n) => child.style.setProperty('--i', n % 8));
      watch.observe(element);
    });
  };
  reveal('.cast-head, .plain h2, .block > h2, .head, .get-side, .about > *', 'reveal');
  reveal('#cards, #steps, .faq, .needs, .install', 'reveal-group', .05);
}
