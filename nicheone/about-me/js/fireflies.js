(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const quantity = matchMedia('(pointer: coarse)').matches ? 8 : 15;
  const style = document.createElement('style');
  const fireflies = document.createDocumentFragment();
  const keyframes = [];

  function randomRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  for (let index = 0; index < quantity; index++) {
    const firefly = document.createElement('div');
    const animation = 'firefly-move-' + index;
    firefly.className = 'firefly';
    if (Math.random() < 0.3) firefly.classList.add('blue');
    firefly.setAttribute('aria-hidden', 'true');
    firefly.style.animationName = animation;
    firefly.style.setProperty('--drift-duration', randomRange(8, 18).toFixed(2) + 's');
    firefly.style.setProperty('--flash-duration', randomRange(5, 11).toFixed(2) + 's');
    firefly.style.setProperty('--flash-delay', randomRange(0.5, 8.5).toFixed(2) + 's');
    fireflies.appendChild(firefly);

    const steps = Math.floor(randomRange(16, 28));
    const frames = [];
    for (let step = 0; step <= steps; step++) {
      const percent = (step * 100 / steps).toFixed(2);
      const x = randomRange(-50, 50).toFixed(2);
      const y = randomRange(-50, 50).toFixed(2);
      const scale = randomRange(0.25, 1).toFixed(2);
      frames.push(`${percent}% { transform: translate(${x}vw, ${y}vh) scale(${scale}); }`);
    }
    keyframes.push(`@keyframes ${animation} { ${frames.join(' ')} }`);
  }

  style.textContent = keyframes.join('\n');
  document.head.appendChild(style);
  document.body.appendChild(fireflies);
})();
