"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { ArrowLeft, Github, ExternalLink, Server, Cpu } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PROJECTS } from "@/lib/projects";
import { motion } from "framer-motion";

export default function ProjectDetail() {
    const params = useParams();
    const project = PROJECTS.find((p) => p.slug === params.slug);

    if (!project) {
        return notFound();
    }

    return (
        <main className="min-h-screen bg-brand-dark pt-24 pb-16">
            <div className="container mx-auto px-6">

                {/* Back Link */}
                <Link href="/" className="inline-flex items-center gap-2 text-brand-secondary hover:text-white transition-colors mb-8 group">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Projects
                </Link>

                {/* Header */}
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <span className="px-3 py-1 text-sm font-bold uppercase tracking-wider text-brand-dark bg-brand-primary rounded-full">
                                {project.category}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-heading">
                            {project.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-brand-secondary font-mono mb-8">
                            {project.subtitle}
                        </p>

                        {/* Links */}
                        <div className="flex gap-4 mb-12">
                            {project.demoUrl && (
                                <Button variant="primary" className="flex items-center gap-2">
                                    <ExternalLink className="w-4 h-4" /> Live Demo
                                </Button>
                            )}
                            {project.repoUrl && (
                                <Button variant="outline" className="flex items-center gap-2">
                                    <Github className="w-4 h-4" /> View Code
                                </Button>
                            )}
                        </div>
                    </motion.div>

                    {/* Hero Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative h-[400px] w-full rounded-2xl overflow-hidden border border-brand-secondary/20 mb-16 shadow-2xl"
                    >
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </motion.div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                        {/* Main Content */}
                        <div className="md:col-span-2 space-y-12">
                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                    <span className="text-brand-primary">01.</span> The Challenge
                                </h2>
                                <p className="text-brand-secondary text-lg leading-relaxed">
                                    {project.challenge}
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                    <span className="text-brand-primary">02.</span> The Solution
                                </h2>
                                <div className="text-brand-secondary text-lg leading-relaxed whitespace-pre-line">
                                    {project.solution}
                                </div>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                                    <span className="text-brand-primary">03.</span> The Outcome
                                </h2>
                                <p className="text-brand-secondary text-lg leading-relaxed">
                                    {project.outcome}
                                </p>
                            </section>
                        </div>

                        {/* Sidebar / Tech Stack */}
                        <div className="space-y-8">
                            <div className="p-6 bg-brand-secondary/5 rounded-xl border border-brand-secondary/10">
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Server className="text-brand-primary w-5 h-5" /> Tech Stack
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 text-sm font-mono text-brand-secondary bg-brand-secondary/10 rounded border border-brand-secondary/20"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 bg-brand-primary/5 rounded-xl border border-brand-primary/20">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                    <Cpu className="text-brand-primary w-5 h-5" /> Tech Deep Dive
                                </h3>
                                <p className="text-sm text-brand-secondary leading-relaxed">
                                    {project.techDeepDive}
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </main>
    );
}
