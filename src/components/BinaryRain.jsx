import React, { useEffect, useRef } from 'react';

const BinaryRain = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        const fontSize = 16;
        let columns = Math.ceil(width / fontSize);
        let drops = [];

        // Initialize drops
        const initDrops = () => {
            columns = Math.ceil(width / fontSize);
            drops = [];
            for (let i = 0; i < columns; i++) {
                drops[i] = {
                    x: i * fontSize,
                    y: Math.random() * -height,
                    speed: Math.random() * 2 + 2,
                    value: Math.random() > 0.5 ? "1" : "0"
                };
            }
        };

        initDrops();

        const mouse = { x: -1000, y: -1000 };

        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initDrops();
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handleResize);

        let animationId;

        const draw = () => {
            // Trail effect - slightly transparent black rectangle
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, width, height);

            ctx.font = `${fontSize}px "JetBrains Mono"`;

            for (let i = 0; i < drops.length; i++) {
                const drop = drops[i];

                // Randomly change character
                if (Math.random() > 0.95) {
                    drop.value = Math.random() > 0.5 ? "1" : "0";
                }

                // Mouse interaction calculation
                const dx = drop.x - mouse.x;
                const dy = drop.y - mouse.y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                const interactionRadius = 100;

                let charColor = '#00FF41';
                let offsetX = 0;
                let offsetY = 0;

                if (dist < interactionRadius) {
                    charColor = '#FFFFFF'; // Glow brighter (White)
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = '#00FF41';

                    // Scattering effect: simple push away from mouse
                    const force = (interactionRadius - dist) / interactionRadius;
                    const angle = Math.atan2(dy, dx);
                    const pushDistance = force * 20;

                    offsetX = Math.cos(angle) * pushDistance;
                    offsetY = Math.sin(angle) * pushDistance;
                } else {
                    ctx.shadowBlur = 0;
                }

                ctx.fillStyle = charColor;
                // Draw the character
                ctx.fillText(drop.value, drop.x + offsetX, drop.y + offsetY);

                // Reset shadow for next iteration if needed
                ctx.shadowBlur = 0;

                // Move drop
                drop.y += drop.speed;

                // Reset drop to top
                if (drop.y > height && Math.random() > 0.975) {
                    drop.y = -20;
                    // Randomize speed again for variety
                    drop.speed = Math.random() * 2 + 2;
                }
            }
            animationId = requestAnimationFrame(draw);
        };

        animationId = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0 bg-black"
        />
    );
};

export default BinaryRain;
