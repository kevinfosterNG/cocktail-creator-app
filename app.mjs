import { ingredients, garnishes, judge, nextRecipe } from './rules.mjs';
import { garnishArt, renderScene } from './scene.js';

const el = id => document.getElementById(id);
const names = new Map([...ingredients, ...garnishes].map(item => [item.id, item.name]));
const shelves = new Map(ingredients.map(item => [item.id, item.category]));
const rushLength = 90_000;
let mode, recipe, score, customer, selected, garnish, technique, peek, correction, deadline, timer, finished;
const techniqueButtons = [...el('techniques').querySelectorAll('button')];
const orderKey = 'velvet-hour.last-order';

function pickOrder() {
  let previous = recipe?.name;
  if (!previous) {
    try { previous = sessionStorage.getItem(orderKey); } catch { /* Storage may be disabled. */ }
  }
  const order = nextRecipe(previous);
  try { sessionStorage.setItem(orderKey, order.name); } catch { /* The in-memory order still prevents repeats. */ }
  return order;
}

function emptyGlass() {
  selected = [];
  garnish = null;
  technique = null;
  correction = '';
}

function start(nextMode) {
  clearInterval(timer);
  mode = nextMode;
  recipe = pickOrder();
  score = 0;
  customer = 0;
  peek = false;
  finished = false;
  emptyGlass();
  if (el('summary').open) el('summary').close();
  el('message').textContent = '';
  el('easy').setAttribute('aria-pressed', mode === 'easy');
  el('rush').setAttribute('aria-pressed', mode === 'rush');
  el('shift').textContent = mode === 'easy' ? 'Easy shift' : 'Rush shift';
  el('clock-wrap').hidden = mode === 'easy';
  if (mode === 'rush') {
    deadline = Date.now() + rushLength;
    tick();
    timer = setInterval(tick, 200);
  }
  draw();
}

function tick() {
  if (mode !== 'rush' || finished) return;
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  el('clock').textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  if (seconds) return;
  clearInterval(timer);
  finished = true;
  el('result').textContent = 'You served ' + score + ' correct ' + (score === 1 ? 'drink' : 'drinks') + ' in 90 seconds.';
  el('summary').showModal();
}

function updateGlass(fn) {
  tick();
  if (finished) return;
  fn();
  if (correction) {
    const check = judge(recipe, selected, garnish, technique);
    correction = check.correct ? '' : check.feedback;
    el('message').textContent = check.correct ? 'Ready to serve.' : 'Same order — ' + correction;
  }
  draw();
}

function drawNote() {
  const note = el('note');
  const wasPeeking = document.activeElement?.id === 'peek';
  note.replaceChildren();
  const add = (tag, value, parent = note, cls = '') => {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = value;
    parent.append(node);
    return node;
  };
  function entry(parent, label, complete, tag) {
    const row = add(tag, '', parent, correction && !complete ? 'entry needs-fix' : 'entry');
    const marker = add('span', complete ? '✓' : '□', row, 'mark');
    marker.setAttribute('aria-label', complete ? 'selected' : 'needed');
    row.append(label);
    return row;
  }
  add('h2', recipe.name);
  if (mode === 'easy' || peek) {
    add('h3', 'Ingredients');
    const list = add('ul', '');
    for (const id of recipe.ingredients) {
      const row = entry(list, names.get(id), selected.includes(id), 'li');
      add('small', shelves.get(id), row, 'shelf-hint');
    }
    add('h3', 'Garnish');
    entry(note, names.get(recipe.garnish), garnish === recipe.garnish, 'p');
    add('h3', 'Technique');
    entry(note, recipe.technique, technique === recipe.technique, 'p');
    if (correction) add('p', correction, note, 'correction');
  } else {
    add('p', 'Need the recipe? The shift clock keeps running while you look.', note, 'closed');
  }
  if (mode === 'rush') {
    const btn = add('button', peek ? 'Close notebook' : 'Peek at recipe', note, 'peek');
    btn.id = 'peek';
    btn.setAttribute('aria-expanded', peek);
    btn.onclick = () => updateGlass(() => { peek = !peek; });
    if (wasPeeking) btn.focus({preventScroll:true});
  }
}

function draw() {
  renderScene(el('scene'), { ingredients, garnishes, selected, garnish, customer, order:recipe.name, orderLine:recipe.orderLine,
    onIngredient: id => updateGlass(() => {
      selected = selected.includes(id) ? selected.filter(item => item !== id) : [...selected, id];
    }),
    onGarnish: id => updateGlass(() => { garnish = garnish === id ? null : id; })
  });
  el('score').textContent = String(score).padStart(2,'0');
  el('ticket').textContent = '#' + String(customer + 1).padStart(3,'0');
  for (const btn of techniqueButtons) btn.setAttribute('aria-pressed', technique === btn.textContent);
  el('glass').textContent = [...selected.map(id => names.get(id)), names.get(garnish), technique].filter(Boolean).join(' · ') || 'Choose bottles and a garnish from the bar.';
  const preview = document.querySelector('.drink-preview');
  preview.style.setProperty('--level', Math.min(82, selected.length * 24) + '%');
  if (preview.dataset.garnish !== (garnish || '')) {
    preview.dataset.garnish = garnish || '';
    preview.querySelector('i').innerHTML = garnish ? garnishArt(names.get(garnish)) : '';
  }
  drawNote();
}

function serve() {
  tick();
  if (finished) return;
  const answer = judge(recipe, selected, garnish, technique);
  if (!answer.correct && mode === 'easy') {
    correction = answer.feedback;
    el('message').textContent = 'Same order — ' + correction;
  } else {
    if (answer.correct) score++;
    el('message').textContent = recipe.name + ' — ' + (answer.correct ? '“Just what I ordered!”' : answer.feedback + ' No point this order.');
    recipe = pickOrder();
    customer++;
    emptyGlass();
    peek = false;
  }
  draw();
}

for (const btn of techniqueButtons) btn.onclick = () => updateGlass(() => { technique = btn.textContent; });
el('clear').onclick = () => updateGlass(() => { emptyGlass(); el('message').textContent = 'Glass cleared.'; });
el('serve').onclick = serve;
el('easy').onclick = () => { if (mode !== 'easy') start('easy'); };
el('rush').onclick = () => { if (mode !== 'rush') start('rush'); };
el('again').onclick = () => start('rush');
el('practice').onclick = () => start('easy');
el('summary').addEventListener('cancel', e => { e.preventDefault(); start('easy'); });
document.addEventListener('visibilitychange', tick);
start('easy');
