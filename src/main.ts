import './index.css';

function initBackground() {
  const canvas = document.createElement('canvas');
  canvas.id = 'bg-canvas';
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.zIndex = '-1';
  canvas.style.opacity = '0.3';
  canvas.style.pointerEvents = 'none';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resize);
  resize();

  const lines: string[] = [
    'npm run build',
    'deploying smart contract...',
    'await model.generateContent()',
    'system sequence initiated.',
    'training weights: 99%',
    'bypass complete.',
    'matrix loaded.'
  ];

  const drops: {x: number, y: number, text: string, speed: number}[] = [];
  for (let i = 0; i < 20; i++) {
    drops.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      text: lines[Math.floor(Math.random() * lines.length)],
      speed: 0.5 + Math.random() * 1.5
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#10B981'; // green neon
    ctx.font = '14px JetBrains Mono, monospace';
    
    drops.forEach(drop => {
      ctx.fillText(drop.text, drop.x, drop.y);
      drop.y -= drop.speed;
      if (drop.y < -20) {
        drop.y = canvas.height + 20;
        drop.text = lines[Math.floor(Math.random() * lines.length)];
      }
    });

    requestAnimationFrame(draw);
  }
  draw();
}

initBackground();
