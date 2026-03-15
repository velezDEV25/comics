import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface MastheadProps {
    headline: string;
    subheadline: string;
    className?: string;
}

export function Masthead({ headline, subheadline, className }: MastheadProps) {
    // Split headline by completely visible words to animate them individually
    const words = headline.split(' ');

    return (
        <header className={cn('w-full', className)}>
            <h1 className="text-display font-serif font-normal text-text-primary m-0 p-0 flex flex-wrap gap-x-[min(3vw,2.5rem)] gap-y-0 uppercase tracking-tighter mix-blend-difference">
                {words.map((word, i) => (
                    <span key={i} className="overflow-hidden inline-block pb-[0.1em] -mb-[0.1em]">
                        <motion.span
                            className="inline-block"
                            initial={{ y: '100%' }}
                            animate={{ y: '0%' }}
                            transition={{
                                duration: 0.8,
                                ease: [0.16, 1, 0.3, 1],
                                delay: i * 0.1, // Stagger effect
                            }}
                        >
                            {word}
                        </motion.span>
                    </span>
                ))}
            </h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                className="text-body font-sans text-text-muted text-measure mt-md md:mt-lg max-w-[60ch]"
            >
                {subheadline}
            </motion.p>
        </header>
    );
}
