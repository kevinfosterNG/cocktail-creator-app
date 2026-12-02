const scenes = new WeakMap();
let rackCount = 0;

const palette = [
  ["#75a58a", "#284c40"], ["#9dd0d4", "#446d7a"],
  ["#d5a050", "#885122"], ["#ce8b66", "#884932"],
  ["#b5c876", "#647548"], ["#cf899e", "#754457"],
  ["#e3bd71", "#98623a"], ["#97a5c8", "#4d5e82"]
];

function svg(viewBox, drawing) {
  return `<svg aria-hidden="true" focusable="false" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${drawing}</svg>`;
}

function bottleArt(i, name) {
  const shapes = [
    'M23 13h10v19c0 5 2 8 7 12 5 4 7 7 7 14v43q0 5-5 5H14q-5 0-5-5V58c0-7 2-10 7-14 5-4 7-7 7-12Z',
    'M23 14h10v23c0 3 1 6 6 8l6 3q3 1 3 6v48q0 4-4 4H12q-4 0-4-4V54q0-5 3-6l6-3c5-2 6-5 6-8Z',
    'M22 11h12v25l6 7c9 9 10 18 8 29l-4 30q0 4-5 4H17q-5 0-5-4L8 72c-2-11-1-20 8-29l6-7Z',
    'M23 13h10v28c0 5 9 8 12 12 3 3 4 9 4 13v34q0 6-6 6H13q-6 0-6-6V66c0-4 1-10 4-13 3-4 12-7 12-12Z',
    'M22 12h12v22c0 6 1 10 5 15l5 7q1 2 1 7v38q0 5-5 5H16q-5 0-5-5V63q0-5 1-7l5-7c4-5 5-9 5-15Z'
  ];
  const [light, dark] = palette[i % palette.length];
  const id = 'vh-bottle-' + i;
  const initial = name.charAt(0).replace(/[^a-z0-9]/gi, '') || 'V';
  const label = i % 3 === 0 ? 'M12 65l16-5 16 5v20l-16 6-16-6Z' : i % 3 === 1 ? 'M12 61h32v26H12Z' : 'M28 58c7 6 15 7 15 16 0 8-8 13-15 17-7-4-15-9-15-17 0-9 8-10 15-16Z';
  return svg('0 0 56 110', `<defs><linearGradient id="${id}"><stop stop-color="${dark}"/><stop offset=".22" stop-color="${light}"/><stop offset=".43" stop-color="${dark}"/><stop offset=".8" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
    <path d="${shapes[i % shapes.length]}" fill="url(#${id})" stroke="#32271e" stroke-width="2"/>
    <path d="M25 18v16m-7 15q-4 4-4 11v35" fill="none" stroke="#fff2bb" opacity=".52" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M14 100q14 4 28 0" fill="none" stroke="#241c17" opacity=".6" stroke-width="2"/>
    <rect x="21" y="7" width="14" height="11" rx="2" fill="${i%2?'#9a704c':'#b99b60'}" stroke="#32271e" stroke-width="1.6"/>
    <path d="M22 10h12m-12 4h12" stroke="#e2c383" stroke-width="1"/>
    <path d="M22 27h12v7H22Z" fill="#dfc28a"/><path d="M23 31h10" stroke="${dark}"/>
    <path d="${label}" fill="#ebd6ab" stroke="#725b3d" stroke-width="1.3"/>
    <path d="M20 67h16m-15 17h14" stroke="${dark}" stroke-width=".85"/>
    <text x="28" y="80.5" fill="${dark}" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="14">${initial}</text>`);
}

