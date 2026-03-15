import React from 'react';
import { motion } from 'framer-motion';

interface ListStructuralItem {
    title: string;
    items: string[];
}

interface ListStructuralProps {
    data: ListStructuralItem[];
}

const listContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

const columnVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    },
};

const borderVariants = {
    hidden: { scaleX: 0 },
    visible: {
        scaleX: 1,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    },
};

export function ListStructural({ data }: ListStructuralProps) {
    return (
        <motion.div
            variants={listContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-10% 0px' }}
            className="grid grid-cols-1 md:grid-cols-12 gap-y-lg md:gap-x-md"
        >
            {data.map((column, index) => (
                <motion.div
                    key={index}
                    variants={columnVariants}
                    className="md:col-span-4"
                >
                    <div className="relative w-fit pr-lg mb-xs pb-xs">
                        <h4 className="text-body font-sans text-text-primary font-medium">
                            {column.title}
                        </h4>
                        <motion.div
                            variants={borderVariants}
                            className="absolute bottom-0 left-0 w-full h-[1px] bg-border origin-left"
                        />
                    </div>

                    <ul className="list-none m-0 p-0 text-body font-sans text-text-muted space-y-2 mt-sm pl-md md:pl-0">
                        {column.items.map((item, i) => (
                            <li key={i} className="leading-snug">
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            ))}
        </motion.div>
    );
}
