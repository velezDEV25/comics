import React from 'react';
import { cn } from '../../lib/utils';
import { Link, type LinkProps } from 'react-router-dom';

interface TextLinkProps extends LinkProps {
    children: React.ReactNode;
    external?: boolean;
}

export function TextLink({ children, className, external, ...props }: TextLinkProps) {
    const commonClasses = cn(
        'relative inline-flex items-center no-underline text-text-primary group',
        className
    );

    const underlineClasses = 'absolute left-0 bottom-0 w-full h-[1px] bg-accent origin-center scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100';

    if (external) {
        return (
            <a
                className={commonClasses}
                href={props.to as string}
                target="_blank"
                rel="noopener noreferrer"
                {...(props as any)}
            >
                {children}
                <span className={underlineClasses} />
            </a>
        );
    }

    return (
        <Link className={commonClasses} {...props}>
            {children}
            <span className={underlineClasses} />
        </Link>
    );
}
