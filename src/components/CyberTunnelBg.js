import { html, useEffect, useRef, motion } from '../lib/reactBridge.js';

export function CyberTunnelBg({ activeColor = '#A855F7' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let offset = 0;
    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 97) % 100,
      y: (i * 53) % 100,
      r: 0.9 + (i % 3) * 0.65,
      speed: 0.08 + (i % 5) * 0.04,
      alpha: 0.2 + (i % 4) * 0.14,
    }));

    const render = () => {
      offset = (offset + 0.0045) % 1;

      // Deep midnight-purple / indigo base gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, '#0D0620');
      bgGrad.addColorStop(0.5, '#140930');
      bgGrad.addColorStop(1, '#1A0B3B');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Vanishing center & inner cyber-room portal rectangle
      const cx = width * 0.5;
      const cy = height * 0.5;
      const innerW = width * 0.34;
      const innerH = height * 0.42;
      const ix0 = cx - innerW / 2;
      const ix1 = cx + innerW / 2;
      const iy0 = cy - innerH / 2;
      const iy1 = cy + innerH / 2;

      // Central ambient glow behind "AI"
      const centerGlow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.48);
      centerGlow.addColorStop(0, 'rgba(139, 92, 246, 0.28)');
      centerGlow.addColorStop(0.38, 'rgba(168, 85, 247, 0.11)');
      centerGlow.addColorStop(0.75, 'rgba(26, 11, 59, 0.03)');
      centerGlow.addColorStop(1, 'rgba(13, 6, 32, 0)');
      ctx.fillStyle = centerGlow;
      ctx.fillRect(0, 0, width, height);

      // Perspective helper: t in [0, 1] maps from inner portal (0) to screen outer edge (1)
      // Non-linear spacing creates authentic 3D perspective depth
      const projectT = (t) => Math.pow(t, 2.05);

      const numDepthSlices = 14;
      const numWallRows = 10;
      const numFloorCols = 12;

      ctx.save();
      ctx.lineWidth = 1;

      // Draw longitudinal lines from inner portal corners & edges outward to screen edges
      // Left wall horizontal-in-3D perspective lines
      for (let i = 0; i <= numWallRows; i++) {
        const frac = i / numWallRows;
        const innerY = iy0 + frac * innerH;
        const outerY = frac * height;

        const grad = ctx.createLinearGradient(0, outerY, ix0, innerY);
        grad.addColorStop(0, 'rgba(217, 70, 239, 0.52)');
        grad.addColorStop(0.6, 'rgba(168, 85, 247, 0.28)');
        grad.addColorStop(1, 'rgba(139, 92, 246, 0.06)');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, outerY);
        ctx.lineTo(ix0, innerY);
        ctx.stroke();

        // Right wall perspective lines
        const gradR = ctx.createLinearGradient(width, outerY, ix1, innerY);
        gradR.addColorStop(0, 'rgba(217, 70, 239, 0.52)');
        gradR.addColorStop(0.6, 'rgba(168, 85, 247, 0.28)');
        gradR.addColorStop(1, 'rgba(139, 92, 246, 0.06)');
        ctx.strokeStyle = gradR;
        ctx.beginPath();
        ctx.moveTo(width, outerY);
        ctx.lineTo(ix1, innerY);
        ctx.stroke();
      }

      // Subtle ceiling & floor longitudinal perspective lines
      for (let i = 1; i < numFloorCols; i++) {
        const frac = i / numFloorCols;
        const innerX = ix0 + frac * innerW;
        const outerX = frac * width;

        const gradTop = ctx.createLinearGradient(outerX, 0, innerX, iy0);
        gradTop.addColorStop(0, 'rgba(168, 85, 247, 0.28)');
        gradTop.addColorStop(1, 'rgba(139, 92, 246, 0.03)');
        ctx.strokeStyle = gradTop;
        ctx.beginPath();
        ctx.moveTo(outerX, 0);
        ctx.lineTo(innerX, iy0);
        ctx.stroke();

        const gradBot = ctx.createLinearGradient(outerX, height, innerX, iy1);
        gradBot.addColorStop(0, 'rgba(217, 70, 239, 0.34)');
        gradBot.addColorStop(1, 'rgba(139, 92, 246, 0.04)');
        ctx.strokeStyle = gradBot;
        ctx.beginPath();
        ctx.moveTo(outerX, height);
        ctx.lineTo(innerX, iy1);
        ctx.stroke();
      }

      // Animated depth slices (vertical ribs on left/right walls + faint ceiling/floor)
      for (let s = 0; s < numDepthSlices; s++) {
        const rawT = ((s + offset) / numDepthSlices) % 1;
        const p = projectT(rawT);

        const xL = ix0 * (1 - p);
        const xR = ix1 + (width - ix1) * p;
        const yT = iy0 * (1 - p);
        const yB = iy1 + (height - iy1) * p;

        const alpha = 0.08 + p * 0.5;
        ctx.lineWidth = 0.8 + p * 1.1;

        // Bright glowing left & right side wall vertical grid ribs
        ctx.strokeStyle = `rgba(217, 70, 239, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(xL, yT);
        ctx.lineTo(xL, yB);
        ctx.moveTo(xR, yT);
        ctx.lineTo(xR, yB);
        ctx.stroke();

        // Subtle ceiling & floor cross ribs
        ctx.strokeStyle = `rgba(168, 85, 247, ${(alpha * 0.42).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(xL, yT);
        ctx.lineTo(xR, yT);
        ctx.moveTo(xL, yB);
        ctx.lineTo(xR, yB);
        ctx.stroke();
      }

      // Glowing corner edge rails emphasizing the 3D tunnel walls
      const corners = [
        [0, 0, ix0, iy0],
        [width, 0, ix1, iy0],
        [0, height, ix0, iy1],
        [width, height, ix1, iy1],
      ];
      ctx.lineWidth = 1.6;
      corners.forEach(([x0, y0, x1, y1]) => {
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, 'rgba(232, 121, 249, 0.72)');
        g.addColorStop(1, 'rgba(139, 92, 246, 0.08)');
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      });

      // Subtle floating cyber particles
      particles.forEach((pt, idx) => {
        pt.y = (pt.y - pt.speed + 100) % 100;
        const px = (pt.x / 100) * width;
        const py = (pt.y / 100) * height;
        ctx.fillStyle = idx % 2 === 0
          ? `rgba(217, 70, 239, ${pt.alpha})`
          : `rgba(56, 189, 248, ${pt.alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(px, py, pt.r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return html`
    <div className="fixed inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
      <canvas ref=${canvasRef} className="absolute inset-0 w-full h-full" />

      <!-- Side Wall Neon Vignette Depth Wash -->
      <div
        className="absolute inset-0"
        style=${{
          background:
            'radial-gradient(ellipse 68% 64% at 50% 50%, transparent 45%, rgba(10, 4, 24, 0.62) 100%)',
        }}
      />

      <!-- Dynamic Active Branch Ambient Aura -->
      <div
        className="absolute inset-0 transition-all duration-700"
        style=${{
          background: `radial-gradient(circle at 52% 48%, ${activeColor}1c 0%, transparent 55%)`,
        }}
      />

      <!-- Massive Luminous Neon-Violet "AI" Centerpiece Watermark -->
      <div className="absolute inset-0 flex items-center justify-center">
        <${motion.div}
          animate=${{ scale: [1, 1.025, 1], opacity: [0.85, 1, 0.85] }}
          transition=${{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex items-center justify-center"
        >
          <!-- Outer Violet Halo -->
          <div
            className="absolute w-[340px] h-[240px] md:w-[520px] md:h-[340px] rounded-full blur-[95px]"
            style=${{
              background:
                'radial-gradient(circle, rgba(168, 85, 247, 0.42) 0%, rgba(217, 70, 239, 0.18) 50%, transparent 75%)',
            }}
          />
          <span
            className="ai-watermark font-display font-extrabold tracking-tight select-none leading-none"
            style=${{
              fontSize: 'clamp(13rem, 27vw, 25rem)',
              letterSpacing: '-0.04em',
            }}
          >
            AI
          </span>
        </${motion.div}>
      </div>

      <!-- Subtle CRT / Holographic Scanlines -->
      <div className="holo-scanlines absolute inset-0 opacity-25" />
    </div>
  `;
}
