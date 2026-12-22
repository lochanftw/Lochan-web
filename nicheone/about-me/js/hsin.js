document.addEventListener('DOMContentLoaded', function () {
    const song = document.getElementById('song');
    const video = document.getElementById('hsinVideo');
    const videoWrapper = document.getElementById('videoWrapper');
    const toggleBtn = document.getElementById('toggleBtn');
    const lyricsInner = document.getElementById('lyricsinner');

    const lyricsMap = [
        [19, "line0"], [27, "line1"], [32, "line2"], [35, "line3"],
        [42, "line4"], [46, "line5"], [49, "line6"], [55, "line7"],
        [79, "line8"], [87, "line9"], [92, "line10"], [96, "line11"],
        [102, "line12"], [107, "line13"], [109, "line14"], [116, "line15"],
        [162, "line16"], [165, "line17"], [171, "line18"], [174, "line19"], [176, "line20"],
        [222, "line21"], [227, "line22"], [231, "line23"], [237, "line24"],
        [344, "line25"], [348, "line26"], [351, "line27"], [357, "line28"]
    ];

    let currentLine = null;
    let scrollInterval = null;
    let scrollPosition = 0;
    let isScrolling = false;

    function highlightLine(id) {
        if (currentLine) {
            document.getElementById(currentLine)?.classList.remove("highlight");
        }
        document.getElementById(id)?.classList.add("highlight");
        currentLine = id;
    }

    song.addEventListener('timeupdate', () => {
        const time = song.currentTime;
        for (let i = lyricsMap.length - 1; i >= 0; i--) {
            if (time >= lyricsMap[i][0]) {
                if (currentLine !== lyricsMap[i][1]) {
                    highlightLine(lyricsMap[i][1]);
                }
                break;
            }
        }
        if (!song.paused) tryStartScrolling();
    });

    function startScrolling() {
        if (isScrolling) return;
        isScrolling = true;
        scrollInterval = setInterval(() => {
            scrollPosition += 0.3;
            lyricsInner.style.transform = `translateY(-${scrollPosition}px)`;
        }, 30);
    }

    function stopScrolling() {
        clearInterval(scrollInterval);
        isScrolling = false;
    }

    function tryStartScrolling() {
        if (song.currentTime >= 30 && !isScrolling) {
            startScrolling();
        }
    }

    function playMedia() {
        video.currentTime = song.currentTime;
        const videoPromise = video.play();
        const audioPromise = song.play();

        Promise.all([videoPromise, audioPromise]).then(() => {
            videoWrapper.style.display = 'block';
            toggleBtn.innerHTML = '&#9208; Pause';
            toggleBtn.classList.add('paused');
            if (song.currentTime >= 30) tryStartScrolling();
        }).catch((error) => {
            song.pause();
            video.pause();
            if (error.name !== 'AbortError') toggleBtn.textContent = 'Retry playback';
        });
    }

    toggleBtn.addEventListener('click', () => {
        if (song.paused) {
            if (song.currentTime === song.duration) {
                scrollPosition = 0;
                lyricsInner.style.transform = 'translateY(0)';
                song.currentTime = 0;
                video.currentTime = 0;
                if (currentLine) {
                    document.getElementById(currentLine)?.classList.remove("highlight");
                    currentLine = null;
                }
            }

            playMedia();
        } else {
            song.pause();
            video.pause();
            videoWrapper.style.display = 'none';
            stopScrolling();
            toggleBtn.innerHTML = '&#9654; Start';
            toggleBtn.classList.remove('paused');
        }
    });

    song.addEventListener('pause', () => {
        video.pause();
        videoWrapper.style.display = 'none';
        stopScrolling();
        toggleBtn.innerHTML = '&#9654; Start';
        toggleBtn.classList.remove('paused');
    });

    song.addEventListener('play', () => {
        toggleBtn.innerHTML = '&#9208; Pause';
        toggleBtn.classList.add('paused');
    });
});
