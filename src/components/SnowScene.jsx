import { useEffect, useRef } from 'react';
import './SnowScene.css';

const PETAL_COLOURS = [
  '244, 163, 186',
  '238, 183, 210',
  '204, 184, 238',
  '255, 203, 214',
  '247, 181, 197',
];

function drawSparkle(ctx, x, y, size, alpha, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const radius = i % 2 === 0 ? size : size * 0.22;
    const angle = (i * Math.PI) / 4;
    ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPetal(ctx, petal) {
  const s = petal.size;
  ctx.save();
  ctx.translate(petal.x, petal.y);
  ctx.rotate(petal.rot);
  ctx.fillStyle = `rgba(${petal.colour}, ${petal.alpha})`;
  ctx.beginPath();
  ctx.moveTo(0, -s * 1.3);
  ctx.bezierCurveTo(s * 0.95, -s * 0.8, s * 0.9, s * 0.15, 0, s * 0.9);
  ctx.bezierCurveTo(-s * 0.9, s * 0.15, -s * 0.95, -s * 0.8, 0, -s * 1.3);
  ctx.fill();
  ctx.fillStyle = `rgba(255, 255, 255, ${petal.alpha * 0.34})`;
  ctx.beginPath();
  ctx.ellipse(-s * 0.18, -s * 0.32, s * 0.24, s * 0.5, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Canvas layer with gently falling snow, a few drifting rose petals and
 * twinkling sparkles. It is purely decorative and never blocks clicks.
 * With `prefers-reduced-motion: reduce`, a calm static frame is drawn.
 */
export default function SnowScene({ className = '', density = 1, petals = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = motionQuery.matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes = [];
    let petalsList = [];
    let sparkles = [];
    let rafId = 0;
    let lastTime = 0;
    let elapsed = 0;

    const buildScene = () => {
      const flakeTarget = reduced
        ? Math.min(38, Math.max(14, width / 30))
        : Math.min(104, Math.max(36, width / 13)) * density;
      const flakeCount = Math.round(flakeTarget);

      flakes = Array.from({ length: flakeCount }, () => {
        const r = 1 + Math.pow(Math.random(), 2.1) * 4.2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r,
          speed: 13 + r * 8 + Math.random() * 19,
          wind: (Math.random() - 0.5) * 9,
          sway: 8 + Math.random() * 24,
          swaySpeed: 0.35 + Math.random() * 0.85,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.3 + Math.random() * 0.55,
          twinkle: 0.5 + Math.random() * 1.4,
        };
      });

      const petalTarget = petals
        ? reduced
          ? Math.min(5, Math.round(width / 240))
          : Math.min(14, Math.max(5, width / 125)) * density
        : 0;
      const petalCount = Math.round(petalTarget);

      petalsList = Array.from({ length: petalCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 5.5 + Math.random() * 7,
        speed: 17 + Math.random() * 23,
        wind: -7 + Math.random() * 17,
        sway: 14 + Math.random() * 26,
        swaySpeed: 0.45 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 1.15,
        alpha: 0.22 + Math.random() * 0.3,
        colour: PETAL_COLOURS[Math.floor(Math.random() * PETAL_COLOURS.length)],
      }));

      const sparkleCount = reduced ? 7 : Math.min(18, Math.max(8, Math.round(width / 85)));
      sparkles = Array.from({ length: sparkleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.92,
        size: 1.6 + Math.random() * 2.9,
        phase: Math.random() * Math.PI * 2,
        speed: 0.55 + Math.random() * 1.25,
        warm: Math.random() > 0.68,
        baseAlpha: 0.35 + Math.random() * 0.45,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
      draw();
    };

    const update = (dt) => {
      flakes.forEach((flake) => {
        flake.y += flake.speed * dt;
        flake.x +=
          (flake.wind + Math.sin(elapsed * flake.swaySpeed + flake.phase) * flake.sway) * dt;
        if (flake.y - flake.r > height + 8) {
          flake.y = -flake.r * 2 - Math.random() * 30;
          flake.x = Math.random() * width;
        }
        if (flake.x < -24) flake.x = width + 24;
        if (flake.x > width + 24) flake.x = -24;
      });

      petalsList.forEach((petal) => {
        petal.y += petal.speed * dt;
        petal.x +=
          (petal.wind + Math.sin(elapsed * petal.swaySpeed + petal.phase) * petal.sway) * dt;
        petal.rot += petal.rotSpeed * dt;
        if (petal.y - petal.size * 2 > height + 10) {
          petal.y = -petal.size * 3 - Math.random() * 40;
          petal.x = Math.random() * width;
        }
        if (petal.x < -28) petal.x = width + 28;
        if (petal.x > width + 28) petal.x = -28;
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Distant twinkling sparkles.
      sparkles.forEach((sparkle) => {
        const pulse = reduced ? 0.8 : 0.42 + 0.58 * Math.abs(Math.sin(elapsed * sparkle.speed + sparkle.phase));
        drawSparkle(
          ctx,
          sparkle.x,
          sparkle.y,
          sparkle.size,
          sparkle.baseAlpha * pulse,
          sparkle.warm ? '255, 232, 198' : '255, 255, 255',
        );
      });

      // Rose petals drift behind the snow.
      petalsList.forEach((petal) => drawPetal(ctx, petal));

      // Snowflakes: a soft tinted halo plus a bright, slightly glowing core.
      flakes.forEach((flake) => {
        const twinkle = reduced ? 1 : 0.82 + 0.18 * Math.sin(elapsed * flake.twinkle + flake.phase);
        ctx.fillStyle = `rgba(208, 172, 232, ${flake.alpha * 0.26 * twinkle})`;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r * 2.15, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const tick = (timestamp) => {
      if (!lastTime) lastTime = timestamp;
      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      lastTime = timestamp;
      elapsed += dt;
      update(dt);
      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      window.cancelAnimationFrame(rafId);
      lastTime = 0;
      if (reduced) {
        draw();
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionChange = (event) => {
      reduced = event.matches;
      buildScene();
      start();
    };

    resize();
    start();
    window.addEventListener('resize', resize);
    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', handleMotionChange);
    } else if (typeof motionQuery.addListener === 'function') {
      motionQuery.addListener(handleMotionChange);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (typeof motionQuery.removeEventListener === 'function') {
        motionQuery.removeEventListener('change', handleMotionChange);
      } else if (typeof motionQuery.removeListener === 'function') {
        motionQuery.removeListener(handleMotionChange);
      }
    };
  }, [density, petals]);

  return <canvas ref={canvasRef} className={`snow-scene ${className}`.trim()} aria-hidden="true" />;
}
