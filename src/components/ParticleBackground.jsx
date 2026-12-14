import React, { useEffect, useRef } from "react";

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Support High-DPI / Retina displays for razor-sharp rendering
    const dpr = window.devicePixelRatio || 1;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      initParticles();
    };

    // Track mouse position for subtle interactive repulsion
    const mouse = {
      x: null,
      y: null,
      radius: 100,
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", resizeCanvas);

    // Color palette for crisp tiny points
    const particleColors = [
      "rgba(168, 85, 247, ", // #a855f7 purple
      "rgba(129, 140, 248, ", // #818cf8 indigo
      "rgba(236, 72, 153, ",  // #ec4899 pink
      "rgba(99, 102, 241, ",  // #6366f1 violet
      "rgba(196, 181, 253, ", // #c4b5fd light purple
      "rgba(255, 255, 255, ", // crisp white point
    ];

    let particles = [];

    class SharpPointParticle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        // Tiny crisp point size (0.8px - 1.8px)
        this.radius = Math.random() * 1.0 + 0.8;
        // Smooth floating speed
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.colorPrefix = particleColors[Math.floor(Math.random() * particleColors.length)];
        this.baseAlpha = Math.random() * 0.4 + 0.35; // clear crisp opacity (0.35 - 0.75)
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around edges smoothly
        if (this.x < -5) this.x = width + 5;
        if (this.x > width + 5) this.x = -5;
        if (this.y < -5) this.y = height + 5;
        if (this.y > height + 5) this.y = -5;

        // Subtle mouse interaction
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius && distance > 0) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= forceDirectionX * force * 1.5;
            this.y -= forceDirectionY * force * 1.5;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${this.colorPrefix}${this.baseAlpha})`;
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const count = Math.min(
        Math.floor((width * height) / 10000),
        100
      );
      const minCount = Math.max(count, 45);
      for (let i = 0; i < minCount; i++) {
        particles.push(new SharpPointParticle());
      }
    };

    // Initial setup
    resizeCanvas();

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
};

export default ParticleBackground;
