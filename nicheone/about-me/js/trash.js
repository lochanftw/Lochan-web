const trashKey = "niche-about-me-trash";
let trash = { count: 0, totalIncrements: 0, resetCount: 0 };

try {
  const saved = JSON.parse(localStorage.getItem(trashKey));
  if (saved && Object.keys(trash).every(key => Number.isSafeInteger(saved[key]) && saved[key] >= 0)) {
    trash = saved;
  }
} catch {
  // The bin still works for this visit if storage is unavailable.
}

function updateUI(count, totalIncrements, resetCount) {
  const icon = document.getElementById("status-icon");
  const messageo = document.getElementById("messageo");
  const stats = document.getElementById("stats");
  const resetBtn = document.getElementById("reset-button");

  if (count === 0) {
    icon.src = "/Lochan-web/nicheone/about-me/img/empty.ico";
  } else if (count >= 1 && count <= 4) {
    icon.src = `/Lochan-web/nicheone/about-me/img/bin${count}.gif`;
  } else {
    icon.src = "/Lochan-web/nicheone/about-me/img/full.ico";
  }

  if (count === 0) {
    messageo.innerHTML = `Thank you for your service.<br>The bin is empty.`;
  } else if (count === 1) {
    messageo.innerHTML = `There is <strong>1</strong> item in the bin.`;
  } else {
    messageo.innerHTML = `There are <strong>${count}</strong> items in the bin.`;
  }

  const totalBeforeReset = totalIncrements - count;
  stats.innerHTML = `
    <p style="margin-bottom:0"><strong>${totalBeforeReset}</strong> trash collected</p>
    <p style="margin:0 0">Bin has been emptied <strong>${resetCount}</strong> times</p>
  `;

  resetBtn.disabled = (count === 0);
}

function saveTrash() {
  updateUI(trash.count, trash.totalIncrements, trash.resetCount);
  try {
    localStorage.setItem(trashKey, JSON.stringify(trash));
  } catch {
    // Keep the current totals in memory.
  }
}

document.getElementById("increment-button").addEventListener("click", () => {
  trash.count++;
  trash.totalIncrements++;
  saveTrash();
});
document.getElementById("reset-button").addEventListener("click", () => {
  if (!trash.count) return;
  trash.count = 0;
  trash.resetCount++;
  saveTrash();
});

updateUI(trash.count, trash.totalIncrements, trash.resetCount);
