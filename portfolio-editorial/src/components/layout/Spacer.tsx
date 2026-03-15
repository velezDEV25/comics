import React from 'react';
import { cn } from '../../lib/utils';

type SpacerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface SpacerProps extends React.HTMLAttributes<HTMLDivElement> {
    size: SpacerSize;
}

export function Spacer({ size, className, ...props }: SpacerProps) {
    const sizeClass = {
        'xs': 'h-xs',
        'sm': 'h-sm',
        'md': 'h-md',
        'lg': 'h-lg',
        'xl': 'h-xl',
    }[size];

    return (
        <div className={cn(sizeClass, 'w-full', className)} aria-hidden="true" {...props} />
    );
}
