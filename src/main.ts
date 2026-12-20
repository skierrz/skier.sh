import "./styles.css";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

const TEAL = "#2dd4bf";
const PURPLE = "#a78bfa";

function initParticleCanvas(): void {
  const canvas = document.getElementById("particleCanvas") as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = window.innerWidth;
  let height = window.innerHeight;
  let particles: Particle[] = [];
  let rafId = 0;

  function buildParticles(): void {
    const area = width * height;
    const count = Math.max(18, Math.min(44, Math.round(area / 32000)));
    particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      radius: Math.random() * 1.35 + 0.85,
      color: idx % 2 === 0 ? TEAL : PURPLE,
    }));
  }

  function resize(): void {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.floor(width * dpr);
    canvas!.height = Math.floor(height * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildParticles();
  }

  function renderFrame(step: boolean): void {
    ctx!.clearRect(0, 0, width, height);
    const linkDist = width < 640 ? 105 : 140;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      if (step) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));
      }

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.14;
          ctx!.beginPath();
          ctx!.strokeStyle =
            p.color === TEAL
              ? `rgba(45, 212, 191, ${alpha.toFixed(3)})`
              : `rgba(167, 139, 250, ${alpha.toFixed(3)})`;
          ctx!.lineWidth = 0.8;
          ctx!.moveTo(p.x, p.y);
          ctx!.lineTo(q.x, q.y);
          ctx!.stroke();
        }
      }

      ctx!.beginPath();
      ctx!.fillStyle = p.color;
      ctx!.globalAlpha = 0.65;
      ctx!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx!.fill();
      ctx!.globalAlpha = 1;
    }
  }

  function loop(): void {
    renderFrame(true);
    rafId = window.requestAnimationFrame(loop);
  }

  resize();
  if (prefersReducedMotion) {
    renderFrame(false);
  } else {
    loop();
  }

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resize();
      if (prefersReducedMotion) {
        renderFrame(false);
      }
    }, 120);
  });

  document.addEventListener("visibilitychange", () => {
    if (prefersReducedMotion) return;
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
    } else {
      window.cancelAnimationFrame(rafId);
      loop();
    }
  });
}

function initAeroCard(): void {
  const card = document.getElementById("aero-card");
  if (!card) return;
  const orb = document.getElementById("orb");

  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (!finePointer) return;

  let lastRotateX = 0;
  let lastRotateY = 0;

  card.addEventListener("mousemove", (event: MouseEvent) => {
    const rect = card.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);

    lastRotateX = -dy / 60;
    lastRotateY = dx / 60;

    card.style.transform = `rotateX(${lastRotateX.toFixed(4)}deg) rotateY(${lastRotateY.toFixed(4)}deg) scale3d(1.005, 1.005, 1.005)`;
    if (orb) {
      orb.style.transform = `translate(${(dx / 40).toFixed(2)}px, ${(dy / 40).toFixed(2)}px)`;
    }
  });

  card.addEventListener("mousedown", () => {
    card.style.transform = `rotateX(${lastRotateX.toFixed(4)}deg) rotateY(${lastRotateY.toFixed(4)}deg) scale3d(0.99, 0.99, 0.99)`;
  });

  card.addEventListener("mouseup", () => {
    card.style.transform = `rotateX(${lastRotateX.toFixed(4)}deg) rotateY(${lastRotateY.toFixed(4)}deg) scale3d(1.005, 1.005, 1.005)`;
  });

  card.addEventListener("mouseleave", () => {
    lastRotateX = 0;
    lastRotateY = 0;
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    if (orb) {
      orb.style.transform = "translate(0px, 0px)";
    }
  });
}

function initProjectGlow(): void {
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (!finePointer) return;

  const cards = document.querySelectorAll<HTMLElement>(".project-card");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (event: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${(event.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty("--my", `${(event.clientY - rect.top).toFixed(1)}px`);
    });
  });
}

initParticleCanvas();
initAeroCard();
initProjectGlow();
