"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface BlogCardProps {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    tags: string[];
    index: number;
}

export function BlogCard({ slug, title, excerpt, date, readTime, tags, index }: BlogCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative bg-brand-dark/50 border border-brand-secondary/20 rounded-xl p-8 hover:border-brand-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/5 flex flex-col items-start h-full"
        >
            <div className="flex flex-wrap gap-4 mb-4 text-xs font-mono text-brand-secondary">
                <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {date}
                </span>
                <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {readTime}
                </span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors font-heading">
                <Link href={`/blog/${slug}`} className="focus:outline-none">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {title}
                </Link>
            </h3>

            <p className="text-brand-secondary mb-6 line-clamp-3 leading-relaxed flex-grow">
                {excerpt}
            </p>

            <div className="flex flex-wrap gap-2 mb-6 pointer-events-none relative z-10">
                {tags.slice(0, 3).map(tag => (
                    <span key={tag} className="px-2 py-1 text-xs font-mono text-brand-secondary/80 bg-brand-secondary/10 rounded">
                        #{tag}
                    </span>
                ))}
            </div>

            <div className="mt-auto flex items-center text-brand-primary font-bold text-sm group-hover:translate-x-2 transition-transform">
                Read Article <ArrowRight className="w-4 h-4 ml-2" />
            </div>
        </motion.div>
    );
}
