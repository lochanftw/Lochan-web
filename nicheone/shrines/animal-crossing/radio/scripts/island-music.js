function highlightWeatherButton() {
  const weatherButtons = document.getElementsByClassName('weather-button');

  // Keep highlighted the button of the selected weather
  for (var index = 0; index < weatherButtons.length; index++) {
    if (weatherButtons[index].id === `weather-${weather}`) {
      weatherButtons[index].className = 'weather-button active';
    } else {
      weatherButtons[index].className = 'weather-button';
    }
  }
}

function changeWeather (newWeather) {
  weather = newWeather;
  highlightWeatherButton();
  playMusic();
}

function calculateTime () {
  const numberTime = amPm === 'am' ? hour : hour + 12;
  return numberTime.toString().padStart(2, '0');
}

function changeClockDecor () {
  const isDay = (amPm === 'am' && hour >= 5) || (amPm === 'pm' && hour <= 4);

  // Change the clock icon
  const amPmIcon = document.getElementById('am-pm-icon');
  const iconName = isDay ? 'sun' : 'moon';
  amPmIcon.src = `/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/${iconName}-icon.png`;

  // Change the clock color
  const innerDecorBackground = document.getElementById('inner-decor-background');
  innerDecorBackground.className = `clock-${isDay ? 'am' : 'pm'}`;
}

function highlightAmPmButton() {
  const amPmButtons = document.getElementsByClassName('am-pm-button');

  // Keep highlighted the button of the selected AM/PM
  for (var index = 0; index < amPmButtons.length; index++) {
    if (amPmButtons[index].id === `button-${amPm}`) {
      amPmButtons[index].className = 'am-pm-button active';
    } else {
      amPmButtons[index].className = 'am-pm-button';
    }
  }
}

function changeAmPm (newAmPm) {
  amPm = newAmPm;
  time = calculateTime();
  highlightAmPmButton();
  changeClockDecor();
  playMusic();
}

function applyClockHands () {
  const hourHand = document.getElementById('hour-hand');
  hourHand.className = `hour-${hour}`;
}

function changeTime (newHour) {
  hour = newHour;
  time = calculateTime();
  applyClockHands();
  changeClockDecor();
  playMusic();
}
