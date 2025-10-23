const canvas = document.createElement('canvas');
document.body.prepend(canvas);
const ctx = canvas.getContext('2d');
canvas.style.position = 'fixed';
canvas.style.top = 0;
canvas.style.left = 0;
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.zIndex = '-1';

let w, h, points = [];
function resize() {
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
  points = Array.from({length: 80}, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.7,
    vy: (Math.random() - 0.5) * 0.7
  }));
}
window.addEventListener('resize', resize);
resize();

function draw() {
  ctx.fillStyle = 'rgba(0, 10, 30, 0.3)';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(0,150,255,0.3)';
  for (let i = 0; i < points.length; i++) {
    let p = points[i];
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > w) p.vx *= -1;
    if (p.y < 0 || p.y > h) p.vy *= -1;
    for (let j = i + 1; j < points.length; j++) {
      let q = points[j];
      let dx = p.x - q.x, dy = p.y - q.y, dist = dx * dx + dy * dy;
      if (dist < 15000) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(draw);
}
draw();
