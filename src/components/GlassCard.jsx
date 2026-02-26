import React from 'react';
import clsx from 'clsx';

const GlassCard = ({ children, className, border = true }) => {
    return (
        <div
            className={clsx(
                'relative backdrop-blur-md bg-black/60',
                border && 'border border-primary/20 hover:border-primary/50 transition-colors duration-300',
                'shadow-[0_8px_32px_0_rgba(0,255,65,0.1)]',
                className
            )}
        >
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary pointer-events-none" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary pointer-events-none" />

            {children}
        </div>
    );
};

export default GlassCard;
