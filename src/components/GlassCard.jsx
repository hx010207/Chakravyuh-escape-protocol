import React from 'react';
import clsx from 'clsx';

const GlassCard = ({ children, className, border = true }) => {
    return (
        <div
            className={clsx(
                'relative bg-black border border-primary', // Pure black, sharp green border
                'shadow-[0_0_10px_rgba(0,255,65,0.1)]', // Subtle glow
                className
            )}
        >
            {/* Corner Accents - sharper, purely decorative */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary pointer-events-none" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-primary pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary pointer-events-none" />

            {children}
        </div>
    );
};

export default GlassCard;
