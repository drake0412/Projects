// Project tabs: click one to open it. Click it again, or Close, to go back to your text

const tabs = document.querySelectorAll('.tabs button');
const previews = document.querySelectorAll('.preview');
const intro = document.querySelector('.intro');
const closeButton = document.getElementById('close-project');
let showing = null;          // which project is open, or null for none

function showProject(id) {
    showing = id;
    intro.hidden = id !== null;
    closeButton.hidden = id === null;
    tabs.forEach(t => {
        t.classList.toggle('on', t.dataset.id === id);
        t.setAttribute('aria-expanded', t.dataset.id === id);
    });
    previews.forEach(p => {
        p.hidden = p.dataset.id !== id;
        if (p.hidden) p.querySelectorAll('video').forEach(v => v.pause());
    });
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => showProject(showing === tab.dataset.id ? null : tab.dataset.id));
});
closeButton.addEventListener('click', () => showProject(null));
showProject(null);

// HUSL: hover or click a small picture to switch between the website and the drone
const huslViews = document.querySelectorAll('#husl-views .screen');
const huslPicks = document.querySelectorAll('#husl-views button');
huslPicks.forEach((button, i) => {
    const pick = () => {
        huslViews.forEach((view, n) => { view.hidden = n !== i; });
        huslPicks.forEach(b => b.classList.toggle('on', b === button));
    };
    button.addEventListener('click', pick);
    button.addEventListener('mouseenter', pick);
});

// HART and Apprenticeship: hover or click a small picture to make it the big one
document.querySelectorAll('.wide-picks').forEach(gallery => {
    const photo = gallery.querySelector('img.big');
    const video = gallery.querySelector('video.big');      // only Apprenticeship has one
    const label = gallery.querySelector('figcaption');
    const thumbs = gallery.querySelectorAll('.picks button');

    thumbs.forEach(thumb => {
        const small = thumb.querySelector('img');
        const pick = () => {
            if (thumb.classList.contains('on')) return;
            thumbs.forEach(t => t.classList.toggle('on', t === thumb));
            label.textContent = small.alt;
            if (thumb.dataset.link) {          // some photos have a link after their label
                const link = make('a', '', thumb.dataset.linkText);
                link.href = thumb.dataset.link;
                link.target = '_blank';
                link.rel = 'noopener';
                label.append(link);
            }
            const file = thumb.dataset.video;
            if (video) {
                video.pause();
                video.hidden = !file;
                if (file) { video.poster = small.src; video.src = file; }
            }
            photo.hidden = !!file;
            if (!file) { photo.src = small.src; photo.alt = small.alt; }
        };
        thumb.addEventListener('click', () => {
            pick();
            label.parentElement.scrollIntoView({ block: 'nearest' });   // on phones, keep the big photo in view
        });
        // Hovering won't cut off a video that is playing
        thumb.addEventListener('mouseenter', () => { if (!video || video.paused) pick(); });
    });
});

// The go-kart preview: one cell per folder from files.js. Hover to flip through its photos
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

folders.forEach(folder => {
    const link = make('a');
    const img = make('img');
    const first = `photos/${folder.id}-${folder.cover}`;
    let timer;
    link.href = '#open-' + folder.id;
    img.src = first;
    img.alt = '';
    link.append(img, make('span', '', folder.name));

    link.addEventListener('mouseenter', () => {
        const covers = folder.files.map(f => f.cover).filter(Boolean);
        let n = Math.max(covers.indexOf(first), 0);
        if (calm || covers.length < 2) return;
        timer = setInterval(() => { n = (n + 1) % covers.length; img.src = covers[n]; }, 800);
    });
    link.addEventListener('mouseleave', () => { clearInterval(timer); img.src = first; });
    link.addEventListener('click', () => clearInterval(timer));
    document.getElementById('peek').append(link);
});