export function garnishArt(name) {
  const key = name.toLowerCase();
  let art;
  if (/cherr|berr/.test(key)) {
    art = '<path d="M19 27Q22 14 34 6c-3 9-1 16 3 24" fill="none" stroke="#a2ae6c" stroke-width="2.5"/><path d="M29 12q-10-1-12-7 9-2 12 7Z" fill="#7eaa67"/><path d="M18 23q-9-4-11 6-2 9 8 12 10 2 14-7 4-9-5-12Z" fill="#a02e45" stroke="#5d2b32"/><path d="M36 26q-8-4-11 4-3 8 6 12 9 3 14-4 5-10-3-13Z" fill="#ce4d55" stroke="#712e36"/><path d="M11 30q0-4 4-5m15 7q1-4 4-4" stroke="#f5bb9f" stroke-width="2.7" stroke-linecap="round" fill="none"/>';
  } else if (/olive/.test(key)) {
    art = '<path d="M5 41 48 8" stroke="#ebc68b" stroke-width="2.8"/><ellipse cx="25" cy="26" rx="17" ry="12" transform="rotate(-32 25 26)" fill="#879353" stroke="#505638" stroke-width="1.5"/><path d="M14 26q0-6 8-9" fill="none" stroke="#cbcf8a" stroke-width="3" stroke-linecap="round"/><ellipse cx="35" cy="20" rx="5.8" ry="4.7" transform="rotate(-32 35 20)" fill="#647243"/><ellipse cx="35" cy="20" rx="3.5" ry="2.8" transform="rotate(-32 35 20)" fill="#c76549"/><circle cx="47" cy="9" r="2.8" fill="#ddb56f"/>';
  } else if (/mint|basil|herb|rosemary/.test(key)) {
    art='<path d="M21 43q7-11 11-28" fill="none" stroke="#a0ba7c" stroke-width="2.6"/><path d="m26 32-7-1-1-2-5-1 1-2-5-3 1-2-4-5q15-3 20 16Z" fill="#6da780" stroke="#375848"/><path d="m28 26-1-7 2-1 1-5 2 1 3-5 2 1 4-5q6 15-13 21Z" fill="#9bbf81" stroke="#406e52"/><path d="M24 38q7-17 24-14l-4 4 1 2-5 2v2l-6 1v2Z" fill="#66a37c" stroke="#365f4b"/><path d="m11 19 13 11m6-7 8-11m-11 23 15-8" fill="none" stroke="#c9d59a" stroke-width="1.3"/>';
  } else if (/wheel/.test(key)) {
    art='<circle cx="27" cy="24" r="19" fill="#82984c" stroke="#493e27"/><circle cx="27" cy="24" r="16" fill="#bfd074" stroke="#edefb1" stroke-width="2"/><path d="m27 8 0 32m-16-16h32m-27-11 22 22m0-22L16 35" fill="none" stroke="#f0edac" stroke-width="1.8"/><circle cx="27" cy="24" r="2" fill="#efebac"/>';
  } else if (/twist/.test(key)) {
    art='<g transform="rotate(-18 27 24)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M35 5c-17-4-23 6-7 10 17 4 11 12-4 13-14 1-14 10-4 13" stroke="#8b6636" stroke-width="7"/><path d="M35 4c-17-4-23 6-7 10 17 4 11 12-4 13-14 1-14 10-4 13" stroke="#f5cd53" stroke-width="5.5"/><path d="M34 3c-10-2-15 0-15 3m16 13c1 3-3 5-11 6m-10 9c0 2 2 4 5 5" stroke="#fff3a5" stroke-width="1.7"/></g>';
  } else if (/peel/.test(key)) {
    const c = /orange/.test(key) ? '#ed993a' : '#e6c45c';
    art=`<path d="M9 36q-6-12 10-16t18-9q2-3-1-4 12 4 5 12-4 5-20 9-12 3-8 10Z" fill="${c}" stroke="#ac723d"/><path d="M12 37q-3-8 10-11t17-9" fill="none" stroke="#ffe3a3" stroke-width="2"/>`;
  } else {
    const lime=/lime/.test(key), orange=/orange/.test(key);
    const rind=lime?'#94ae62':orange?'#d97a34':'#d7ab46';
    art=`<g transform="rotate(-17 26 25)"><path d="M4 22a23 21 0 0 0 46 0Z" fill="${rind}" stroke="#493e27"/><path d="M8 23a19 16 0 0 0 38 0Z" fill="${lime?'#c4ce77':orange?'#ffbd66':'#f6da83'}" stroke="#f2df9e" stroke-width="1.6"/><path d="m27 23-13 9m13-9-5 15m5-15 6 15m-6-15 14 9" stroke="#f7e8ae" stroke-width="1.8"/></g>`;
  }
  return svg('0 0 54 46', art);
}

