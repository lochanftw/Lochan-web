
// Shows/hides the image viewer
function toggleImageViewer (src, shouldOpen) {
  console.log('calling toggle');
  // Get UI elements of the viewer
  const imageViewer = document.getElementById('image-viewer');
  const imageViewed = document.getElementById('image-viewed');

  // Put the data in the UI
  imageViewed.src = src;
  
  // Show/hide the viewer
  imageViewer.style.display = shouldOpen ? 'flex' : 'none';
}