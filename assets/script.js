// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all sections and other animatable elements
document.querySelectorAll('section, .band, .pagehead, .note, .post-card, .ref, .card').forEach(element => {
  observer.observe(element);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Scroll progress bar (shared by every page)
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
document.body.prepend(scrollProgress);

function updateScrollProgress() {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  scrollProgress.style.width = (scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0) + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

// Dark mode toggle (shared by every page). The initial theme is set by theme.js in <head>.
const root = document.documentElement;
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const darkModeToggle = document.createElement('button');
darkModeToggle.className = 'dark-mode-toggle';
darkModeToggle.type = 'button';
document.body.appendChild(darkModeToggle);

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  darkModeToggle.textContent = isDark ? '☀️' : '🌙';
  darkModeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  darkModeToggle.setAttribute('aria-pressed', String(isDark));
}

function savedTheme() {
  try { return localStorage.getItem('theme'); } catch (e) { return null; }
}

const initialTheme = savedTheme();
applyTheme(initialTheme === 'dark' || initialTheme === 'light'
  ? initialTheme
  : (root.getAttribute('data-theme') || (darkQuery.matches ? 'dark' : 'light')));

darkModeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Follow system changes until the visitor picks a theme themselves
darkQuery.addEventListener('change', e => {
  if (!savedTheme()) applyTheme(e.matches ? 'dark' : 'light');
});

// Add stagger animation to cards
const cards = document.querySelectorAll('.card, .post-card, .ref');
cards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
});

// Terminal typing effect
const commands = [
  { cmd: 'whoami', output: 'Saurabh Kumar<br><span class="highlight">Senior Software Engineer · Backend & AI</span>' },
  { cmd: 'cat experience.txt', output: '<span class="info">HSBC</span> · Software Engineer (2019-2021)<br><span class="info">American Express</span> · Engineer II (2022-2024)<br><span class="info">ServiceNow</span> · Senior Software Engineer (2024-Present)' },
  { cmd: 'ls skills/', output: 'Java  Spring-Boot  Kafka  Python  LLMs  MCP  GenAI  ServiceNow' },
  { cmd: 'echo $CURRENT_FOCUS', output: '<span class="success">Shipping AI-powered features in Now Support @ServiceNow</span><br><span class="info">Status: Caffeinated and coding</span>' },
  { cmd: 'cat socials.txt', output: '<a href="https://linkedin.com/in/isaurabhkr" target="_blank" style="color:#62d84e;text-decoration:none">LinkedIn →</a><br><a href="https://github.com/isaurabhkr" target="_blank" style="color:#62d84e;text-decoration:none">GitHub →</a>' },
  { cmd: 'neofetch', output: `
<pre style="margin:0;font-size:.85rem">
   ██╗  ██╗██╗███╗   ███╗██╗ ██████╗ ███████╗
   ██║ ██╔╝██║████╗ ████║██║██╔═══██╗██╔════╝
   █████╔╝ ██║██╔████╔██║██║██║   ██║███████╗
   ██╔═██╗ ██║██║╚██╔╝██║██║██║   ██║╚════██║
   ██║  ██╗██║██║ ╚═╝ ██║██║╚██████╔╝███████║
   ╚═╝  ╚═╝╚═╝╚═╝     ╚═╝╚═╝ ╚═════╝ ╚══════╝
   
   OS: macOS
   Host: Remote, India
   Kernel: GenAI + MCP
   Uptime: 7+ years
   Shell: Java, Spring Boot, Python
   Resolution: 1920x1080
   Theme: ServiceNow
</pre>` }
];

let commandIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 80;
const deletingSpeed = 40;
const pauseTime = 2000;

const terminal = document.getElementById('terminal');
let typingCommand = document.getElementById('typing-command');

