function showPlayButton () {
  const playButton = document.getElementById('control-play');
  const pauseButton = document.getElementById('control-pause');
  playButton.style.display = 'flex';
  pauseButton.style.display = 'none';
}

function showPauseButton () {
  const playButton = document.getElementById('control-play');
  const pauseButton = document.getElementById('control-pause');
  playButton.style.display = 'none';
  pauseButton.style.display = 'flex';
}

function playPauseTrack () {
  if (!trackPlaying || trackPlaying.error) {
    playMusic(); // First time, initialize everything
  } else {
    if (!trackPlaying.paused) {
      trackPlaying.pause(); // It was playing, so pause
      showPlayButton();
    } else {
      startTrack(trackPlaying);
    }
  }
}

function stopTrack () {
  if (trackPlaying) {
    trackPlaying.pause();
    trackPlaying.currentTime = 0;
    showPlayButton();
  }
}

function playPrevTrack () {
  if (playMode === 'randomize') {
    randomizeTrack();
  } else {
    switch (musicType) {
      case 'island':
        if (hour > 0) {
          hour = hour - 1;
        } else {
          hour = 11;

          if (amPm === 'pm') {
            amPm = 'am';
          } else {
            amPm = 'pm';
            weather = weather === 'snowy' ? 'rainy' : weather === 'rainy' ? 'sunny' : 'snowy';
          }
        }
        time = calculateTime();
        break;
      case 'album':
        const currentAlbumIndex = ALBUM_NAMES.indexOf(album);

        if (currentAlbumIndex > 0) {
          album = ALBUM_NAMES[currentAlbumIndex - 1];
        } else {
          album = ALBUM_NAMES[ALBUM_NAMES.length - 1];
          variant = variant === 'music-box' ? 'instrumental' : variant === 'instrumental' ? 'vocals' : 'music-box';
        }
        trackPlayingUrl = ALBUM_MUSIC[variant][album];
        break;
    }
  }

  initMusicUI();
  playMusic();
}

function playNextTrack () {
  if (playMode === 'randomize') {
    randomizeTrack();
  } else {
    switch (musicType) {
      case 'island':
        if (hour < 11) {
          hour = hour + 1;
        } else {
          hour = 0;

          if (amPm === 'am') {
            amPm = 'pm';
          } else {
            amPm = 'am';
            weather = weather === 'sunny' ? 'rainy' : weather === 'rainy' ? 'snowy' : 'sunny';
          }
        }
        time = calculateTime();
        break;
      case 'album':
        const currentAlbumIndex = ALBUM_NAMES.indexOf(album);

        if (currentAlbumIndex < ALBUM_NAMES.length - 1) {
          album = ALBUM_NAMES[currentAlbumIndex + 1];
        } else {
          album = ALBUM_NAMES[0];
          variant = variant === 'vocals' ? 'instrumental' : variant === 'instrumental' ? 'music-box' : 'vocals';
        }
        trackPlayingUrl = ALBUM_MUSIC[variant][album];
        break;
    }
  }

  initMusicUI();
  playMusic();
}


function handleLooping (shouldAddListener) {
  if (!trackPlaying) return;
  if (shouldAddListener) {
    trackPlaying.addEventListener('ended', playNextTrack);
  } else {
    trackPlaying.removeEventListener('ended', playNextTrack);
  }
}

function randomizeTrack () {
  switch (musicType) {
    case 'island':
      const randomWeather = WEATHERS[Math.floor(Math.random() * WEATHERS.length)];
      const randomAmPm = AM_PM[Math.floor(Math.random() * AM_PM.length)];
      const randomHour = Math.floor(Math.random() * 12);

      weather = randomWeather;
      amPm = randomAmPm;
      hour = randomHour;
      time = calculateTime();
      break;
    case 'album':
      const randomVariant = VARIANTS[Math.floor(Math.random() * VARIANTS.length)];
      const randomAlbum = ALBUM_NAMES[Math.floor(Math.random() * ALBUM_NAMES.length)];

      variant = randomVariant;
      album = randomAlbum;
      break;
  }
}

function highlightPlayModeButton() {
  const playModeButtons = document.getElementsByClassName('play-mode-button');

  // Keep highlighted the button of the selected play mode
  for (var index = 0; index < playModeButtons.length; index++) {
    if (playModeButtons[index].id === `play-mode-${playMode}`) {
      playModeButtons[index].className = 'play-mode-button active';
    } else {
      playModeButtons[index].className = 'play-mode-button';
    }
  }
}

function changePlayMode (newPlayMode) {
  const playModeChanged = newPlayMode !== playMode;

  // Play mode changed from anything to Repeat - Remove listener
  if (playModeChanged && newPlayMode === 'repeat') {
    handleLooping(false);
  }

  // Play mode changed from Repeat to anything - Add listener
  if (playModeChanged && playMode === 'repeat') {
    handleLooping(true);
  }

  // Play mode didn't change, but it's not Repeat - Add listener
  if (!playModeChanged && newPlayMode !== 'repeat') {
    handleLooping(true);
  }

  playMode = newPlayMode;
  if (trackPlaying) trackPlaying.loop = playMode === 'repeat';
  highlightPlayModeButton();
}

function startTrack (track) {
  const loading = document.getElementById('loading-text');
  loading.style.opacity = track.readyState < 2 ? '1' : '0';
  showPauseButton();
  track.play().catch(error => {
    if (track !== trackPlaying || error.name === 'AbortError') return;
    showPlayButton();
    document.getElementById('control-track-name').textContent = 'Track unavailable. Press Play to retry.';
  }).finally(() => {
    if (track === trackPlaying) loading.style.opacity = '0';
  });
}

function playMusic () {
  // Pause and reset (stop) the track that was previously playing
  if (trackPlaying) {
    trackPlaying.pause();
    trackPlaying.currentTime = 0;
  }

  // Get the track to play
  var trackName = '';
  switch (musicType) {
    case 'island':
      trackPlayingUrl = ISLAND_MUSIC[weather][time];
      trackName = `${time}${amPm.toLocaleUpperCase()} (${weather})`;
      break;
    case 'album':
      trackPlayingUrl = ALBUM_MUSIC[variant][album];
      trackName = `${album} (${variant})`;
      break;
  }
  
  // Play the track
  trackPlaying = new Audio(trackPlayingUrl);
  trackPlaying.volume = volume;
  trackPlaying.loop = playMode === 'repeat';
  startTrack(trackPlaying);

  // Play next song or loop, depending on the play mode
  handleLooping(playMode !== 'repeat');

  // Show the track's name and play button
  const trackNameText = document.getElementById('control-track-name');
  trackNameText.innerText = 'Playing: ' + trackName.replace(new RegExp('"', "g"), '\'');
}

function initMusicUI () {
  highlightMusicTypeButton();
  showMusicTypeControls();
  highlightWeatherButton();
  highlightAmPmButton();
  applyClockHands();
  changeClockDecor();
  highlightVariantButton();
  highlightAlbumButton();
  highlightPlayModeButton();
}
