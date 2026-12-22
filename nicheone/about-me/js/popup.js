document.addEventListener("DOMContentLoaded", function () {
  let minesweeperLoad;

  function loadMinesweeper() {
    if (minesweeperLoad) return;
    const area = document.getElementById('play_area');
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.textContent = 'Loading Minesweeper…';
    area.append(status);
    const scripts = ['rocket.12.06.js', 'seedrandom.js', 'minesweeper.js?v=on-demand', 'tile.js', 'face.js', 'grid.js', 'ssd.js'];
    minesweeperLoad = Promise.all(scripts.map(filename => new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.async = false;
      script.src = area.dataset.scriptRoot + filename;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    }))).then(() => {
      status.remove();
      window.initMinesweeper();
    }).catch(() => {
      status.textContent = 'Minesweeper could not load.';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = 'Reload page';
      retry.addEventListener('click', () => location.reload());
      status.append(' ', retry);
      area.append(status);
    });
  }

  function setupPopup(clickSelector, popupId, onOpen) {
    const clickableDiv = document.querySelector(clickSelector);
    const popup = document.getElementById(popupId);
    if (!clickableDiv || !popup) return;
    const closeBtn = popup.querySelector('.close-btn');
    const dragBar = popup.querySelector('.bar');

    if (!closeBtn || !dragBar) return;

    clickableDiv.addEventListener('click', () => {
      popup.style.display = 'block';
      onOpen?.();
      if (popupId === 'popup3' && matchMedia('(max-width: 600px), (pointer: coarse)').matches) {
        popup.style.removeProperty('top');
        popup.style.removeProperty('left');
        return;
      }

      const popupWidth = popup.offsetWidth;
      const popupHeight = popup.offsetHeight;
      const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const margin = 10;

      const maxLeft = scrollLeft + viewportWidth - popupWidth - margin;
      const maxTop = scrollTop + viewportHeight - popupHeight - margin;
      const minLeft = scrollLeft + margin;
      const minTop = scrollTop + margin;

      const finalLeft = maxLeft < minLeft ? minLeft : (minLeft + Math.floor(Math.random() * (maxLeft - minLeft)));
      const finalTop = maxTop < minTop ? minTop : (minTop + Math.floor(Math.random() * (maxTop - minTop)));

      popup.style.left = finalLeft + 'px';
      popup.style.top = finalTop + 'px';
    });

    closeBtn.addEventListener('click', () => {
      popup.style.display = 'none';
    });

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

dragBar.addEventListener('mousedown', (e) => {
  if (e.target.closest('button')) return;

  isDragging = true;
  offsetX = e.clientX - popup.offsetLeft;
  offsetY = e.clientY - popup.offsetTop;
  document.body.classList.add('noselect');
  e.preventDefault();
});

    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        let newLeft = e.clientX - offsetX;
        let newTop = e.clientY - offsetY;
        popup.style.left = newLeft + 'px';
        popup.style.top = newTop + 'px';
      }
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        document.body.classList.remove('noselect');
      }
    });
  }

  setupPopup('div.four', 'popup3', loadMinesweeper);
  setupPopup('div.five', 'popup4');
  setupPopup('div.seven', 'popup5');
  setupPopup('div.eight', 'popup6');

  // folder toggle
  const folders = document.querySelectorAll(".folder");

  folders.forEach(folder => {
    folder.addEventListener("click", (e) => {
      if (
        e.target.closest('.contents iframe') || 
        e.target.closest('.yt-embed') || 
        e.target.closest('button')
      ) return;

      if (e.target.closest('.contents')) return;

      const isOpen = folder.classList.contains("open");

      folders.forEach(f => {
        f.classList.remove("open");
        f.querySelector(".contents").style.display = "none";
        f.style.display = "block";
      });

      if (!isOpen) {
        folders.forEach(f => {
          if (f !== folder) f.style.display = "none";
        });
        folder.classList.add("open");
        folder.querySelector(".contents").style.display = "block";
      }
    });
  });
});