function guestArt(n) {
  const variant = Math.abs(n) % 4;
  const femme = variant % 2 === 0;
  const skin = ['#bd805e','#d7a688','#915f49','#c98c65'][variant];
  const shadow = ['#915737','#a87757','#694539','#955d46'][variant];
  const cloth = ['#536f62','#76544f','#925547','#445869'][variant];
  const hair = ['#382824','#483329','#252321','#55443a'][variant];
  return svg('0 0 180 225', `
    <g stroke-linejoin="round" stroke-linecap="round">
    ${femme ? `<path d="M50 118C27 93 32 48 50 34c7-16 28-23 48-17 31-4 53 25 52 55 13 29-5 54-27 61Z" fill="${hair}" stroke="#28221f" stroke-width="3"/>` : ''}
    <path d="M4 225q4-48 14-64c8-13 34-18 53-32l37-2c20 13 46 20 56 37q10 20 15 61Z" fill="${cloth}" stroke="#2b2523" stroke-width="3"/>
    <path d="M66 126q8-9 7-32l34-6q-4 26 6 42l-22 48Z" fill="${skin}" stroke="#382a24" stroke-width="2"/>
    <path d="M73 103q14 19 33 7l-1 12q-13 12-32 2Z" fill="${shadow}"/>
    <path d="M52 56q0-32 34-36 41-4 46 34l-4 24q7-4 8 1 2 12-10 17-6 22-22 30-10 6-20 0-20-11-27-31-9-1-12-15-1-8 7-5Z" fill="${skin}" stroke="#392b25" stroke-width="2.6"/>
    <path d="M54 76q4 3 7 2m61 3q6-4 7-1" fill="none" stroke="${shadow}" stroke-width="2"/>
    ${femme ? `<path d="M47 80q-8-24 2-40 17-30 50-21 26 1 35 27 4 16-4 31l-6 7-3-22c-13-2-22-12-29-20-8 15-21 22-34 22l-2 18Z" fill="${hair}"/><path d="M44 54q12-28 43-30m-34 30q15-19 32-22m17 0q18 6 24 23" stroke="#b08869" opacity=".45" fill="none" stroke-width="2"/><path d="M46 51q23-27 56-22" fill="none" stroke="#b49765" stroke-width="3"/><g fill="#d8b579"><path d="m49 47 4-6 5 6-5 6Z"/><circle cx="50" cy="94" r="4"/><circle cx="128" cy="94" r="4"/></g>` :
    `<path d="M48 77q-6-24 4-39 14-23 39-18 28-6 40 18 8 18-1 39l-7 3-2-23q-2-13-12-16-18 15-46 12l-6 23Z" fill="${hair}"/><path d="M57 46q28 0 47-18m-42 12q20-2 30-10" fill="none" stroke="#aa8871" opacity=".55" stroke-width="2"/>`}
    <path d="M63 72q8-5 17 0m18-1q9-6 17-1" fill="none" stroke="${hair}" stroke-width="3.5"/>
    <path d="M64 81q8-7 16 0-9 5-16 0Zm34-1q8-7 16-1-7 6-16 1Z" fill="#ecd9bd"/>
    <g fill="#302723"><ellipse cx="72" cy="80" rx="2.7" ry="3"/><ellipse cx="105" cy="79" rx="2.7" ry="3"/></g>
    <path d="M63 80q9-7 17 0m18-1q9-7 17-1" fill="none" stroke="#392925" stroke-width="1.8"/>
    <path d="M89 80q-2 8-5 14 4 3 9 0" fill="none" stroke="${shadow}" stroke-width="2"/>
    ${femme ? '<path d="M78 104q5-3 9-2 4-2 11 0-7 11-20 2Z" fill="#963d3e"/><path d="M80 104q8 1 16-1" stroke="#693533" fill="none"/>' : '<path d="M75 102q7-8 13-5 6-4 16 3-8 1-15-1-7 5-14 3Z" fill="'+hair+'"/><path d="M82 108q7 3 15-1" fill="none" stroke="#724c40" stroke-width="1.8"/>'}
    ${femme ? '<path d="m64 132 22 50 30-51-13 60-20 25-21-49Z" fill="#273a34"/><path d="M67 134q7 34 19 40 16-5 26-40" fill="none" stroke="#d8bd88" stroke-width="2.6" stroke-dasharray="1 3"/><path d="m119 142 4 6 7 1-5 4 1 6-7-3-6 2 2-6-4-5 7-1Z" fill="#dfbf80"/>' : '<path d="m68 128 19 12 21-14 5 12-20 64-26-61Z" fill="#dccdb1"/><path d="m77 142 10 3 13-6-2 10-9 2-10-1Z" fill="#362d2b"/><path d="m62 133 26 69-39-46 8-3-8-8Zm53-3-25 73 40-51-9-3 6-8Z" fill="#ffffff" opacity=".13"/>'}
    <path d="M20 218q4-27 12-41m115 42q-4-26-9-35" fill="none" stroke="#2e302b" opacity=".6" stroke-width="2.5"/>
    </g>`);
}

