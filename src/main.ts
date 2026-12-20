import "./styles.css";

interface Particle {
  x: number;
  y: number;
  color: string;
  size: number;
  speedX: number;
  speedY: number;
}

function initParticleCanvas(): void {
  const canvas = document.getElementById("particleCanvas") as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let particles: Particle[] = [];
  let rafId = 0;

  const mouse: { x: number | null; y: number | null } = {
    x: null,
    y: null,
  };

  function createParticle(): Particle {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      color: Math.random() > 0.5 ? "#a78bfa" : "#2dd4bf",
      size: Math.random() * 2 + 0.5,
      speedX: Math.random() * 0.5 - 0.25,
      speedY: Math.random() * 0.5 - 0.25,
    };
  }

  function initParticles(): void {
    const particleCount = width < 768 ? 40 : 70;
    particles = Array.from({ length: particleCount }, createParticle);
  }

  function resize(): void {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas!.width = Math.floor(width * dpr);
    canvas!.height = Math.floor(height * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("mousemove", (event: MouseEvent) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  });

  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  function updateParticle(p: Particle): void {
    p.x += p.speedX;
    p.y += p.speedY;

    if (mouse.x !== null && mouse.y !== null) {
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const maxDistance = 150;

      if (distance > 0 && distance < maxDistance) {
        const forceDirectionX = dx / distance;
        const forceDirectionY = dy / distance;
        const force = (maxDistance - distance) / maxDistance;
        p.x += forceDirectionX * force * 1.0;
        p.y += forceDirectionY * force * 1.0;
      }
    }

    if (p.x > width) p.x = 0;
    if (p.x < 0) p.x = width;
    if (p.y > height) p.y = 0;
    if (p.y < 0) p.y = height;
  }

  function animate(): void {
    ctx!.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      updateParticle(p);

      ctx!.fillStyle = p.color;
      ctx!.globalAlpha = 0.6;
      ctx!.beginPath();
      ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx!.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
          ctx!.beginPath();
          ctx!.strokeStyle = p.color;
          ctx!.globalAlpha = 0.15;
          ctx!.lineWidth = 0.5;
          ctx!.moveTo(p.x, p.y);
          ctx!.lineTo(q.x, q.y);
          ctx!.stroke();
        }
      }
    }

    ctx!.globalAlpha = 1;
    rafId = window.requestAnimationFrame(animate);
  }

  resize();
  initParticles();
  animate();

  window.addEventListener("resize", () => {
    resize();
    initParticles();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
    } else {
      window.cancelAnimationFrame(rafId);
      animate();
    }
  });
}

function initAeroCard(): void {
  const cardContainer = document.getElementById("card-container");
  const card = document.getElementById("aero-card");
  if (!cardContainer || !card) return;
  const orb = document.getElementById("orb");

  let lastRotateX = 0;
  let lastRotateY = 0;

  cardContainer.addEventListener("mousemove", (event: MouseEvent) => {
    const rect = cardContainer.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    lastRotateX = ((y - centerY) / 60) * -1;
    lastRotateY = (x - centerX) / 60;

    card.style.transform = `rotateX(${lastRotateX}deg) rotateY(${lastRotateY}deg) scale3d(1.005, 1.005, 1.005)`;

    if (orb) {
      const orbX = (x - centerX) / 40;
      const orbY = (y - centerY) / 40;
      orb.style.transform = `translate(${orbX}px, ${orbY}px)`;
    }
  });

  cardContainer.addEventListener("mouseleave", () => {
    lastRotateX = 0;
    lastRotateY = 0;
    card.style.transform = "rotateX(0) rotateY(0) scale3d(1, 1, 1)";
    if (orb) {
      orb.style.transform = "translate(0, 0)";
    }
  });

  cardContainer.addEventListener("mousedown", (event: MouseEvent) => {
    if ((event.target as HTMLElement | null)?.closest("a, button")) return;
    card.style.transform = `rotateX(${lastRotateX}deg) rotateY(${lastRotateY}deg) scale3d(0.99, 0.99, 0.99)`;
  });

  cardContainer.addEventListener("mouseup", (event: MouseEvent) => {
    if ((event.target as HTMLElement | null)?.closest("a, button")) return;
    card.style.transform = `rotateX(${lastRotateX}deg) rotateY(${lastRotateY}deg) scale3d(1.005, 1.005, 1.005)`;
  });
}

function initProjectGlow(): void {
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
