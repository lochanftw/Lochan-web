# Music Player

In my Animal Crossing shrine, I have a <a href="/Lochan-web/nicheone/shrines/animal-crossing/radio" target="_target">Radio page</a> with a custom music player I created. This tutorial will show you how to implement a simplified version. Keep in mind there are music players out there that you can embed in your site. However, mine is a player where you would have full control of the music, styles and behavior.

The tutorial looks very long, but it's due to the code being pasted piece-by-piece to explain it. It's broken into smaller sections so you can scroll and find each behavior. The final result is the music player you see at the bottom-right corner of this page.

## TL;DR

This is a very long tutorial, but you can get the final code here. Paste this somewhere inside the `body` tag of your page:

```html
<div id="music-player">
  <div id="track-list"></div>
  <div id="controls">
    <button id="control-prev" onclick="onPrevClick()">
      <img alt="Previous track" title="Previous track" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/prev-icon.svg" />
    </button>
    <button id="control-play" onclick="onPlayPauseClick()">
      <img alt="Play" title="Play" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/play-icon.svg" />
    </button>
    <button id="control-pause" style="display: none;" onclick="onPlayPauseClick()">
      <img alt="Pause" title="Pause" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/pause-icon.svg" />
    </button>
    <button id="control-stop" onclick="onStopClick()">
      <img alt="Stop" title="Stop" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/stop-icon.svg" />
    </button>
    <button id="control-next" onclick="onNextClick()">
      <img alt="Next track" title="Next track" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/next-icon.svg" />
    </button>
  </div>
  <div id="play-modes">
    <button id="control-play-all" onclick="onPlayModeClick('playAll')">
      All
    </button>
    <button id="control-loop" onclick="onPlayModeClick('loop')">
      Loop
    </button>
    <button id="control-randomize" onclick="onPlayModeClick('randomize')">
      Random
    </button>
  </div>
  <p id="track-name">Playing: nothing!</p>
</div>
```

Then paste this inside the `script` tag of your page:

