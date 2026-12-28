// Turns the list in files.js into folders you can open side by side

// Give every file its full address.
folders.forEach(folder => {
    folder.files = folder.files.map(([file, caption]) => {
        const video = file.endsWith('.mp4');
        const picture = `photos/${folder.id}-${file.replace('.mp4', '.jpg')}`;
        const src = video ? `videos/${folder.id}-${file}` : picture;
        return { src, caption, video, cover: picture };
    });
});

const grid = document.getElementById('folders');
const desk = document.getElementById('desk');
const hint = document.getElementById('hint');
let open = [];          // ids of the open folders, left to right
const at = {};          // which photo each folder is showing

const find = id => folders.find(f => f.id === id);
const count = n => n === 1 ? '1 file' : n + ' files';

// Small helper: make('p', 'some-class', 'some text')
function make(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
}

// ---------- The folder cells ----------
folders.forEach(folder => {
    const cell = make('button', 'cell');
    cell.dataset.id = folder.id;
    const img = make('img');
    img.src = `photos/${folder.id}-${folder.cover}`;
    img.alt = '';
    const label = make('span', 'label');
    label.append(make('strong', '', folder.name), make('small'));
    cell.append(img, label);
    cell.addEventListener('click', () => toggle(folder.id));
    grid.append(cell);
});

function toggle(id) {
    const opening = !open.includes(id);
    open = opening ? [...open, id] : open.filter(o => o !== id);
    drawAll();
    if (opening) panelOf(id).scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

const panelOf = id => desk.querySelector(`[data-id="${id}"]`);

// ---------- Draw what is open ----------
function drawAll() {
    grid.classList.toggle('small', open.length > 0);
    [...grid.children].forEach(cell => {
        const isOpen = open.includes(cell.dataset.id);
        cell.classList.toggle('on', isOpen);
        cell.setAttribute('aria-expanded', isOpen);
        cell.querySelector('small').textContent = find(cell.dataset.id).note ? 'Notes' : count(find(cell.dataset.id).files.length);
    });
    // Remove closed panels, add new ones, leave the rest alone so videos keep playing
    [...desk.children].forEach(p => { if (!open.includes(p.dataset.id)) p.remove(); });
    open.forEach(id => { if (!panelOf(id)) desk.append(makePanel(id)); });
    desk.hidden = open.length === 0;
    hint.textContent = open.length === 0 ? 'Click a folder to open it.'
        : open.length === 1 ? 'Click another folder to put it side by side.'
        : 'Click a highlighted folder to close it.';
    // Keep the open folders in the address, so the link can be shared
    if (!document.getElementById('go-kart').hidden) history.replaceState(null, '', open.length ? '#open-' + open.join('-') : '#go-kart');
}

function makePanel(id) {
    const panel = make('section', 'panel');
    panel.dataset.id = id;
    panel.tabIndex = -1;
    panel.setAttribute('aria-label', find(id).name);
    panel.innerHTML = `
        <div class="top"><h3></h3><button class="close">Close</button></div>
        <div class="view"></div>
        <p class="caption"></p>
        <div class="tools">
            <button class="back">Previous</button><button class="next">Next</button>
            <a class="button" target="_blank" rel="noopener">Open in new tab</a>
        </div>
        <div class="strip"></div>`;
    panel.querySelector('h3').textContent = find(id).name;
    panel.querySelector('.close').onclick = () => toggle(id);
    panel.querySelector('.back').onclick = () => step(id, -1);
    panel.querySelector('.next').onclick = () => step(id, 1);
    if (find(id).note) {          // a text folder: swap the photo parts for the text
        panel.querySelectorAll('.view, .caption, .tools, .strip').forEach(el => el.remove());
        panel.append(showMarkdown(document.getElementById(find(id).note).textContent));
        return panel;
    }
    drawPanel(id, panel);
    return panel;
}

// Turns simple Markdown into page elements: ### headings, | tables |, **bold**, ==highlight== and plain lines
function showMarkdown(text) {
    const note = make('div', 'note');
    let table = null;
    const fill = (el, words) => {
        words.split(/(\*\*.+?\*\*|==.+?==)/).forEach(part => {
            if (/^\*\*.+\*\*$/.test(part)) el.append(make('strong', '', part.slice(2, -2)));
            else if (/^==.+==$/.test(part)) el.append(make('mark', '', part.slice(2, -2)));
            else el.append(part);
        });
        return el;
    };
    text.split('\n').map(line => line.trim()).forEach(line => {
        if (!line.startsWith('|')) table = null;
        if (!line) return;
        if (line.startsWith('#')) note.append(fill(make('h4'), line.replace(/^#+ */, '')));
        else if (line.startsWith('|')) {
            if (/^[|\s:-]+$/.test(line)) return;          // the |---|---| line
            const isHead = !table;
            if (isHead) { table = make('table'); note.append(table); }
            const row = make('tr');
            line.replace(/^\||\|$/g, '').split('|').forEach(c => row.append(fill(make(isHead ? 'th' : 'td'), c.trim())));
            table.append(row);
        }
        else note.append(fill(make('p'), line));
    });
    return note;
}

function step(id, by) {
    if (find(id).note) return;
    const total = find(id).files.length;
    at[id] = ((at[id] || 0) + by + total) % total;
    drawPanel(id);
}

function drawPanel(id, panel = panelOf(id)) {
    const files = find(id).files;
    const now = Math.min(at[id] || 0, files.length - 1);
    const file = files[now];

    const view = make(file.video ? 'video' : 'img');
    if (file.video) { view.controls = true; view.playsInline = true; if (file.cover) view.poster = file.cover; }
    else view.alt = file.caption;
    view.src = file.src;
    panel.querySelector('.view').replaceChildren(view);
    panel.querySelector('.caption').textContent = `${file.caption} (${now + 1} of ${files.length})`;
    panel.querySelector('.tools a').href = file.src;
    panel.querySelector('.back').disabled = panel.querySelector('.next').disabled = files.length < 2;

    const strip = panel.querySelector('.strip');
    strip.replaceChildren(...files.map((f, i) => {
        const thumb = make('button', (i === now ? 'on' : '') + (f.video ? ' video' : ''));
        thumb.setAttribute('aria-label', f.caption);
        if (f.cover) { const img = make('img'); img.src = f.cover; img.alt = ''; thumb.append(img); }
        thumb.onclick = () => { at[id] = i; drawPanel(id); };
        return thumb;
    }));
    const on = strip.children[now];
    strip.scrollLeft = on.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + on.offsetWidth / 2;
}

// Left and right arrow keys flip through the panel you last clicked in
document.addEventListener('keydown', e => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    const panel = document.activeElement.closest('.panel');
    if (!by || !panel || ['VIDEO', 'SELECT'].includes(e.target.tagName)) return;
    e.preventDefault();
    step(panel.dataset.id, by);
    panel.focus({ preventScroll: true });
});

// A link like index.html#open-steering-engine opens those two folders
function fromAddress() {
    return location.hash.startsWith('#open-') ? location.hash.slice(6).split('-').filter(find) : [];
}
