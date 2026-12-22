const polls = [
  {
    data: [
      { option: "Repair the body/quiet the mind", votes: 118, color: "#381A29" },
      { option: "Accumulate wealth", votes: 26, color: "#592941" },
      { option: "Leave familiar places", votes: 51, color: "#498367" },
      { option: "Make things that did not exist before", votes: 112, color: "#52B687" },
      { option: "Become closer to other humans", votes: 51, color: "#B1D2A7" },
      { option: "Other", votes: 15, color: "#ECE4A5" }
    ]
  },

  {
    data: [
      { option: "Hand-code every page/entry manually", votes: 90, color: "#B9A2B0" },
      { option: "Use a static site generator", votes: 20, color: "#A2A5D8" },
      { option: "Copy/paste templates or prebuilt HTML snippets", votes: 30, color: "#EDE5C5" },
      { option: "Mixed workflow (hand-code some parts, use tools for others)", votes: 64, color: "#566371" },
      { option: "Other", votes: 2, color: "#5E5077" }
    ]
  },

  {
    data: [
      { option: "Follow the distant smell of chlorine", votes: 90, color: "#5B255F" },
      { option: "Knock on the third door from the left (it's slightly warm)", votes: 68, color: "#775A64" },
      { option: "Sit down and wait for the wallpaper to peel itself", votes: 35, color: "#291715" },
      { option: "Open your mouth and let the hum in", votes: 52, color: "#98B9B4" },
      { option: "Look behind you (you won't like what's there)", votes: 81, color: "#3E0DBA" },
      { option: "I've been here before. I know the way out.", votes: 95, color: "#3F3B13" }
    ]
  },

];

document.querySelectorAll('.poll-chart').forEach((chart, index) => {
  const data = polls[index]?.data;
  if (!data) return;
  const mostVotes = Math.max(...data.map(result => result.votes));
  const list = document.createElement('ul');
  list.className = 'poll-bars';
  list.setAttribute('aria-label', 'Poll results');

  for (const { option, votes, color } of data) {
    const row = document.createElement('li');
    const label = document.createElement('span');
    const count = document.createElement('strong');
    const bar = document.createElement('span');
    label.textContent = option;
    count.textContent = String(votes);
    bar.className = 'poll-bar';
    bar.style.width = `${votes / mostVotes * 100}%`;
    bar.style.background = color;
    bar.setAttribute('aria-hidden', 'true');
    row.append(label, count, bar);
    list.append(row);
  }
  chart.replaceWith(list);
});
