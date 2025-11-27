import React, { useEffect, useRef } from 'react';

interface OrbProps {
    className?: string;
    color1?: string;
    color2?: string;
    color3?: string;
    size?: number;
    blur?: number;
}

export const Orb: React.FC<OrbProps> = ({
    className = '',
    color1 = '#1E40AF',
    color2 = '#FACC15',
    color3 = '#60A5FA',
    size = 600,
    blur = 100
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let time = 0;

        const animate = () => {
            time += 0.005;

            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Create gradient orbs
            const orb1X = canvas.width / 2 + Math.sin(time) * 100;
            const orb1Y = canvas.height / 2 + Math.cos(time) * 100;

            const orb2X = canvas.width / 2 + Math.sin(time + 2) * 120;
            const orb2Y = canvas.height / 2 + Math.cos(time + 2) * 80;

            const orb3X = canvas.width / 2 + Math.sin(time + 4) * 90;
            const orb3Y = canvas.height / 2 + Math.cos(time + 4) * 110;

            // Draw orb 1
            const gradient1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, size / 3);
            gradient1.addColorStop(0, color1 + '80');
            gradient1.addColorStop(1, color1 + '00');
            ctx.fillStyle = gradient1;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw orb 2
            const gradient2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, size / 3);
            gradient2.addColorStop(0, color2 + '60');
            gradient2.addColorStop(1, color2 + '00');
            ctx.globalCompositeOperation = 'screen';
            ctx.fillStyle = gradient2;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw orb 3
            const gradient3 = ctx.createRadialGradient(orb3X, orb3Y, 0, orb3X, orb3Y, size / 3);
            gradient3.addColorStop(0, color3 + '50');
            gradient3.addColorStop(1, color3 + '00');
            ctx.fillStyle = gradient3;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.globalCompositeOperation = 'source-over';

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [color1, color2, color3, size]);

    return (
        <canvas
            ref={canvasRef}
            width={size}
            height={size}
            className={`${className}`}
            style={{ filter: `blur(${blur}px)` }}
        />
    );
};
