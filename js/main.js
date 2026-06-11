// ===== CONFETTI ENGINE =====
function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#ff6b6b','#ffd200','#00b894','#6c5ce7','#fd79a8','#74b9ff','#ff7675','#55efc4'];
  const pieces = [];

  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 12 + 6,
      h: Math.random() * 20 + 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      speed: Math.random() * 4 + 2,
      rotSpeed: Math.random() * 4 - 2,
      opacity: Math.random() * 0.6 + 0.4,
    });
  }

  let frame = 0;
  const maxFrames = 300;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.opacity * (1 - frame / maxFrames);
      ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      p.y += p.speed;
      p.rotation += p.rotSpeed;
      p.x += Math.sin(frame * 0.05 + p.speed) * 1.5;
    });
    frame++;
    if (frame < maxFrames) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

// ===== FLOATING EMOJIS =====
function spawnEmojis(emojiList) {
  const container = document.getElementById('floatingEmojis');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const span = document.createElement('span');
    span.textContent = emojiList[Math.floor(Math.random() * emojiList.length)];
    span.className = 'floating-emoji';
    span.style.left = Math.random() * 100 + 'vw';
    span.style.animationDuration = (Math.random() * 10 + 6) + 's';
    span.style.animationDelay = (Math.random() * 8) + 's';
    span.style.fontSize = (Math.random() * 24 + 16) + 'px';
    container.appendChild(span);
  }
}

// ===== RESIZE CANVAS =====
window.addEventListener('resize', () => {
  const canvas = document.getElementById('confettiCanvas');
  if (canvas) { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
});