```js
const TRACKS = {
  'K.K. Chorale': 'https://dl.dropboxusercontent.com/scl/fi/352eeeruala5iz985bwxp/280-Aircheck-K.K.-Chorale.mp3?rlkey=mux783zzebywpmz7h8jmyoqow&st=4kcibjv9&dl=0',
  'K.K. March': 'https://dl.dropboxusercontent.com/scl/fi/yie4byfta6ls25g0w3auz/281-Aircheck-K.K.-March.mp3?rlkey=el905e0v35v8fnpl6zi6a8r08&st=rnwloixk&dl=0',
  'K.K. Waltz': 'https://dl.dropboxusercontent.com/scl/fi/s0s8x09hpgbfcb4vroz1c/282-Aircheck-K.K.-Waltz.mp3?rlkey=w8qy6s66uxlu1jf7ilukz4dyq&st=7mn2rbp3&dl=0',
  'K.K. Swing': 'https://dl.dropboxusercontent.com/scl/fi/wi6cilvfdr4qcdzqb3ruz/283-Aircheck-K.K.-Swing.mp3?rlkey=xwq41r0vsb9l7uwuol1wx1o3k&st=2ddx7fge&dl=0',
  'K.K. Jazz': 'https://dl.dropboxusercontent.com/scl/fi/steh6h6582xvb1mvjr9b2/284-Aircheck-K.K.-Jazz.mp3?rlkey=u0rkfho10x818deilcnr478iz&st=06476gme&dl=0',
};
const TRACK_NAMES = Object.keys(TRACKS);
const DEFAULT_TRACK_NAME = 'K.K. Chorale';
var trackPlayingName = DEFAULT_TRACK_NAME;
var trackPlayingUrl = TRACKS[DEFAULT_TRACK_NAME];
var trackPlaying;
var playMode = 'playAll';

// Loads the track list in the UI
function showTrackList () {
  const trackList = document.getElementById('track-list');
  Object.keys(TRACKS).forEach((trackName) => {
    const button = document.createElement('button');
    button.setAttribute('onclick', `onTrackClicked('${trackName}')`);
    button.innerText = trackName;
    trackList.appendChild(button);
  });
}

// Plays a track
function playTrack () {
  // Stop the track playing
  if (trackPlaying) {
    trackPlaying.pause();
    trackPlaying.currentTime = 0;
  }

  // Play the track
  trackPlaying = new Audio(trackPlayingUrl);
  trackPlaying.volume = 1;
  trackPlaying.play();

  // Play next song or loop, depending on the play mode
  trackPlaying.loop = playMode === 'loop';
  handleLooping(playMode !== 'loop');

  // Show the track's name and pause button
  const trackNameText = document.getElementById('track-name');
  trackNameText.innerText = 'Playing: ' + trackPlayingName;
  showPauseButton();
}

// Show the Play button in the UI (happens when stopped or paused)
function showPlayButton () {
  const playButton = document.getElementById('control-play');
  const pauseButton = document.getElementById('control-pause');
  playButton.style.display = 'flex';
  pauseButton.style.display = 'none';
}

// Show the Pause button in the UI (happens when playing)
function showPauseButton () {
  const playButton = document.getElementById('control-play');
  const pauseButton = document.getElementById('control-pause');
  playButton.style.display = 'none';
  pauseButton.style.display = 'flex';
}

// Triggered when clicking the Play or Pause buttons. Plays or Pauses the track
function onPlayPauseClick () {
  if (!trackPlaying) {
    playTrack(); // First time playing, initialize everything
  } else {
    if (trackPlaying.duration > 0 && !trackPlaying.paused) {
      trackPlaying.pause(); // It was playing -> pause
      showPlayButton();
    } else {
      trackPlaying.play(); // It was paused -> play
      showPauseButton();
    }
  }
}

// Triggered when clicking the Stop button. Stops the track
function onStopClick () {
  if (trackPlaying) {
    trackPlaying.pause();
    trackPlaying.currentTime = 0;
    showPlayButton();
  }
}

// Triggered when clicking the Next button or the song ends and it's not looping. Plays the next track
function onNextClick () {
  var nextTrackIndex;

  if (playMode === 'randomize') {
    // Random track will play
    nextTrackIndex = Math.floor(Math.random() * TRACK_NAMES.length);
  } else {
    // Next track in the list will play
    const trackPlayingIndex = TRACK_NAMES.indexOf(trackPlayingName);
    nextTrackIndex = trackPlayingIndex >= TRACK_NAMES.length - 1 ? 0 : trackPlayingIndex + 1;
  }

  trackPlayingName = TRACK_NAMES[nextTrackIndex];
  trackPlayingUrl = TRACKS[trackPlayingName];
  playTrack();
}

// Triggered when clicking the Prev button. Plays the previous track
function onPrevClick () {
  const trackPlayingIndex = TRACK_NAMES.indexOf(trackPlayingName);
  const prevTrackIndex = trackPlayingIndex === 0 ? TRACK_NAMES.length - 1 : trackPlayingIndex - 1;
  trackPlayingName = TRACK_NAMES[prevTrackIndex];
  trackPlayingUrl = TRACKS[trackPlayingName];
  playTrack();
}

// Triggered when clicking a track from the list. Plays the track
function onTrackClicked (newTrackName) {
  trackPlayingName = newTrackName;
  trackPlayingUrl = TRACKS[trackPlayingName];
  playTrack();
}

// Adds/removes the listener so the next track plays/doesn't play depeding on the play mode
function handleLooping (shouldAddListener) {
  if (shouldAddListener) {
    // Not looping, play the next track
    trackPlaying.addEventListener('ended', onNextClick);
  } else {
    // Loop mode active, don't play the next track
    trackPlaying.removeEventListener('ended', onNextClick);
  }
}

// Plays the next track (in order or random) or loops the current depending on the play mode clicked
function onPlayModeClick (newPlayMode) {
  if (trackPlaying) {
    const playModeChanged = newPlayMode !== playMode;

    // Play mode changed from anything to Loop - Remove listener
    if (playModeChanged && newPlayMode === 'loop') {
      handleLooping(false);
    }

    // Play mode changed from Loop to anything - Add listener
    if (playModeChanged && playMode === 'loop') {
      handleLooping(true);
    }

    // Play mode didn't change, but it's not Loop - Add listener
    if (!playModeChanged && newPlayMode !== 'loop') {
      handleLooping(true);
    }

    playMode = newPlayMode;
    trackPlaying.loop = playMode === 'loop';
  } else {
    playMode = newPlayMode;
    playTrack();
  }
}

// When the page loads, execute the function that will render the list of tracks in the UI
showTrackList();
```

