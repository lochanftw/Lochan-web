function createTrackItem(index, name, duration) {
    var trackItem = document.createElement('button');
    trackItem.type = 'button';
    trackItem.setAttribute("class", "playlist-track-ctn");
    trackItem.setAttribute("id", "ptc-" + index);
    trackItem.setAttribute("data-index", index);
    document.querySelector(".playlist-ctn").appendChild(trackItem);

    var playBtnItem = document.createElement('span');
    playBtnItem.setAttribute("class", "playlist-btn-play");
    playBtnItem.setAttribute("id", "pbp-" + index);
    trackItem.appendChild(playBtnItem);

    var btnImg = document.createElement('i');
    btnImg.setAttribute("class", "fas fa-play");
    btnImg.setAttribute("aria-hidden", "true");
    btnImg.setAttribute("height", "40");
    btnImg.setAttribute("width", "40");
    btnImg.setAttribute("id", "p-img-" + index);
    playBtnItem.appendChild(btnImg);

    var trackInfoItem = document.createElement('span');
    trackInfoItem.setAttribute("class", "playlist-info-track");
    trackInfoItem.textContent = name;
    trackItem.appendChild(trackInfoItem);
}

var listAudio = [
    { name: "empty", file: "/Lochan-web/nicheone/about-me/music/streetsempty.mp3", duration: "05:49" },
    { name: "icarus", file: "/Lochan-web/nicheone/about-me/music/icarus.mp3", duration: "03:46" },
    { name: "angel", file: "/Lochan-web/nicheone/about-me/music/angel.mp3", duration: "06:29" },
    { name: "love you", file: "/Lochan-web/nicheone/about-me/music/loveyou.mp3", duration: "07:25" }
];

for (var i = 0; i < listAudio.length; i++) {
    createTrackItem(i, listAudio[i].name, listAudio[i].duration);
}

var indexAudio = 0;
var currentAudio = document.getElementById("myAudio");
const playerTitle = document.querySelector('.title');
const playlistTitle = document.getElementById('song');
playerTitle.textContent = listAudio[indexAudio].name;

currentAudio.onloadedmetadata = function () {
    var durationEl = document.querySelector('.duration');
    if (durationEl) {
        durationEl.innerHTML = getMinutes(currentAudio.duration);
    }
};

currentAudio.ontimeupdate = function () {
    var currentTimeEl = document.querySelector('.timer');
    if (currentTimeEl) {
        currentTimeEl.innerHTML = getMinutes(currentAudio.currentTime);
    }

    var progressBar = document.getElementById("myBar");
    if (progressBar) {
        var progress = (currentAudio.currentTime / currentAudio.duration) * 100;
        progressBar.style.width = progress + "%";
    }
};

var playListItems = document.querySelectorAll(".playlist-track-ctn");

for (let i = 0; i < playListItems.length; i++) {
    playListItems[i].addEventListener("click", function () {
        var clickedIndex = this.getAttribute("data-index");
        if (parseInt(clickedIndex) === indexAudio) {
            toggleAudio();
        } else {
            loadNewTrack(clickedIndex);
        }
    });
}

function loadNewTrack(index) {
    index = parseInt(index);
    currentAudio.src = listAudio[index].file;
    playerTitle.textContent = listAudio[index].name;
    playlistTitle.textContent = listAudio[index].name;
    updateStylePlaylist(indexAudio, index);
    indexAudio = index;
    toggleAudio();
}

function toggleAudio() {
    if (currentAudio.paused) {
        if (!currentAudio.getAttribute("src")) currentAudio.src = listAudio[indexAudio].file;
        document.querySelector('#icon-play')?.style?.setProperty('display', 'none');
        document.querySelector('#icon-pause')?.style?.setProperty('display', 'inline-block');
        document.querySelector('#ptc-' + indexAudio)?.classList.add("active-track");
        playToPause(indexAudio);
        currentAudio.play().catch(error => {
            if (error.name === "AbortError") return;
            document.querySelector("#icon-play").style.display = "inline-block";
            document.querySelector("#icon-pause").style.display = "none";
            pauseToPlay(indexAudio);
        });
    } else {
        document.querySelector('#icon-play')?.style?.setProperty('display', 'inline-block');
        document.querySelector('#icon-pause')?.style?.setProperty('display', 'none');
        pauseToPlay(indexAudio);
        currentAudio.pause();
    }
}

function updateStylePlaylist(oldIndex, newIndex) {
    document.querySelector('#ptc-' + oldIndex)?.classList.remove("active-track");
    pauseToPlay(oldIndex);
    document.querySelector('#ptc-' + newIndex)?.classList.add("active-track");
    playToPause(newIndex);
}

function playToPause(index) {
    var ele = document.querySelector('#p-img-' + index);
    ele?.classList?.remove("fa-play");
    ele?.classList?.add("fa-pause");
}

function pauseToPlay(index) {
    var ele = document.querySelector('#p-img-' + index);
    ele?.classList?.remove("fa-pause");
    ele?.classList?.add("fa-play");
}

function getMinutes(t) {
    var min = Math.floor(t / 60);
    var sec = Math.floor(t % 60);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

function next() {
    if (indexAudio < listAudio.length - 1) {
        loadNewTrack(indexAudio + 1);
    } else {
        loadNewTrack(0);
    }
}

function previous() {
    if (indexAudio > 0) {
        loadNewTrack(indexAudio - 1);
    } else {
        loadNewTrack(listAudio.length - 1);
    }
}

currentAudio.addEventListener('ended', next);

function toggleMute() {
    currentAudio.muted = !currentAudio.muted;

    document.getElementById("icon-vol-up").style.display = currentAudio.muted ? "none" : "inline-block";
    document.getElementById("icon-vol-mute").style.display = currentAudio.muted ? "inline-block" : "none";
}
