"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/lib/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/Button";

// Get unique categories
const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

export default function ProjectsPage() {
    const [filter, setFilter] = useState("All");

    const filteredProjects = PROJECTS.filter(
        (project) => filter === "All" || project.category === filter
    );

    return (
        <main className="min-h-screen bg-brand-dark pt-24 pb-16">
            <div className="container mx-auto px-6">

                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-heading">
                        Project <span className="text-brand-primary">Gallery</span>
                    </h1>
                    <p className="text-brand-secondary max-w-2xl mx-auto">
                        Explore my complete portfolio of AI solutions, web applications, and data architecture projects.
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${filter === cat
                                ? "bg-brand-primary text-brand-dark shadow-lg shadow-brand-primary/25"
                                : "bg-brand-secondary/10 text-brand-secondary hover:bg-brand-secondary/20 border border-brand-secondary/10"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.slug}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                            >
                                <ProjectCard index={index} {...project} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-brand-secondary">No projects found for this category.</p>
                        <Button variant="outline" onClick={() => setFilter("All")} className="mt-4">
                            Clear Filters
                        </Button>
                    </div>
                )}

            </div>
        </main>
    );
}
