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

for (const block of document.querySelectorAll('article pre, article table')) {
  const box = document.createElement('div');
  box.className = 'table-wrap';
  block.before(box);
  box.append(block);
  box.tabIndex = 0;
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', block.tagName === 'PRE' ? 'Terminal transcript' : 'Data table');
}

for (const image of document.querySelectorAll('article img')) {
  image.loading = 'lazy';
  if (image.closest('a')) continue;
  const link = document.createElement('a');
  link.href = image.src;
  link.title = 'View full image';
  image.before(link);
  link.append(image);
}