This tutorial doesn't focus on the player's style, but if you want the same as this page, use this CSS and replace the `var()` mentions with your colors:

```css
body {
  position: relative;
}

#music-player {
  position: fixed;
  z-index: 1;
  bottom: 16px;
  right: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: var(--secondary-color);
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 0 4px #00000080;
}

#music-player p, #music-player button {
  color: white;
}

#track-list {
  display: flex;
  flex-direction: column;
}

#track-list > button {
  background: none;
  border: none;
  border-bottom: 1px solid var(--secondary-dark-color);
  text-align: left;
}

#track-list > button:nth-child(odd) {
  background: #FFFFFF20;
}

#track-list > button:hover {
  cursor: pointer;
  background: #FFFFFF40;
}

#controls {
  display: flex;
  gap: 8px;
}

#controls > button {
  border: none;
  background: none;
}

#controls > button:hover {
  cursor: pointer;
}

#play-modes {
  display: flex;
  gap: 4px;
  width: 100%;
  justify-content: space-between;
}

#play-modes > button {
  flex: 1;
  border: none;
  border-bottom: 3px solid var(--primary-dark-color);
  padding: 4px;
  border-radius: 8px;
  background: var(--primary-color);
}

#play-modes > button:hover {
  border-top: 2px solid var(--secondary-color);
  border-bottom: 1px solid var(--primary-dark-color);
  cursor: pointer;
}

#track-name {
  margin: 0;
}
```

## Hosting your music

First, you'll need a place to host your music that allows making it public in a way that can be played within an HTML Audio element. My choice here was <a href="https://www.dropbox.com/" target="_target">Dropbox</a>. It's free and has enough storage/bandwidth for my site.

When you upload files, it will let you make them public and share them via a link. The link looks something like this:

```js
https://www.dropbox.com/scl/fi/352eeeruala5iz985bwxp/280-Aircheck-K.K.-Chorale.mp3?rlkey=mux783zzebywpmz7h8jmyoqow&st=4kcibjv9&dl=0
```

However, that link doesn't work when trying to play music with it. You'll need to replace the first part so it looks like this:

```js
https://dl.dropboxusercontent.com/scl/fi/352eeeruala5iz985bwxp/280-Aircheck-K.K.-Chorale.mp3?rlkey=mux783zzebywpmz7h8jmyoqow&st=4kcibjv9&dl=0
```

That change in the beginning of the URL will make it public to be played. If you plan on using Dropbox, keep in mind it will block your music player if it detects a consumption higher than 20GB (monthly, I think). Don't worry, it'll send a warning to your email from which you can click an "unblock" button and your player will work again.

There are many other hosting sites, but you'll have to test if they allow your files to be used for playing music.

If you're a Neocities supporter, you can also upload `.mp3` files to your site. Not sure how they'll work, but it's also an option to check if you have it.

## Placing the player UI in the page

First, let's put all the HTML elements in place so we can later add the scripts:

