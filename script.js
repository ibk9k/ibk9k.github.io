const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const copyButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");
const year = document.querySelector("#year");
const email = "ibrahim.kazmi.31@gmail.com";

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email copied.";
  } catch {
    copyStatus.textContent = email;
  }

  window.setTimeout(() => {
    copyStatus.textContent = "";
  }, 2400);
});

// Theme Management
const themeToggle = document.getElementById("theme-toggle");
const currentTheme = localStorage.getItem("theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

if (currentTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
} else {
  document.documentElement.setAttribute("data-theme", "light");
}

themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.getAttribute("data-theme");
  const newTheme = theme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});

// Particle Canvas System
const canvas = document.getElementById("neural-canvas");
const container = document.getElementById("profile-container");
const ctx = canvas.getContext("2d");

let width = (canvas.width = container.offsetWidth);
let height = (canvas.height = container.offsetHeight);

window.addEventListener("resize", () => {
  if (container) {
    width = canvas.width = container.offsetWidth;
    height = canvas.height = container.offsetHeight;
  }
});

const particles = [];
const particleCount = 25;
const maxDistance = 65;

class Particle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 2 + 1;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    ctx.fill();
  }
}

for (let i = 0; i < particleCount; i++) {
  particles.push(new Particle());
}

let mouse = { x: null, y: null };
container.addEventListener("mousemove", (e) => {
  const rect = container.getBoundingClientRect();
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
});

container.addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

function animateCanvas() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((p) => {
    p.update();
    p.draw();
  });

  const accentColor = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  const theme = document.documentElement.getAttribute("data-theme") || "light";
  const lineColor = theme === "dark" ? "rgba(56, 189, 248," : "rgba(14, 165, 233,";

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < maxDistance) {
        const alpha = (1 - dist / maxDistance) * 0.15;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = lineColor + alpha + ")";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    if (mouse.x !== null && mouse.y !== null) {
      const dx = particles[i].x - mouse.x;
      const dy = particles[i].y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < maxDistance * 1.5) {
        const alpha = (1 - dist / (maxDistance * 1.5)) * 0.25;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = lineColor + alpha + ")";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animateCanvas);
}

animateCanvas();

// Interactive CLI Terminal
const termInput = document.getElementById("terminal-input");
const termBody = document.getElementById("terminal-body");

if (termInput && termBody) {
  const outputArea = termBody.querySelector(".terminal-output");

  const appendLine = (text, className = "") => {
    const p = document.createElement("p");
    if (className) p.className = className;
    p.innerHTML = text;
    outputArea.appendChild(p);
    termBody.scrollTop = termBody.scrollHeight;
  };

  const commands = {
    help: () => {
      appendLine("Available commands:", "terminal-highlight");
      appendLine("  <span class='terminal-highlight'>about</span>     - Learn about Ibrahim");
      appendLine("  <span class='terminal-highlight'>skills</span>    - List core programming & tech skills");
      appendLine("  <span class='terminal-highlight'>projects</span>  - List recent AI & Web development work");
      appendLine("  <span class='terminal-highlight'>contact</span>   - Get contact credentials");
      appendLine("  <span class='terminal-highlight'>theme</span>     - Toggle Light / Dark appearance mode");
      appendLine("  <span class='terminal-highlight'>clear</span>     - Clear terminal logs");
    },
    about: () => {
      appendLine("Ibrahim Kazmi is a Computer Science undergraduate student at FAST NUCES Karachi, focused on software development and AI/ML algorithms.", "terminal-cmd-response");
    },
    skills: () => {
      appendLine("Languages: Python, JavaScript, TypeScript, C/C++, C#, PHP, SQL, HTML/CSS", "terminal-cmd-response");
      appendLine("AI/ML: PyTorch, TensorFlow, Scikit-learn, Pandas, NumPy, Matplotlib, RAG", "terminal-cmd-response");
      appendLine("Frameworks & Tools: React, Next.js, Node.js, Firebase, Supabase, Git, Postman", "terminal-cmd-response");
    },
    projects: () => {
      appendLine("1. AI Algorithms Suite (Python, Genetic Algorithms, A* Pathfinding)", "terminal-cmd-response");
      appendLine("2. Gym Portal Management System (React, TypeScript, Supabase)", "terminal-cmd-response");
      appendLine("3. Cloud Network Simulation (Python, Pandas, TCP Topologies)", "terminal-cmd-response");
      appendLine("Type 'work' inside the site navigation to scroll to the work grid.", "terminal-highlight");
    },
    contact: () => {
      appendLine("Email: ibrahim.kazmi.31@gmail.com", "terminal-cmd-response");
      appendLine("Phone: +92 318 205 2417", "terminal-cmd-response");
      appendLine("GitHub: github.com/ibk9k", "terminal-cmd-response");
      appendLine("LinkedIn: linkedin.com/in/ibrahim-kazmi-52346b1a0", "terminal-cmd-response");
    },
    theme: () => {
      const toggleBtn = document.getElementById("theme-toggle");
      if (toggleBtn) {
        toggleBtn.click();
        const activeTheme = document.documentElement.getAttribute("data-theme");
        appendLine(`Theme updated to: <span class="terminal-highlight">${activeTheme}</span>`, "terminal-success");
      }
    },
    clear: () => {
      outputArea.innerHTML = "";
    }
  };

  termInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const rawInput = termInput.value;
      const cmd = rawInput.trim().toLowerCase();

      // Echo command
      appendLine(`<span class="terminal-prompt">ikazmi@portfolio:~$</span> ${rawInput}`);

      if (cmd) {
        if (commands[cmd]) {
          commands[cmd]();
        } else {
          appendLine(`command not found: ${rawInput}. Type 'help' for options.`, "terminal-error");
        }
      }

      termInput.value = "";
    }
  });

  // Clicking terminal body focuses the hidden/custom input field
  termBody.addEventListener("click", () => {
    termInput.focus();
  });
}

// Scroll Reveal System using Intersection Observer
const revealElements = document.querySelectorAll(".reveal");
if (revealElements.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target); // Trigger only once
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: "0px 0px -50px 0px"
    }
  );

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });
}






