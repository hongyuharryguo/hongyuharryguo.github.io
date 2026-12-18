(() => {
  const rows = [...document.querySelectorAll('#pub-list .publication')];
  const filters = [...document.querySelectorAll('.filter')];
  const search = document.getElementById('search');
  const year = document.getElementById('year');
  const count = document.getElementById('count');
  const empty = document.getElementById('empty');
  const more = document.getElementById('more');
  const list = document.getElementById('pub-list');
  let active = 'All', limit = 12;
  function update(reset = false) {
    if (reset) limit = 12;
    const q = search.value.trim().toLowerCase();
    let matching = 0;
    for (const item of rows) {
      const ok = (active === 'All' || item.dataset.category.split('|').includes(active))
        && (year.value === 'all' || item.dataset.year === year.value)
        && (!q || q.split(/\s+/).every(term => item.textContent.toLowerCase().includes(term)));
      if (ok) matching++;
      item.hidden = !(ok && matching <= limit);
    }
    count.textContent = matching === 0 ? '0 records' : 'Showing ' + Math.min(limit,matching) + ' of ' + matching + ' records';
    more.hidden = matching <= limit;
    more.textContent = 'Show more publications (' + Math.max(matching-limit, 0) + ' remaining)';
    empty.hidden = matching !== 0;
    list.hidden = matching === 0;
    filters.forEach(b => {
      b.classList.toggle('active', b.dataset.filter === active);
      b.setAttribute('aria-pressed', b.dataset.filter === active ? 'true' : 'false');
    });
  }
  filters.forEach(b => b.addEventListener('click', () => { active=b.dataset.filter; update(true); }));
  search.addEventListener('input', () => update(true));
  year.addEventListener('change', () => update(true));
  document.getElementById('reset').addEventListener('click', () => {
    active='All'; search.value=''; year.value='all'; update(true);
  });
  more.addEventListener('click', () => { limit += 12; update(); });
  update();
})();