```html
<body>
  <div id="music-player">
    <div id="track-list"></div>
    <div id="controls">
      <button id="control-prev" onclick="onPrevClick()">
        <img alt="Previous track" title="Previous track" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/prev-icon.svg" />
      </button>
      <button id="control-play" onclick="onPlayPauseClick()">
        <img alt="Play" title="Play" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/play-icon.svg" />
      </button>
      <button id="control-pause" style="display: none;" onclick="onPlayPauseClick()">
        <img alt="Pause" title="Pause" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/pause-icon.svg" />
      </button>
      <button id="control-stop" onclick="onStopClick()">
        <img alt="Stop" title="Stop" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/stop-icon.svg" />
      </button>
      <button id="control-next" onclick="onNextClick()">
        <img alt="Next track" title="Next track" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/next-icon.svg" />
      </button>
    </div>
    <div id="play-modes">
      <button id="control-play-all" onclick="onPlayModeClick('playAll')">
        All
      </button>
      <button id="control-loop" onclick="onPlayModeClick('loop')">
        Loop
      </button>
      <button id="control-randomize" onclick="onPlayModeClick('randomize')">
        Random
      </button>
    </div>
    <p id="track-name">Playing: nothing!</p>
  </div>
</body>
```

Be careful with the ids! We'll use them later to find the HTML elements from the scripts to show content in the UI.

This tutorial focuses on the functionality, so I won't be pasting CSS to keep it short. As for the player buttons, make sure you change the `src` property to wherever you have the icons in your site. Or, if you don't have icons, just use texts.

## Setting up the playlist

Now, let's define our playlist. For this tutorial, I'm going with a simple shape and 5 songs. Usually, you would have lots of songs. Instead of having dozens of buttons in your HTML, we'll generate them with a script:

```html
<body>
  <!-- Same content as before -->
</body>
<script>
  // This shape is a suggestion. It allows you to have the track name and URL. Adapt it as you need, but the scripts in this tutorial will only work for this shape
  const TRACKS = {
    'K.K. Chorale': 'https://dl.dropboxusercontent.com/scl/fi/352eeeruala5iz985bwxp/280-Aircheck-K.K.-Chorale.mp3?rlkey=mux783zzebywpmz7h8jmyoqow&st=4kcibjv9&dl=0',
    'K.K. March': 'https://dl.dropboxusercontent.com/scl/fi/yie4byfta6ls25g0w3auz/281-Aircheck-K.K.-March.mp3?rlkey=el905e0v35v8fnpl6zi6a8r08&st=rnwloixk&dl=0',
    'K.K. Waltz': 'https://dl.dropboxusercontent.com/scl/fi/s0s8x09hpgbfcb4vroz1c/282-Aircheck-K.K.-Waltz.mp3?rlkey=w8qy6s66uxlu1jf7ilukz4dyq&st=7mn2rbp3&dl=0',
    'K.K. Swing': 'https://dl.dropboxusercontent.com/scl/fi/wi6cilvfdr4qcdzqb3ruz/283-Aircheck-K.K.-Swing.mp3?rlkey=xwq41r0vsb9l7uwuol1wx1o3k&st=2ddx7fge&dl=0',
    'K.K. Jazz': 'https://dl.dropboxusercontent.com/scl/fi/steh6h6582xvb1mvjr9b2/284-Aircheck-K.K.-Jazz.mp3?rlkey=u0rkfho10x818deilcnr478iz&st=06476gme&dl=0',
  };
  // The Object.keys() picks only the names to create an array (['K.K. Chorale', 'K.K. March', ...])
  const TRACK_NAMES = Object.keys(TRACKS);

  // Goes through the full playlist and adds a button to the UI for each track 
  function showTrackList () {
    // Get the HTML container in which we'll place the list of buttons
    const trackList = document.getElementById('track-list');

    // Go through the list of tracks names
    TRACK_NAMES.forEach((trackName) => {
      // Create a button
      const button = document.createElement('button');
      button.setAttribute('onclick', `onTrackClicked('${trackName}')`); // We'll implement this onTrackClicked() function later
      button.innerText = trackName;

      // Add the button to the track list
      trackList.appendChild(button);
    });
  }

  // Call the function on page load so it renders the playlist
  showTrackList();
</script>
```

## Play

Now, let's implement the basic version of the Play button. This first version will only play, but won't let you choose the track or pause it. In later sections, we'll add improvements to it:

```html
<body>
  <!-- Same content as before -->
</body>
<script>
  // ...constants and functions previously explained

  // Set a default track to use for the first time playing
  const DEFAULT_TRACK_NAME = 'K.K. Chorale';
  var trackPlayingName = DEFAULT_TRACK_NAME;
  var trackPlayingUrl = TRACKS[DEFAULT_TRACK_NAME];

  // Leave undefined. This is used to identify if it's the first time playing
  var trackPlaying;

  // Plays the selected track
  function playTrack () {
    // Play track
    trackPlaying = new Audio(trackPlayingUrl); // Creates an HTML Audio element with the URL that has the .mp3
    trackPlaying.volume = 1; // Max volume, set whatever you prefer between 0 and 1
    trackPlaying.play(); // Starts playing, might take a bit to load

    // Show the track's name in the UI
    const trackNameText = document.getElementById('track-name');
    trackNameText.innerText = 'Playing: ' + trackPlayingName;
  }

  // Triggers when the Play button is clicked. We will reuse it for the Pause button later
  function onPlayPauseClick () {
    // If the trackPlaying is undefined, it's the first time we click the Play button
    if (!trackPlaying) {
      playTrack(); // Play the default track
    }
  }
</script>
```

## Pause

Let's do now the Pause button, which is just calling `pause()` on the track playing. Besides that, I'm adding `showPlayButton()` and `showPauseButton()` to switch which button is visible in the player. This is pretty common in music players, since you don't double-play or double-pause a song!

```html
<body>
  <!-- Same content as before -->
</body>
<script>
  // ...constants and functions previously explained

  function playTrack () {
    // ...same code as before, just add this at the bottom

    showPauseButton(); // Since we are already playing a track, it's the Pause that should show
  }

  // Shows the Play button in the UI and hides the Pause button
  function showPlayButton () {
    const playButton = document.getElementById('control-play');
    const pauseButton = document.getElementById('control-pause');
    playButton.style.display = 'flex';
    pauseButton.style.display = 'none';
  }

  // Shows the Pause button in the UI and hides the Play button
  function showPauseButton () {
    const playButton = document.getElementById('control-play');
    const pauseButton = document.getElementById('control-pause');
    playButton.style.display = 'none';
    pauseButton.style.display = 'flex';
  }

  // You can replace the method that we explained in the previous section with this new version
  function onPlayPauseClick () {
    if (!trackPlaying) {
      playTrack(); // First time playing
    } else {
      // Not the first time playing, trackPlaying is already initialized
      if (trackPlaying.duration > 0 && !trackPlaying.paused) {
        trackPlaying.pause(); // It was playing -> pause the track
        showPlayButton(); // Show the Play button
      } else {
        trackPlaying.play(); // It was paused -> play the track
        showPauseButton(); // Show the Pause button
      }
    }
  }
</script>
```

## Stop

I didn't have it in my shrine, but we can also have a Stop button. It's pretty similar as the Pause, but you reset the track as well. The HTML Audio elements don't have a `stop()` function, that's why we need to set the `currentTime` to zero:

```html
<body>
  <!-- Only this new button needs to be added next to the existing ones (Play, Pause, etc.) -->
  <button id="control-play" onclick="onStopClick()">
    <img alt="Stop" title="Stop" src="/Lochan-web/nicheone/assets/shrines/animal-crossing/icons/stop-icon.svg" />
  </button>
</body>
<script>
  // ...constants and functions previously explained

  // Stops the track playing
  function onStopClick () {
    // Check there's a track defined, just in case the user clicks it before anything played
    if (trackPlaying) {
      trackPlaying.pause(); // Pause it
      trackPlaying.currentTime = 0; // Reset the track to the start
      showPlayButton(); // Show the Play button again, just in case
    }
  }
</script>
```

## Next track

First, let's implement the basic version of this. It will trigger only when the user clicks on the Next button:

