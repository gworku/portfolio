"use client";

import { ProjectCard } from "../ui/ProjectCard";
import { Button } from "../ui/Button";
import Link from "next/link";
import { PROJECTS } from "@/lib/projects";

export function FeaturedProjects() {
    return (
        <section className="py-24 bg-brand-dark relative overflow-hidden" id="projects">
            {/* Background Grid */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-heading">
                        Featured <span className="text-brand-primary">Projects</span>
                    </h2>
                    <p className="text-brand-secondary text-lg">
                        A selection of projects that demonstrate the fusion of advanced Data Science models with robust Full-Stack Engineering.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {PROJECTS.map((project, index) => (
                        <ProjectCard
                            key={project.slug}
                            index={index}
                            {...project}
                        />
                    ))}
                </div>

                <div className="flex justify-center">
                    <Link href="/projects">
                        <Button variant="outline" className="px-8 py-4 text-lg">
                            View All Projects
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
