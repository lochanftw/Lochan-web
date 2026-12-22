const mobileNav = document.querySelector('.navmob');
let openButton = null;

function closeMobileMenu() {
  if (!openButton) return;
  openButton.setAttribute('aria-expanded', 'false');
  document.getElementById(openButton.getAttribute('aria-controls')).hidden = true;
  openButton = null;
}

mobileNav.addEventListener('click', event => {
  const button = event.target.closest('button[aria-controls]');
  if (!button) return;
  const wasOpen = button === openButton;
  closeMobileMenu();
  if (!wasOpen) {
    openButton = button;
    button.setAttribute('aria-expanded', 'true');
    document.getElementById(button.getAttribute('aria-controls')).hidden = false;
  }
});

document.addEventListener('click', event => {
  if (!mobileNav.contains(event.target)) closeMobileMenu();
});

mobileNav.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !openButton) return;
  openButton.focus();
  closeMobileMenu();
});