```html
<body>
  <!-- Same content as before -->
</body>
<script>
  // ...constants and functions previously explained

  function playTrack () {
    // Stops the track playing to avoid overlapping with the next track
    if (trackPlaying) {
      trackPlaying.pause(); // Pause it
      trackPlaying.currentTime = 0; // Reset it to the beginning
    }

    // ...rest of the code described above. The stop goes before
  }

  // For now, this will only trigger when the Next button is clicked. Plays the next track
  function onNextClick () {
    // Gets the position of the track currently playing within the full list of tracks
    const trackPlayingIndex = TRACK_NAMES.indexOf(trackPlayingName);

    // Calculates the position of the next track. If it was the last, goes to the first. Otherwise, picks the next
    const nextTrackIndex = trackPlayingIndex >= TRACK_NAMES.length - 1 ? 0 : trackPlayingIndex + 1;

    // Store the name and URL of the track globally so the playTrack function has them
    trackPlayingName = TRACK_NAMES[nextTrackIndex];
    trackPlayingUrl = TRACKS[trackPlayingName];

    // Play the track
    playTrack();
  }
</script>
```

### Play next track automatically

Usually, when a song finishes, the next one plays automatically. Let's implement that by adding a listener that waits for the current song to finish before playing the next one:

```html
<body>
  <!-- Same content as before -->
</body>
<script>
  // ...constants and functions previously explained

  function playTrack () {
    // ...same code as previously explained

    // Add the listener after the track starts playing
    trackPlaying.play(); // This line was already implemented, the listener goes below it
    trackPlaying.addEventListener('ended', onNextClick); // When the track ends, onNextClick triggers as if the Next button was clicked

    // ...rest of the code
  }
</script>
```

## Previous track

This one is pretty similar to the Next button but does the inverse thing. Also, there's no automatic behavior, so it's easier:

```html
<body>
  <!-- Same content as before -->
</body>
<script>
  // ...constants and functions previously explained

  // This will trigger when the Prev button is clicked. Plays the previous track
  function onPrevClick () {
    // Gets the position of the track currently playing within the full list of tracks
    const trackPlayingIndex = TRACK_NAMES.indexOf(trackPlayingName);

    // Calculates the position of the previous track. If it was the first, goes to the last. Otherwise, picks the previous
    const prevTrackIndex = trackPlayingIndex === 0 ? TRACK_NAMES.length - 1 : trackPlayingIndex - 1;

    // Store the name and URL of the track globally so the playTrack function has them
    trackPlayingName = TRACK_NAMES[prevTrackIndex];
    trackPlayingUrl = TRACKS[trackPlayingName];

    // Play the track
    playTrack();
  }
</script>
```

## Selecting a specific song

If you recall, when we set up the playlist, each track button had a `onTrackClicked` function linked to it. We're implementing that method now so we can change the track playing when clicked:

```html
<body>
  <!-- Same content as before -->
</body>
<script>
  // ...constants and functions previously explained

  // Our showTrackList method generated buttons that trigger onTrackClicked when clicked
  // This function changes the track playing to the one clicked
  function onTrackClicked (newTrackName) {
    // Store the name and URL of the track globally so the playTrack function has them
    trackPlayingName = newTrackName;
    trackPlayingUrl = TRACKS[trackPlayingName];

    // Play the track
    playTrack();
  }
</script>
```

## Looping

The player we've implemented so far plays all the tracks in order by default. Let's implement a looping option. Remember that we added a listener so the next track plays when the current one finishes? Well, the looping is now a bit trickier because we need to add/remove that listener depending on the play mode selected:

