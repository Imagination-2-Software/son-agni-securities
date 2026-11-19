import React, { useEffect, useRef } from 'react';

interface TacticalRadarCanvasProps {
  className?: string;
  intensity?: number;
}

export const TacticalRadarCanvas: React.FC<TacticalRadarCanvasProps> = ({
  className = '',
  intensity = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let angle = 0;

    // Tactical simulated blip locations (coordinates relative to center)
    const blips = [
      { r: 0.35, theta: 0.6, pulse: 0, label: "POST-A1", active: true },
      { r: 0.65, theta: 2.1, pulse: 0, label: "HQ-VNS", active: true },
      { r: 0.82, theta: 3.8, pulse: 0, label: "GATE-04", active: true },
      { r: 0.52, theta: 4.9, pulse: 0, label: "PATROL-02", active: true },
      { r: 0.22, theta: 5.6, pulse: 0, label: "CMD-CTR", active: true },
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const centerX = width / 2;
      const centerY = height / 2;
      const maxRadius = Math.min(centerX, centerY) * 0.92;

      ctx.clearRect(0, 0, width, height);

      // Radar rings
      ctx.lineWidth = 1;
      const rings = [0.25, 0.5, 0.75, 1];
      rings.forEach((ratio) => {
        ctx.beginPath();
        ctx.arc(centerX, centerY, maxRadius * ratio, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(215, 25, 32, ${0.12 * intensity})`;
        ctx.stroke();
      });

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(centerX - maxRadius, centerY);
      ctx.lineTo(centerX + maxRadius, centerY);
      ctx.moveTo(centerX, centerY - maxRadius);
      ctx.lineTo(centerX, centerY + maxRadius);
      ctx.strokeStyle = `rgba(215, 25, 32, ${0.18 * intensity})`;
      ctx.setLineDash([3, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Angular degree tick marks
      for (let deg = 0; deg < 360; deg += 30) {
        const rad = (deg * Math.PI) / 180;
        const x1 = centerX + Math.cos(rad) * (maxRadius - 6);
        const y1 = centerY + Math.sin(rad) * (maxRadius - 6);
        const x2 = centerX + Math.cos(rad) * maxRadius;
        const y2 = centerY + Math.sin(rad) * maxRadius;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(215, 25, 32, ${0.3 * intensity})`;
        ctx.stroke();
      }

      // Radar Sweep Fan
      const sweepGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        maxRadius
      );
      sweepGradient.addColorStop(0, 'rgba(215, 25, 32, 0.2)');
      sweepGradient.addColorStop(1, 'rgba(215, 25, 32, 0.0)');

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, maxRadius, angle - 0.45, angle);
      ctx.closePath();
      ctx.fillStyle = sweepGradient;
      ctx.fill();

      // Leading beam edge
      const beamX = centerX + Math.cos(angle) * maxRadius;
      const beamY = centerY + Math.sin(angle) * maxRadius;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(beamX, beamY);
      ctx.strokeStyle = `rgba(255, 77, 77, ${0.65 * intensity})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // Draw blips
      blips.forEach((blip) => {
        const blipRadius = blip.r * maxRadius;
        const bx = centerX + Math.cos(blip.theta) * blipRadius;
        const by = centerY + Math.sin(blip.theta) * blipRadius;

        // Calculate angular difference to sweep beam
        let diff = (angle - blip.theta) % (Math.PI * 2);
        if (diff < 0) diff += Math.PI * 2;

        // When sweep hits blip, excite pulse
        if (diff < 0.1) {
          blip.pulse = 1.0;
        } else {
          blip.pulse = Math.max(0, blip.pulse - 0.015);
        }

        // Draw blip dot
        ctx.beginPath();
        ctx.arc(bx, by, 3, 0, Math.PI * 2);
        ctx.fillStyle = blip.pulse > 0.1 ? '#FFFFFF' : '#D71920';
        ctx.fill();

        // Draw pulse wave if excited
        if (blip.pulse > 0.05) {
          ctx.beginPath();
          ctx.arc(bx, by, 3 + (1 - blip.pulse) * 16, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(215, 25, 32, ${blip.pulse * 0.8})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Blip label
          ctx.fillStyle = `rgba(255, 255, 255, ${blip.pulse})`;
          ctx.font = '8px "Space Grotesk", monospace';
          ctx.fillText(blip.label, bx + 6, by - 6);
        }
      });

      // Central core
      ctx.beginPath();
      ctx.arc(centerX, centerY, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#D71920';
      ctx.fill();

      angle = (angle + 0.02) % (Math.PI * 2);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full pointer-events-none ${className}`}
      style={{ display: 'block' }}
    />
  );
};
