export function fitGameCanvas(canvas, context, width, height) {
  const displayedWidth = canvas.getBoundingClientRect().width;
  // Keep a full logical buffer and limit the extra fill cost on dense screens.
  const density = Math.min(window.devicePixelRatio || 1, 2.5);
  const scale = Math.max(1, displayedWidth / width * density);
  const bufferWidth = Math.round(width * scale);
  const bufferHeight = Math.round(height * scale);

  if (canvas.width === bufferWidth && canvas.height === bufferHeight) return false;

  canvas.width = bufferWidth;
  canvas.height = bufferHeight;
  context.setTransform(bufferWidth / width, 0, 0, bufferHeight / height, 0, 0);
  return true;
}