```html
<body>
  <!-- Same content as before -->
</body>
<script>
  // ...constants and functions previously explained
  var playMode = 'playAll';

  function playTrack () {
    // ...previous code until the track is playing

    // Play the track
    trackPlaying = new Audio(trackPlayingUrl);
    trackPlaying.volume = 1;
    trackPlaying.play();
    // Remove the line that added the event listener. The handleLooping will do it

    // Play next song or loop, depending on the play mode
    trackPlaying.loop = playMode === 'loop';
    handleLooping(playMode !== 'loop');

    // ...rest of the code to show the track playing in the UI
  }
  
  // Takes care of adding or removing the event listener that plays the next track
  function handleLooping (shouldAddListener) {
    if (shouldAddListener) {
      // Adding the event listener means the next track will play after the current ends
      trackPlaying.addEventListener('ended', onNextClick);
    } else {
      // Removing it means the next track won't play
      // This should happen when looping, so the next track won't play and the current will loop
      // The looping is handled by trackPlaying.loop in onPlayModeClick
      trackPlaying.removeEventListener('ended', onNextClick);
    }
  }

  // Decides whether it should loop a track or not depending on the play mode selected
  function onPlayModeClick (newPlayMode) {
    // If there's a track playing, we handle the playModeClick so it doesn't affect what's playing
    if (trackPlaying) {
      // This ensures we only add the track ending listener if there wasn't one already (e.g. Play All clicked twice)
      const playModeChanged = newPlayMode !== playMode;

      // Play mode changed from Play All to Loop - Remove listener
      if (playModeChanged && newPlayMode === 'loop') {
        handleLooping(false);
      }

      // Play mode changed from Loop to Play All - Add listener
      if (playModeChanged && playMode === 'loop') {
        handleLooping(true);
      }

      // Play mode didn't change, but it's not Loop - Add listener
      if (!playModeChanged && newPlayMode !== 'loop') {
        handleLooping(true);
      }

      // Store the play mode globally so playTrack has it
      playMode = newPlayMode;

      // This line is the one that causes it to loop or not
      // The remove/add listener from handleLooping just to prevent a next track playing when it shouldn't
      trackPlaying.loop = playMode === 'loop';
    } else {
      // If there was no track playing, we still store the selection
      playMode = newPlayMode;

      // And we start playing the music
      playTrack();
    }
  }
</script>
```

## Randomizing

Finally, and unrelated to the specific HTML Audio controls, let's implement an option to randomize what plays next!

```html
<body>
  <!-- Same content as before -->
</body>
<script>
  // ...constants and functions previously explained

  // Our onPlayModeClick was already prepared to handle multiple modes
  // We only need to adapt this so the next song that plays is random if that mode is selected
  function onNextClick () {
    var nextTrackIndex; // Change this to an undefined variable

    if (playMode === 'randomize') {
      // If it's randomized, generate a random number from the possible ones given the number of tracks available
      nextTrackIndex = Math.floor(Math.random() * TRACK_NAMES.length);
    } else {
      // Otherwise, pick the next song in order
      const trackPlayingIndex = TRACK_NAMES.indexOf(trackPlayingName);
      nextTrackIndex = trackPlayingIndex >= TRACK_NAMES.length - 1 ? 0 : trackPlayingIndex + 1;
    }

    // Same as before, just using the index calculated based on the play mode
    trackPlayingName = TRACK_NAMES[nextTrackIndex];
    trackPlayingUrl = TRACKS[trackPlayingName];
    playTrack();
  }
</script>
```

In my example, there are only 5 songs, which means there's a 20% chance of the same one playing. Same for the next one playing, making it a total of a 40% chance to not look random. But I promise you it works lol

Also, you can add the same `if (playMode === 'randomize')` condition to the `onPrevClick` method if you want your Prev button to also be random. I prefer to at least know it'll go to the previous song on the list. Implementing a "previously played" list is a bit too much for this tutorial.

## Other interesting stuff

For this tutorial I made some decisions based on personal preference and needs. It's based on what I used for my shrine and I had to keep it "short". In this final section, I'm giving you info on how to implement other stuff. It'll only be code snippets so they might not work smoothly with the rest of the tutorial, but it can be helpful for fiddling on your site.

### Saving on bandwidth

 The first one was leaving `trackPlaying` as undefined when the page loads. For the code, this looks more tedious, but I was thinking on bandwidth consumption.

Whenever we do `new Audio()`, it loads the file. This means that every person visiting your site will be "downloading" the first track even if they don't play it. If your hosting service has a bandwidth limit (like mine), you will run out of it sooner and for no reason. This is also the reason why I don't try preloading all the music beforehand. Sure, it'll reduce the waiting time between songs, but Dropbox will block me lol

