document.getElementById('ask-btn').addEventListener('click', function() {
  const query = document.getElementById('question').value.trim();
  if (!query) return;

  fetch('https://api.duckduckgo.com/?q=' + encodeURIComponent(query) + '&format=json&no_redirect=1&no_html=1&skip_disambig=1')
    .then(res => res.json())
    .then(data => {
      let text = data.Answer || data.Abstract || data.Definition || (data.RelatedTopics[0] && data.RelatedTopics[0].Text) || "I don't know, moo.";
      displayCowsay(text);
    })
    .catch(err => {
      console.error(err);
      displayCowsay("Something went wrong!");
    });
});

function displayCowsay(text) {
  const wrapped = wrapText(text, 40);
  const bubble = generateBubble(wrapped);
  const cow = `        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||`;
  document.getElementById('cowsay-output').textContent = bubble + "\n" + cow;
}

function wrapText(text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (let word of words) {
    if ((line + word).length > maxWidth) {
      lines.push(line.trim());
      line = '';
    }
    line += word + ' ';
  }
  if (line) lines.push(line.trim());
  return lines;
}

function generateBubble(lines) {
  const maxLength = Math.max(...lines.map(l => l.length));
  let top = ' ' + '_'.repeat(maxLength + 2);
  let bottom = ' ' + '-'.repeat(maxLength + 2);
  let body = lines.map((l, i) => {
    const pad = ' '.repeat(maxLength - l.length);
    const borders = (lines.length === 1) ? ['<', '>'] :
                    (i === 0) ? ['/', '\\'] :
                    (i === lines.length - 1) ? ['\\', '/'] :
                    ['|', '|'];
    return `${borders[0]} ${l}${pad} ${borders[1]}`;
  }).join('\n');
  return `${top}\n${body}\n${bottom}`;
}