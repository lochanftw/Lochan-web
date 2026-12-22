document.addEventListener("DOMContentLoaded", () => {
  const dayIcon = 'data:image/x-icon;base64,AAABAAEAEBAQAAEABAAoAQAAFgAAACgAAAAQAAAAIAAAAAEABAAAAAAAwAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAACAAACAAAAAgIAAgAAAAIAAgACAgAAAwMDAAICAgAAAAP8AAP8AAAD//wD/AAAA/wD/AP//AAD///8AAAAwAAAAAAAAADsAADAAAAAAOzADMAAAAAA7szMwAAAwADtziDMAAD8zM7u7gzMwA/t7u7u4MwAAP3u7u7gwAAAzf7+7uDAAAzt/u7u4swA///f/u4M7MDMzM3d3swAAAAAzvzuwAAAAAD/zM7AAAAAAPzADsAAAAAAzAAAwAADzz///8Y////AP///wD///AAD//wAA//+AAf//wAP//8AD//+AAf//AAD//wAA///wD///8A////GP///zz///AAAAAAAAAAAAAAAAAAAAAAAAAAA=';
  const nightIcon = 'data:image/x-icon;base64,AAABAAEAEBAQAAEABAAoAQAAFgAAACgAAAAQAAAAIAAAAAEABAAAAAAAwAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAACAAACAAAAAgIAAgAAAAIAAgACAgAAAwMDAAICAgAAAAP8AAP8AAAD//wD/AAAA/wD/AP//AAD///8AAAAAAAAAAAAAAAAAREQAAAAAAET+QAAAAAAG7+QAAAAAAG/+QAAAAAAAb+5AAAAAAAb+9AAAAAAABv/kAAAAAAAG/vQAAAAAAAb/5AAAAAAAAG/+QAAAAAAAb/9AAAAAAAAG//QAAAAAAABm/0AAAAAAAABmZAAAAAAAAAAAAAD//////w////wf///4P///8H////B////g////4P///+D////g////8H////B////4P////B////8P////////AAAAAAAAAAAAAAAAAAAAAAAAAAA=';

  function updateClockAndImage() {
    const now = new Date();
    const h = now.getHours().toString().padStart(2, '0');
    const m = now.getMinutes().toString().padStart(2, '0');
    const s = now.getSeconds().toString().padStart(2, '0');
    document.getElementById("live-clock").textContent = `${h}:${m}:${s}`;

    const isDay = now.getHours() >= 6 && now.getHours() < 18;

    const timeImg = document.getElementById("time-image");
    timeImg.src = isDay ? dayIcon : nightIcon;
    timeImg.alt = isDay ? "daytime icon" : "nighttime icon";
    timeImg.title = isDay ? "daytime" : "nighttime";

    const moonLabel = document.getElementById("moon-label");
    if (moonLabel) {
      moonLabel.textContent = "u reached the holly grail";
    }
  }

  updateClockAndImage();
  setInterval(() => {
    if (!document.hidden) updateClockAndImage();
  }, 1000);
});