function initGameExhibition (config) {
  const grid = document.getElementById('gallery-snapshots');
  const dialog = document.getElementById('image-viewer');
  const imgEl = document.getElementById('ex-viewed-img');
  const titleEl = document.getElementById('ex-viewed-title');
  const descEl = document.getElementById('ex-viewed-desc');
  const counterEl = document.getElementById('ex-viewed-counter');
  const stripEl = document.getElementById('ex-strip');
  if (!grid || !config?.shots?.length) return;

  let activeIndex = 0;

  function renderViewer () {
    const item = config.shots[activeIndex];
    if (!item) return;
    imgEl.src = item.src;
    imgEl.alt = item.title;
    titleEl.innerText = item.title;
    descEl.innerText = item.desc;
    counterEl.innerText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(config.shots.length).padStart(2, '0')}`;
    stripEl.querySelectorAll('.ex-strip-btn').forEach((b, idx) => {
      b.classList.toggle('active', idx === activeIndex);
    });
  }

  function openViewer (idx) {
    activeIndex = idx;
    renderViewer();
    if (!dialog.open) dialog.showModal();
  }

  function closeViewer () {
    if (dialog.open) dialog.close();
  }

  function stepViewer (delta) {
    activeIndex = (activeIndex + delta + config.shots.length) % config.shots.length;
    renderViewer();
  }

  // Build snapshot cards
  config.shots.forEach((shot, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `snapshot-card${idx === 0 ? ' snapshot-card--hero' : idx === 1 ? ' snapshot-card--tall' : ''}`;
    card.innerHTML = `
      <div class="snapshot-thumb-wrap">
        <img src="${shot.src}" alt="${shot.title}" loading="${idx < 3 ? 'eager' : 'lazy'}" decoding="async" />
      </div>
      <div class="snapshot-caption-bar">
        <p class="snapshot-title">${shot.title}</p>
        <span class="snapshot-num">#${String(idx + 1).padStart(2, '0')}</span>
      </div>
    `;
    card.addEventListener('click', () => openViewer(idx));
    grid.appendChild(card);

    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'ex-strip-btn';
    const preview = new Image();
    preview.loading = 'lazy';
    preview.decoding = 'async';
    preview.alt = shot.title;
    preview.src = shot.src;
    thumb.appendChild(preview);
    thumb.addEventListener('click', () => openViewer(idx));
    stripEl.appendChild(thumb);
  });

  document.getElementById('ex-close-btn')?.addEventListener('click', closeViewer);
  document.getElementById('ex-prev-btn')?.addEventListener('click', () => stepViewer(-1));
  document.getElementById('ex-next-btn')?.addEventListener('click', () => stepViewer(1));
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeViewer();
  });

  document.addEventListener('keydown', (e) => {
    if (!dialog.hasAttribute('open')) return;
    if (e.key === 'Escape') closeViewer();
    else if (e.key === 'ArrowRight') stepViewer(1);
    else if (e.key === 'ArrowLeft') stepViewer(-1);
  });
}