function lampArt() {
  return svg('0 0 120 91', '<path d="M59 0v44m3-44v44" stroke="#95805b" stroke-width="1.6"/><path d="M53 42q6-7 13 0l3 7H50Z" fill="#92754c"/><path d="M15 68q8-20 40-23h9q33 4 41 23l-7 7H23Z" fill="#8a6341" stroke="#624a33" stroke-width="2"/><path d="M20 68q18-18 39-20-10 9-12 20Zm32 0q2-15 8-20 6 6 8 20Zm21 0q-3-13-10-20 22 5 36 20Z" fill="#d7b37a"/><ellipse cx="60" cy="71" rx="42" ry="5" fill="#f7d892"/><ellipse cx="60" cy="73" rx="9" ry="6" fill="#fff1c3"/>');
}

function addShelves(rack, ingredients, addBottle) {
  const groups = new Map();
  ingredients.forEach((item, index) => {
    const category = item.category || 'Bottles';
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push({ item, index });
  });

  const sections = [];
  for (const [category, entries] of groups) {
    for (let offset = 0; offset < entries.length; offset += 10) {
      const name = entries.length <= 10 ? category : `${category} ${1 + offset / 10}`;
      sections.push({ name, entries: entries.slice(offset, offset + 10) });
    }
  }

  const multiple = sections.length > 1;
  const crown = rack.querySelector('.vh-rack-crown');
  const rackId = 'vh-rack-' + (++rackCount);
  let current;
  if (multiple) {
    crown.replaceChildren();
    crown.className = 'vh-tabs';
    crown.removeAttribute('aria-hidden');
    crown.setAttribute('role', 'tablist');
    crown.setAttribute('aria-label', 'Bottle categories');
  }
  function activate(section) {
    if (current) {
      current.panel.hidden = true;
      current.tab.tabIndex = -1;
      current.tab.setAttribute('aria-selected', 'false');
    }
    section.panel.hidden = false;
    section.tab.tabIndex = 0;
    section.tab.setAttribute('aria-selected', 'true');
    current = section;
  }
  sections.forEach((section, i) => {
    const panel = document.createElement('div');
    panel.className = 'vh-shelves';
    section.panel = panel;
    rack.append(panel);
    if (multiple) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.id = rackId + '-tab-' + i;
      tab.dataset.category = section.name;
      tab.textContent = section.name;
      tab.setAttribute('role', 'tab');
      tab.tabIndex = -1;
      tab.setAttribute('aria-selected', 'false');
      panel.id = rackId + '-shelves-' + i;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.hidden = true;
      tab.setAttribute('aria-controls', panel.id);
      section.tab = tab;
      tab.addEventListener('click', () => activate(section));
      tab.addEventListener('keydown', event => {
        const targets = { ArrowLeft: (i + sections.length - 1) % sections.length,
          ArrowRight: (i + 1) % sections.length, Home: 0, End: sections.length - 1 };
        if (!Object.hasOwn(targets, event.key)) return;
        event.preventDefault();
        const destination = sections[targets[event.key]];
        activate(destination);
        destination.tab.focus();
      });
      crown.append(tab);
    }
    const split = Math.ceil(section.entries.length / 2);
    [section.entries.slice(0, split), section.entries.slice(split)].forEach(row => {
      const shelf = document.createElement('div');
      shelf.className = 'vh-shelf';
      panel.append(shelf);
      row.forEach(({ item, index }) => addBottle(shelf, item, index));
    });
  });
  if (multiple) activate(sections[0]);
}

