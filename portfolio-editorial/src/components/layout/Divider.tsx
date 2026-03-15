import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
    animated?: boolean;
}

export function Divider({ className, animated = true, ...props }: DividerProps) {
    if (animated) {
        return (
            <motion.hr
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={cn('w-full border-t border-border origin-left m-0', className)}
                {...props as any}
            />
        );
    }

    return (
        <hr className={cn('w-full border-t border-border m-0', className)} {...props} />
    );
}
