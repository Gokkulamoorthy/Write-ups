const search = document.querySelector('#search');
if (search) {
  const groups = document.querySelectorAll('#archive .collection');
  const matches = document.querySelector('#matches');
  function filterRooms() {
    const term = search.value.trim().toLowerCase();
    let visible = 0;
    for (const group of groups) {
      const platform = group.querySelector('h2').textContent;
      const entries = Array.from(group.querySelectorAll('[data-entry]'));
      for (const entry of entries) {
        const text = [platform, entry.textContent, entry.dataset.entry].join(' ');
        entry.hidden = !text.toLowerCase().includes(term);
        if (!entry.hidden) visible++;
      }
      group.hidden = entries.every(entry => entry.hidden);
    }
    matches.textContent = term ? visible + (visible === 1 ? ' matching room' : ' matching rooms') : '';
  }
  search.addEventListener('input', filterRooms);
  filterRooms();
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function setupContents(article, toc) {
  const menu = element('details', 'room-index');
  const label = element('summary', '', 'On this page');
  if (toc.previousElementSibling?.textContent.trim() === label.textContent)
    toc.previousElementSibling.remove();
  toc.before(menu);
  const marker = document.createComment('compact contents');
  menu.before(marker);
  menu.append(label, toc);
  const wide = matchMedia('(min-width: 1080px)');
  function place() {
    if (wide.matches) article.after(menu);
    else marker.after(menu);
    menu.open = wide.matches;
    article.parentElement.classList.toggle('indexed', wide.matches);
  }
  place();
  wide.addEventListener('change', place);
  const links = Array.from(toc.querySelectorAll('a[href^="#"]'));
  const pairs = links.map(a => [a, document.getElementById(decodeURIComponent(a.hash.slice(1)))])
    .filter(([,target]) => target);
  let active;
  function highlight() {
    let current;
    for (const [link, target] of pairs) {
      if (target.getBoundingClientRect().top > 90) break;
      current = link;
    }
    if (active === current) return;
    active?.removeAttribute('aria-current');
    active = current;
    if (!active) return;
    active.setAttribute('aria-current', 'location');
    if (wide.matches && menu.open) {
      const item = active.getBoundingClientRect(), bounds = menu.getBoundingClientRect();
      if (item.bottom > bounds.bottom || item.top < bounds.top + 48)
        menu.scrollTop += item.top - bounds.top - bounds.height / 2;
    }
  }
  toc.addEventListener('click', event => {
    if (!wide.matches && event.target.closest('a')) menu.open = false;
  });
  window.addEventListener('scroll', highlight, {passive:true});
  window.addEventListener('resize', highlight);
  highlight();
}

const article = document.querySelector('.room article');
const contents = article?.querySelector('.toc');
if (contents) setupContents(article, contents);

for (const table of document.querySelectorAll('.room article table')) {
  const box = element('div', 'table-wrap');
  table.before(box);
  box.append(table);
  box.tabIndex = 0;
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Data table');
}

document.querySelectorAll('.room article pre').forEach((pre, index) => {
  const text = pre.textContent;
  const panel = element('div', 'transcript');
  const bar = element('div', 'terminal-bar');
  const title = 'Terminal ' + String(index + 1).padStart(2, '0');
  const button = element('button', '', 'Copy');
  button.type = 'button';
  button.setAttribute('aria-label', 'Copy ' + title);
  const status = element('span', 'copy-status');
  status.setAttribute('role', 'status');
  bar.append(element('span', 'terminal-title', title), status, button);
  const scroll = element('div', 'terminal-scroll');
  scroll.tabIndex = 0;
  scroll.setAttribute('role', 'region');
  scroll.setAttribute('aria-label', title);
  const numbers = element('span', 'line-numbers');
  numbers.setAttribute('aria-hidden', 'true');
  numbers.textContent = text.replace(/\n$/, '').split('\n').map((_, i) => i + 1).join('\n');
  pre.before(panel);
  panel.append(bar, scroll);
  scroll.append(numbers, pre);
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Selected for copying';
    }
    timer = setTimeout(() => status.textContent = '', 2400);
  });
});

for (const image of document.querySelectorAll('.room article img')) {
  image.loading = 'lazy';
  if (image.closest('a,figure')) continue;
  const parent = image.parentElement;
  const figure = element('figure', 'room-shot');
  const link = element('a', '');
  link.href = image.src;
  link.title = 'View full image';
  if (parent.matches('p') && parent.childElementCount === 1 && !parent.textContent.trim()) {
    if (parent.id) figure.id = parent.id;
    parent.replaceWith(figure);
  } else image.before(figure);
  link.append(image);
  figure.append(link, element('figcaption', '', image.alt));
}
