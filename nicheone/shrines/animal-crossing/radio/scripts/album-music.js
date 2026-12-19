function highlightVariantButton() {
  const variantButtons = document.getElementsByClassName('variant-button');

  // Keep highlighted the button of the selected variant
  for (var index = 0; index < variantButtons.length; index++) {
    if (variantButtons[index].id === `variant-${variant}`) {
      variantButtons[index].className = 'variant-button active';
    } else {
      variantButtons[index].className = 'variant-button';
    }
  }
}

function changeVariant (newVariant) {
  variant = newVariant;
  highlightVariantButton();
  playMusic();
}

function highlightAlbumButton() {
  const albumButtons = document.getElementsByClassName('album-button');

  // Keep highlighted the button of the selected album
  for (var index = 0; index < albumButtons.length; index++) {
    if (albumButtons[index].id === `album-${album}`) {
      albumButtons[index].className = 'album-button active';
    } else {
      albumButtons[index].className = 'album-button';
    }
  }
}

function changeAlbum (newAlbum) {
  album = newAlbum;
  highlightAlbumButton();
  playMusic();
}

function highlightMusicTypeButton () {
  const musicTypeButtons = document.getElementsByClassName('music-type-button');

  // Keep highlighted the button of the selected music type
  for (var index = 0; index < musicTypeButtons.length; index++) {
    if (musicTypeButtons[index].id === `type-${musicType}`) {
      musicTypeButtons[index].className = 'music-type-button active';
    } else {
      musicTypeButtons[index].className = 'music-type-button';
    }
  }
}

function showMusicTypeControls () {
  const musicControls = document.getElementsByClassName('specific-music-controls');

  // Show the specific music controls based on the music type selected
  for (var index = 0; index < musicControls.length; index++) {
    if (musicControls[index].id === `${musicType}-music-controls`) {
      musicControls[index].style.display = 'flex';
    } else {
      musicControls[index].style.display = 'none';
    }
  }
}

function changeMusicType (newMusicType) {
  musicType = newMusicType;
  highlightMusicTypeButton();
  showMusicTypeControls();
}

function renderAlbumCovers () {
  // Add them as buttons with images in the UI
  const albumListContainer = document.getElementById('album-list');
  ALBUM_NAMES.forEach((name) => {
    const albumButton = document.createElement('button');
    albumButton.id = `album-${name}`;
    albumButton.className = name === DEFAULT_ALBUM ? 'album-button active' : 'album-button';
    albumButton.addEventListener('click', () => changeAlbum(name));

    const albumCoverImg = document.createElement('img');
    albumCoverImg.title = name.replace(new RegExp('"', "g"), '\'');
    albumCoverImg.alt = '';
    albumCoverImg.width = 100;
    albumCoverImg.height = 100;
    albumCoverImg.loading = 'lazy';
    albumCoverImg.decoding = 'async';
    albumButton.setAttribute('aria-label', albumCoverImg.title);
    albumCoverImg.src = `/Lochan-web/nicheone/assets/shrines/animal-crossing/album-covers/${name.replace(new RegExp(' ', "g"), '_').replace(new RegExp('"', "g"), '\'')}_NH.webp`;

    albumButton.appendChild(albumCoverImg);
    albumListContainer.appendChild(albumButton);
  });
}
