"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    image: string;
    demoUrl?: string;
    repoUrl?: string;
    category: string;
    index: number;
    slug: string;
}

export function ProjectCard({
    title,
    description,
    tags,
    image,
    demoUrl,
    repoUrl,
    category,
    index,
    slug,
}: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative bg-brand-dark/50 border border-brand-secondary/20 rounded-xl overflow-hidden hover:border-brand-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-primary/10 flex flex-col h-full"
        >
            <Link href={`/projects/${slug}`} className="absolute inset-0 z-0" aria-label={`View ${title} case study`}>
                <span className="sr-only">View Case Study</span>
            </Link>

            {/* Image Container */}
            <div className="relative h-48 w-full overflow-hidden">
                <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-all z-10 pointer-events-none" />
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 z-20 pointer-events-none">
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark bg-brand-primary rounded-full">
                        {category}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow z-10 pointer-events-none">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-primary transition-colors font-heading">
                    {title}
                </h3>
                <p className="text-brand-secondary mb-6 line-clamp-3 text-sm flex-grow">
                    {description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6 pointer-events-none">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-1 text-xs font-mono text-brand-secondary bg-brand-secondary/10 rounded border border-brand-secondary/20"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Actions - We need to make these clickable above the card link */}
                <div className="flex items-center justify-between mt-auto pointer-events-auto">
                    <div className="flex items-center gap-4">
                        {demoUrl && (
                            <a
                                href={demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm font-bold text-white hover:text-brand-primary transition-colors z-20"
                            >
                                <ExternalLink className="w-4 h-4" />
                                Live Demo
                            </a>
                        )}
                        {repoUrl && (
                            <a
                                href={repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm font-bold text-brand-secondary hover:text-white transition-colors z-20"
                            >
                                <Github className="w-4 h-4" />
                                View Code
                            </a>
                        )}
                    </div>

                    <span className="flex items-center gap-2 text-sm font-bold text-brand-primary group-hover:translate-x-1 transition-transform">
                        Read Case Study <ArrowRight className="w-4 h-4" />
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