function buildScene(root, state) {
  root.classList.add('vh-scene');
  root.innerHTML = `<div class="vh-room">
    <div class="vh-wall" aria-hidden="true"></div>
    <div class="vh-rack" role="group" aria-label="Ingredient bottles"><div class="vh-rack-crown" aria-hidden="true"><i></i><b>✦</b><i></i></div></div>
    <div class="vh-booth"><div class="vh-light">${lampArt()}</div><div class="vh-order"><span></span></div><div class="vh-guest"></div></div>
    </div><div class="vh-counter"><div class="vh-rail" role="group" aria-label="Bartop garnishes"></div></div>`;
  const rack = root.querySelector('.vh-rack');
  const rail = root.querySelector('.vh-rail');
  rail.classList.toggle('vh-rail-expanded', state.garnishes.length > 4);
  const bottles = new Map();
  const garnishes = new Map();
  const scene = { bottles, garnishes, guest: root.querySelector('.vh-guest'), bubble: root.querySelector('.vh-order span'), customer: undefined, state };
  function addControl(container, item, index, isBottle) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = isBottle ? 'vh-bottle' : 'vh-garnish';
    btn.dataset[isBottle ? 'ingredient' : 'garnish'] = item.id;
    btn.setAttribute('aria-label', item.name);
    btn.innerHTML = (isBottle ? bottleArt(index, item.name) : garnishArt(item.name)) + '<span></span>';
    btn.lastElementChild.textContent = item.name;
    btn.addEventListener('click', () => {
      if (isBottle) scene.state.onIngredient(item.id);
      else scene.state.onGarnish(item.id);
    });
    container.append(btn);
    (isBottle ? bottles : garnishes).set(item.id, btn);
  }
  addShelves(rack, state.ingredients, (shelf, item, index) => addControl(shelf, item, index, true));
  state.garnishes.forEach((item, i) => addControl(rail, item, i, false));
  scene.catalog = catalogKey(state);
  scenes.set(root, scene);
  return scene;
}

function catalogKey({ingredients, garnishes}) {
  return JSON.stringify([ingredients, garnishes]);
}

export function renderScene(root, state) {
  let scene = scenes.get(root);
  if (!scene || scene.catalog !== catalogKey(state)) scene = buildScene(root, state);
  scene.state = state;
  for (const [id, btn] of scene.bottles) btn.setAttribute('aria-pressed', String(state.selected.includes(id)));
  for (const [id, btn] of scene.garnishes) btn.setAttribute('aria-pressed', String(state.garnish === id));
  if (scene.customer !== state.customer) {
    scene.guest.innerHTML = guestArt(state.customer);
    scene.customer = state.customer;
  }
  const article = /^[aeiou]/i.test(state.order) ? 'An' : 'A';
  scene.bubble.parentElement.classList.toggle('vh-order-detail', Boolean(state.orderLine));
  scene.bubble.textContent = state.orderLine || (state.order ? `${article} ${state.order}, please.` : '');
}
