"use client";

import { useParams } from "next/navigation";
import { PROJECTS } from "@/lib/projects";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { FraudDetectionDemo } from "@/components/demos/FraudDetectionDemo";
import { CreditRiskDemo } from "@/components/demos/CreditRiskDemo";
import { RAGChatbotDemo } from "@/components/demos/RAGChatbotDemo";
import { TelegramDataDemo } from "@/components/demos/TelegramDataDemo";

const DEMO_COMPONENTS: Record<string, React.ComponentType> = {
    "fraud-detection-ecommerce": FraudDetectionDemo,
    "credit-risk-modeling-bnpl": CreditRiskDemo,
    "rag-chatbot-financial-complaints": RAGChatbotDemo,
    "telegram-health-data-platform": TelegramDataDemo,
    "telegram-health-analytics-simple": TelegramDataDemo,
};

export default function DemoPage() {
    const params = useParams();
    const slug = params.slug as string;
    const project = PROJECTS.find((p) => p.slug === slug);

    if (!project) {
        return (
            <main className="min-h-screen bg-brand-dark pt-24 pb-16 px-6">
                <div className="container mx-auto max-w-4xl">
                    <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
                    <Link href="/#projects" className="text-brand-primary hover:underline">
                        ← Back to Projects
                    </Link>
                </div>
            </main>
        );
    }

    const DemoComponent = DEMO_COMPONENTS[slug];

    return (
        <main className="min-h-screen bg-brand-dark pt-24 pb-16 px-6">
            <div className="container mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/#projects"
                        className="inline-flex items-center gap-2 text-brand-secondary hover:text-brand-primary transition-colors mb-6"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Projects
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{project.title}</h1>
                    <p className="text-xl text-brand-secondary mb-6">{project.subtitle}</p>
                    <div className="flex gap-4">
                        {project.repoUrl && project.repoUrl !== "#" && (
                            <Link
                                href={project.repoUrl}
                                target="_blank"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-secondary/10 text-brand-secondary hover:bg-brand-secondary/20 rounded-lg transition-colors"
                            >
                                <Github className="w-4 h-4" />
                                View Repository
                            </Link>
                        )}
                        {project.demoUrl && project.demoUrl !== "#" && (
                            <Link
                                href={project.demoUrl}
                                target="_blank"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20 rounded-lg transition-colors"
                            >
                                <ExternalLink className="w-4 h-4" />
                                Live Demo
                            </Link>
                        )}
                    </div>
                </div>

                {/* Demo Component */}
                {DemoComponent ? (
                    <DemoComponent />
                ) : (
                    <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-8 text-center">
                        <h2 className="text-2xl font-bold text-white mb-4">Interactive Demo Coming Soon</h2>
                        <p className="text-brand-secondary mb-6">
                            This project demo is currently under development. Check back soon!
                        </p>
                        {project.repoUrl && project.repoUrl !== "#" && (
                            <Link
                                href={project.repoUrl}
                                target="_blank"
                                className="inline-flex items-center gap-2 text-brand-primary hover:underline"
                            >
                                View the source code on GitHub
                                <ExternalLink className="w-4 h-4" />
                            </Link>
                        )}
                    </div>
                )}
            </div>
        </main>
    );
}
