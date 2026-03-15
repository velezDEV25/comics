import React from 'react';
import { cn } from '../../lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    as?: React.ElementType;
}

export function Container({ children, className, as: Component = 'div', ...props }: ContainerProps) {
    return (
        <Component
            className={cn('w-full px-[max(24px,5vw)] mx-auto max-w-[1440px]', className)}
            {...props}
        >
            {children}
        </Component>
    );
}