function typeCommand() {
  const currentCommand = commands[commandIndex].cmd;

  if (isDeleting) {
    typingCommand.textContent = currentCommand.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingCommand.textContent = currentCommand.substring(0, charIndex + 1);
    charIndex++;
  }

  // Auto scroll to bottom while typing
  terminal.scrollTop = terminal.scrollHeight;

  // Add random variation to typing speed for more realistic effect
  const randomVariation = Math.random() * 30 - 15; // -15ms to +15ms
  let typeSpeed = isDeleting ? deletingSpeed + randomVariation : typingSpeed + randomVariation;

  if (!isDeleting && charIndex === currentCommand.length) {
    typeSpeed = pauseTime;
    setTimeout(() => {
      addOutput(commands[commandIndex].output);
      isDeleting = true;
      typeCommand();
    }, typeSpeed);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    commandIndex = (commandIndex + 1) % commands.length;
    typeSpeed = 500;
  }

  setTimeout(typeCommand, typeSpeed);
}

function addOutput(html) {
  // Remove cursor from current line and remove the ID
  const currentLine = typingCommand.parentElement;
  const cursor = currentLine.querySelector('.cursor');
  if (cursor) cursor.remove();
  typingCommand.removeAttribute('id');

  // Add output below current line
  const outputDiv = document.createElement('div');
  outputDiv.className = 'terminal-output';
  outputDiv.innerHTML = html;
  terminal.appendChild(outputDiv);

  // Add new command line
  const newLine = document.createElement('div');
  newLine.className = 'terminal-line';
  newLine.innerHTML = `<span class="prompt">saurabh@portfolio:~$</span><span class="command" id="typing-command"></span><span class="cursor">▋</span>`;
  terminal.appendChild(newLine);

  // Update reference to new element
  typingCommand = newLine.querySelector('.command');

  // Auto scroll to bottom after adding everything
  setTimeout(() => {
    terminal.scrollTop = terminal.scrollHeight;
  }, 10);
}

// Start typing after a short delay (only on pages with a terminal)
if (terminal && typingCommand) setTimeout(typeCommand, 1000);

// Toggle between hero content and terminal
const toggleViewHeroBtn = document.getElementById('toggleViewHero');
const closeBtn = document.querySelector('.terminal-btn.close');
const minimizeBtn = document.querySelector('.terminal-btn.minimize');
const maximizeBtn = document.querySelector('.terminal-btn.maximize');
const heroContent = document.getElementById('heroContent');
const terminalContainer = document.getElementById('terminalContainer');
let isTerminalView = true;

function toggleView() {
  isTerminalView = !isTerminalView;
  
  if (isTerminalView) {
    heroContent.style.display = 'none';
    terminalContainer.style.display = 'block';
    if (toggleViewHeroBtn) {
      toggleViewHeroBtn.style.display = 'inline-block';
      toggleViewHeroBtn.textContent = '📝 Static View';
    }
  } else {
    heroContent.style.display = 'block';
    terminalContainer.style.display = 'none';
    if (toggleViewHeroBtn) {
      toggleViewHeroBtn.style.display = 'none';
    }
  }
}

if (toggleViewHeroBtn) {
  toggleViewHeroBtn.addEventListener('click', toggleView);
}

if (closeBtn) {
  closeBtn.addEventListener('click', () => {
    if (isTerminalView) toggleView();
  });
}

if (minimizeBtn) {
  minimizeBtn.addEventListener('click', () => {
    if (isTerminalView) toggleView();
  });
}

if (maximizeBtn) {
  maximizeBtn.addEventListener('click', () => {
    if (!isTerminalView) toggleView();
  });
}

// Particle animation for hero background
const particlesCanvas = document.getElementById('particles');
if (particlesCanvas) {
  const ctx = particlesCanvas.getContext('2d');
  let particles = [];
  const particleCount = 50;

  function resizeCanvas() {
    particlesCanvas.width = particlesCanvas.offsetWidth;
    particlesCanvas.height = particlesCanvas.offsetHeight;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * particlesCanvas.width;
      this.y = Math.random() * particlesCanvas.height;
      this.size = Math.random() * 3 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > particlesCanvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > particlesCanvas.height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(98, 216, 78, ${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animateParticles() {
    ctx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    requestAnimationFrame(animateParticles);
  }

  animateParticles();
}
