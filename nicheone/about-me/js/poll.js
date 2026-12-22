const pollForm = document.getElementById('pollForm');
const voteButton = document.getElementById('voteBtn');
const resultsButton = document.getElementById('resultsBtn');
const pollContent = pollForm.querySelector('section');
const customAnswer = document.getElementById('otherInput');
const storageKey = 'niche-about-me-os-vote';
const options = [...pollForm.querySelectorAll('input[type="radio"]')];
let answer;
resultsButton.disabled = true;

try {
  answer = localStorage.getItem(storageKey);
} catch {
  // Voting still works for this visit.
}

function showVote(message) {
  const status = document.createElement('p');
  status.className = 'jawn';
  status.textContent = message;
  pollContent.replaceChildren(status);
  voteButton.disabled = true;
  resultsButton.disabled = false;
  resultsButton.removeAttribute('aria-disabled');
  resultsButton.style.pointerEvents = '';
}

pollForm.addEventListener('change', () => {
  const selected = options.find(option => option.checked);
  customAnswer.disabled = selected?.id !== 'answer5';
  voteButton.disabled = !selected;
  voteButton.removeAttribute('aria-disabled');
  voteButton.style.pointerEvents = selected ? 'auto' : 'none';
});

pollForm.addEventListener('submit', event => {
  event.preventDefault();
  const selected = options.find(option => option.checked);
  if (!selected || answer) return;
  if (selected.id === 'answer5' && !customAnswer.value.trim()) {
    customAnswer.setCustomValidity('Enter your answer.');
    customAnswer.reportValidity();
    customAnswer.setCustomValidity('');
    return;
  }
  answer = selected.id === 'answer5' ? customAnswer.value.trim() : selected.value;
  try {
    localStorage.setItem(storageKey, answer);
  } catch {
    // Keep the vote for this visit.
  }
  showVote('Thanks for voting. Your answer is saved in this browser.');
});

resultsButton.addEventListener('click', () => {
  if (answer) showVote('Your vote: ' + answer);
});

if (answer) showVote('You voted from this browser.');
