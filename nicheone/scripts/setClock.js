// Sets a clock's time based on the user's browser
function setClock() {
  const currentDate = new Date();
  const hours = currentDate.getHours();
  const minutes = currentDate.getMinutes();

  const hoursText = document.getElementById('hours-text');
  hoursText.innerText = String(hours).padStart(2, '0');
  const minutesText = document.getElementById('minutes-text');
  minutesText.innerText = String(minutes).padStart(2, '0');
}