Besides that, loading too many things as soon as the page loads will make your site slower and maybe overheat your visitors' PCs.

### Autoplay

It's not considered a good practice, but I know people like to have autoplay on their sites so I'm explaining it. With HTML5, there isn't an easy way to do this because it blocks any attempts to autoplay if the user hasn't interacted with your website first.

Basically, if you tried to run the `playTrack()` on page load, it would throw an error in the browser's console. To bypass this, what you need to do is handle that error to add a listener to your page. This listener will wait for any user clicks on your site. Once that happens, it'll trigger the `playTrack()` again. It would look something like this:

```html
<body>
  <!-- Same content as before -->
</body>
<script>
  // ...constants and functions previously explained

  function playTrack () {
    // ...same code as explained before

    // Change the line that plays the track with this
    trackPlaying.play().catch((error) => { // Tries to play
      // If it throws an error because the user didn't interact, add an event listener to the <body> tag of your page
      document.body.addEventListener('click', () => {
        // As soon as the user clicks anything on your page, try to play the track again
        trackPlaying.play().catch(() => {});
      }, { once: true });
    });
  }
</script>
```

As a reminder, if you have bandwidth limitations, this is less efficient because every visitor will load at least the first track even if they pause it immediately. Also, not the first time I get scared by someone's music suddenly playing lol

### Some ideas for you

You can find the full documentation for Audio elements in their <a href="https://developer.mozilla.org/en-US/docs/Web/API/HTMLAudioElement" target="_target">MDN docs</a>. The <a href="https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement" target="_target">Media element docs</a> are also interesting, as it's the parent of it, so it adds some stuff. This is what I find more useful:

- **Showing in the UI an indication that the track is loading.** If your hosting service is slow, users will click the Play button and nothing will happen for a while. It's useful to tell them that it's loading. In my <a href="/Lochan-web/nicheone/shrines/animal-crossing/radio" target="_target">Radio page</a> you can inspect the code and search for a `handleLoadingStates` function to see how I did it. Basically, I call `handleLoadingStates` right after `new Audio(trackPlayingUrl)`, which is when the loading starts. Then, `handleLoadingStates` listens to the `loadstart` event of the track to show the loading text and to the `loadeddata` event to hide the loading text.
- **Muting and controlling the volume.** Audio elements have a `volume` property (from 0 to 1) to control how loud it is, and a `muted` boolean to mute it entirely. In our tutorial you could use `trackPlaying.volume` and `trackPlaying.muted` to set it. I don't recommend muting though. Users will consume your bandwidth without listening to the music, so it's better to just let them pause.
- **Showing the timestamp of the track playing.** This can be done using the `currentTime` property to know at which second we are in the track playing, and then updating the UI to show it. There's probably an out-of-the-box way in the HTML `audio` tag for it, like the `controls` one. But if you want to do it fully custom then <img height="12" src="/Lochan-web/nicheone/assets/common/emojis/shrug.png" alt="Shrug" title="*shrugs* it is what it is!">
- **UI improvements.** To keep it short, I didn't added it to the tutorial. But I'd recommend highlighting the track playing if you show the playlist. And the play mode selected (all, loop, randomize) too. Just to let your users know. You can do that with `getElementById` and adding the styles/class you want to the HTML element found.
- **Continue playing the same track across pages.** I plan on creating a global music player for my site. If you have the music player scripts and HTML added to all your pages, you could have the player available everywhere. Using the `localStorage`, you could save the name of the track playing every time the `playTrack` function triggers. Then, on page load, check the `localStorage` and, if there's a track name in it, save it in the `trackPlayingName` variable. That way, when the users click the Play button, it will play the same song. You can fine-tune this to also save the `currentTime` to continue from the same timestamp and, in this case, auto-play might be cool to have so the music keeps going as they navigate your site. I'll probably create a tutorial for a global music player anyways.

I know above points require more coding knowledge, but they could be helpful to know where to start. Hopefully the rest of the tutorial was easy to follow. Cheers!
