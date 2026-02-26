import React from 'react';
import clsx from 'clsx';

const GlitchText = ({ text, className, as: Component = 'h1' }) => {
    return (
        <Component className={clsx('relative glitch-text', className)} data-text={text}>
            {text}
        </Component>
    );
};

export default GlitchText;
