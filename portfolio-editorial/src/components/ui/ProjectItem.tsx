import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ProjectItemProps {
    number: string;
    title: string;
    thesis: string;
    imageSrc: string;
    roles: string[];
    techStack: string[];
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
};

const maskVariants = {
    hidden: { y: '100%' },
    visible: {
        y: '0%',
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    },
};

const imageCurtainVariants = {
    hidden: { scaleY: 1 },
    visible: {
        scaleY: 0,
        transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
};

export function ProjectItem({ number, title, thesis, imageSrc, roles, techStack }: ProjectItemProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    // Parallax setup for the image
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Move image slightly slower than scroll (parallax effect)
    const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

    return (
        <motion.article
            ref={containerRef}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-10% 0px' }}
            className="w-full relative py-sm group cursor-pointer"
        >
            {/* Title area */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-sm md:gap-x-md mb-md">
                <motion.div variants={itemVariants} className="md:col-span-4 flex md:justify-end">
                    <span className="text-display font-serif text-text-primary opacity-30 leading-none pb-0 mb-0">
                        {number}
                    </span>
                </motion.div>
                <div className="md:col-span-8 flex flex-col justify-center">
                    {/* True Clipping Mask Reveal for Title */}
                    <div className="overflow-hidden inline-block pb-[0.1em] -mb-[0.1em]">
                        <motion.h3
                            variants={maskVariants}
                            className="text-h2 font-serif text-text-primary m-0 tracking-tight transition-colors duration-300 group-hover:text-accent"
                        >
                            {title}
                        </motion.h3>
                    </div>
                    <motion.p variants={itemVariants} className="text-body font-sans text-text-muted mt-xs max-w-[50ch]">
                        {thesis}
                    </motion.p>
                </div>
            </div>

            {/* Image container with Parallax and Curtain Reveal */}
            <div className="w-full relative aspect-[4/5] md:aspect-video mb-md lg:w-[85%] lg:ml-auto">
                <div className="w-full h-full relative overflow-hidden bg-border/20">
                    <motion.img
                        style={{ y: imageY, scale: 1.05 }} // Scale up slightly to prevent edges showing during parallax
                        transition={{ duration: 0.7, ease: "easeOut" }} // For the hover scale specifically
                        src={imageSrc}
                        alt={title}
                        className="w-full h-full object-cover origin-center hover:scale-[1.08]"
                    />
                    <motion.div
                        variants={imageCurtainVariants}
                        className="absolute inset-0 bg-bg origin-bottom z-10 pointer-events-none"
                    />
                </div>
            </div>

            {/* Metadata area */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-sm md:gap-x-md">
                <motion.div variants={itemVariants} className="md:col-span-4 flex md:justify-end md:text-right">
                    <ul className="list-none m-0 p-0 text-meta font-mono uppercase text-text-muted space-y-1">
                        {roles.map((role, i) => <li key={i}>{role}</li>)}
                    </ul>
                </motion.div>
                <motion.div variants={itemVariants} className="md:col-span-8">
                    <ul className="list-none m-0 p-0 text-meta font-mono uppercase text-text-muted flex flex-wrap gap-x-4 gap-y-1 opacity-60">
                        {techStack.map((tech, i) => <li key={i}>{tech}</li>)}
                    </ul>
                </motion.div>
            </div>
        </motion.article>
    );
}
