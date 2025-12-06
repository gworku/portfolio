"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { useParams, notFound } from "next/navigation";
import { BLOG_POSTS } from "@/lib/posts";
import { motion } from "framer-motion";

export default function BlogPost() {
    const params = useParams();
    const post = BLOG_POSTS.find((p) => p.slug === params.slug);

    if (!post) {
        return notFound();
    }

    return (
        <article className="min-h-screen bg-brand-dark pt-24 pb-16">
            <div className="container mx-auto px-6 max-w-4xl">

                {/* Back Link */}
                <Link href="/blog" className="inline-flex items-center gap-2 text-brand-secondary hover:text-white transition-colors mb-12 group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Blog
                </Link>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex flex-wrap gap-4 mb-6 text-sm text-brand-secondary font-mono">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {post.readTime}
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-8 font-heading leading-tight">
                        {post.title}
                    </h1>

                    <div className="flex flex-wrap gap-2 mb-12">
                        {post.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-sm rounded-full border border-brand-primary/20">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Divider */}
                <div className="h-px w-full bg-brand-secondary/20 mb-12" />

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="prose prose-invert prose-lg max-w-none prose-headings:font-heading prose-headings:text-white prose-p:text-brand-secondary prose-a:text-brand-primary prose-code:text-brand-primary prose-pre:bg-brand-secondary/5 prose-pre:border prose-pre:border-brand-secondary/10"
                >
                    {/* Simple split by newline to simulate paragraphs since we don't have a real markdown renderer installed in this env effortlessly, 
                actually, let's just render the text. In a real app we'd use 'react-markdown' or 'mdx-remote'. 
                For MVP, I will just render logical paragraphs.
            */}
                    {post.content.split('\n').map((line, i) => {
                        if (line.trim().startsWith('## ')) {
                            return <h2 key={i} className="text-2xl font-bold text-white mt-12 mb-6">{line.replace('## ', '')}</h2>;
                        }
                        if (line.trim().startsWith('1. ')) {
                            return <li key={i} className="ml-6 list-decimal text-brand-secondary mb-2">{line.replace('1. ', '')}</li>;
                        }
                        if (line.trim().startsWith('- ')) {
                            return <li key={i} className="ml-6 list-disc text-brand-secondary mb-2">{line.replace('- ', '')}</li>;
                        }
                        if (line.trim().startsWith('```')) {
                            return null; // Skip code fence markers for simple parser
                        }
                        // Naive code block detection (lines that were inside fences in source)
                        if (line.includes('import ') || line.includes('const ') || line.includes('<circle')) {
                            return <pre key={i} className="bg-brand-secondary/5 p-4 rounded-lg overflow-x-auto border border-brand-secondary/10 my-6 font-mono text-sm text-brand-primary">{line.trim()}</pre>;
                        }

                        if (line.trim() === '') return <br key={i} />;

                        return <p key={i} className="mb-4 text-brand-secondary leading-relaxed">{line}</p>;
                    })}
                </motion.div>

            </div>
        </article>
    );
}
