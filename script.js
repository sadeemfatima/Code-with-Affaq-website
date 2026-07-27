// ---------- Mobile nav toggle ----------
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---------- Terminal typing effect ----------
const terminalBody = document.getElementById('terminalBody');

const terminalLines = [
  { text: '$ whoami', cls: 'line' },
  { text: 'code-with-affaq', cls: 'str' },
  { text: '', cls: 'line' },
  { text: '$ node career.js', cls: 'line' },
  { text: "<span class='kw'>const</span> <span class='fn'>developer</span> = {", cls: 'line' },
  { text: "&nbsp;&nbsp;learns: <span class='str'>'by building'</span>,", cls: 'line' },
  { text: "&nbsp;&nbsp;ships: <span class='str'>'real projects'</span>,", cls: 'line' },
  { text: "&nbsp;&nbsp;gets: <span class='str'>'hired'</span>", cls: 'line' },
  { text: '};', cls: 'line' },
];

function typeTerminal() {
  terminalBody.innerHTML = '';
  let lineIndex = 0;

  function nextLine() {
    if (lineIndex >= terminalLines.length) {
      const cursor = document.createElement('span');
      cursor.className = 'cur';
      terminalBody.appendChild(cursor);
      return;
    }
    const lineData = terminalLines[lineIndex];
    const lineEl = document.createElement('div');
    lineEl.className = lineData.cls;
    lineEl.innerHTML = lineData.text.length ? lineData.text : '&nbsp;';
    terminalBody.appendChild(lineEl);
    lineIndex++;
    setTimeout(nextLine, lineData.text.length ? 220 : 80);
  }

  nextLine();
}

// run once page is ready; re-run if terminal scrolls into view (in case JS loads late)
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  typeTerminal();
} else {
  document.addEventListener('DOMContentLoaded', typeTerminal);
}

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));