
import { useEffect, useRef } from "react";

function ParticleBackground() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const parent = canvas.parentElement;
        const ctx = canvas.getContext("2d");

        let width = 0;
        let height = 0;
        let particles = [];
        let animationId;

        const isMobile = window.matchMedia("(max-width: 768px)").matches;

        const mouse = {
            x: null,
            y: null,
            radius: 170
        };

        const resizeCanvas = () => {
            const rect = parent.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            width = rect.width;
            height = rect.height;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = Math.min(
                Math.floor((width * height) / (isMobile ? 12000 : 8500)),
                isMobile ? 75 : 150
            );

            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 1.7 + 0.7
            }));
        };

        const handleMouseMove = (event) => {
            const rect = canvas.getBoundingClientRect();

            mouse.x = event.clientX - rect.left;
            mouse.y = event.clientY - rect.top;
        };

        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            particles.forEach((particle) => {
                particle.vx += (Math.random() - 0.5) * 0.008;
                particle.vy += (Math.random() - 0.5) * 0.008;

                if (mouse.x !== null && !isMobile) {
                    const dx = mouse.x - particle.x;
                    const dy = mouse.y - particle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < mouse.radius && distance > 0) {
                        const force =
                            (1 - distance / mouse.radius) * 0.018;

                        particle.vx += (dx / distance) * force;
                        particle.vy += (dy / distance) * force;
                    }
                }

                const speed = Math.sqrt(
                    particle.vx * particle.vx +
                    particle.vy * particle.vy
                );

                if (speed > 0.65) {
                    particle.vx = (particle.vx / speed) * 0.65;
                    particle.vy = (particle.vy / speed) * 0.65;
                }

                particle.vx *= 0.995;
                particle.vy *= 0.995;

                particle.x += particle.vx;
                particle.y += particle.vy;

                if (particle.x < 0) particle.x = width;
                if (particle.x > width) particle.x = 0;
                if (particle.y < 0) particle.y = height;
                if (particle.y > height) particle.y = 0;

                ctx.beginPath();
                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = "rgba(255, 125, 55, 0.9)";
                ctx.shadowBlur = 12;
                ctx.shadowColor = "#FF5A1F";
                ctx.fill();
                ctx.shadowBlur = 0;
            });

            particles.forEach((particle, i) => {
                for (let j = i + 1; j < particles.length; j++) {
                    const other = particles[j];

                    const dx = particle.x - other.x;
                    const dy = particle.y - other.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 135) {
                        ctx.beginPath();
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(other.x, other.y);

                        ctx.strokeStyle = `rgba(255, 110, 40, ${
                            (1 - distance / 135) * 0.25
                        })`;

                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }

                if (mouse.x !== null && !isMobile) {
                    const dx = particle.x - mouse.x;
                    const dy = particle.y - mouse.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 190) {
                        ctx.beginPath();
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(mouse.x, mouse.y);

                        ctx.strokeStyle = `rgba(255, 125, 55, ${
                            (1 - distance / 190) * 0.65
                        })`;

                        ctx.lineWidth = 0.9;
                        ctx.stroke();
                    }
                }
            });

            if (mouse.x !== null && !isMobile) {
                const glow = ctx.createRadialGradient(
                    mouse.x,
                    mouse.y,
                    0,
                    mouse.x,
                    mouse.y,
                    100
                );

                glow.addColorStop(0, "rgba(255, 90, 31, 0.12)");
                glow.addColorStop(1, "rgba(255, 90, 31, 0)");

                ctx.fillStyle = glow;
                ctx.fillRect(
                    mouse.x - 100,
                    mouse.y - 100,
                    200,
                    200
                );
            }

            animationId = requestAnimationFrame(animate);
        };

        resizeCanvas();
        animate();

        const observer = new ResizeObserver(resizeCanvas);
        observer.observe(parent);

        parent.addEventListener("mousemove", handleMouseMove);
        parent.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            cancelAnimationFrame(animationId);
            observer.disconnect();
            parent.removeEventListener("mousemove", handleMouseMove);
            parent.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return <canvas ref={canvasRef} className="particle-canvas" />;
}

export default ParticleBackground;
