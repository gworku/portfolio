import { Button } from "../ui/Button";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import Link from "next/link";

export function Hero() {
    return (
        <section className="flex min-h-screen flex-col items-center justify-center p-6 text-center bg-brand-dark animate-fade-in relative overflow-hidden">
            {/* Background Grid Animation */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-brand-primary opacity-20 blur-[100px]"></div>
            </div>

            <div className="z-10 w-full max-w-4xl items-center justify-between font-sans text-sm flex flex-col">
                <div className="mb-6 flex items-center gap-2 px-4 py-2 rounded-full bg-brand-secondary/10 border border-brand-secondary/20 text-brand-primary animate-slide-up">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-primary"></span>
                    </span>
                    <span className="text-sm font-medium">Available for new projects</span>
                </div>

                <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-white mb-6 font-heading animate-slide-up delay-100">
                    Girma <span className="text-brand-primary">Worku</span>
                </h1>

                <p className="text-xl md:text-3xl text-brand-secondary mb-8 font-mono animate-slide-up delay-200">
                    Full-Stack <span className="text-white">AI Solutions</span> Architect
                </p>

                <p className="text-lg text-brand-secondary max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up delay-300">
                    I bridge the gap between <strong className="text-white">Data Science</strong> and <strong className="text-white">Deployment</strong>.
                    I build production-ready AI applications that turn complex models into scalable, user-centric solutions.
                </p>

                {/* Social Links */}
                <div className="flex gap-6 mb-12 animate-slide-up delay-400">
                    <Link href="https://github.com" target="_blank" className="text-brand-secondary hover:text-white transition-colors hover:scale-110 transform">
                        <Github className="w-8 h-8" />
                    </Link>
                    <Link href="https://linkedin.com" target="_blank" className="text-brand-secondary hover:text-white transition-colors hover:scale-110 transform">
                        <Linkedin className="w-8 h-8" />
                    </Link>
                    <Link href="mailto:contact@girma.worku" className="text-brand-secondary hover:text-white transition-colors hover:scale-110 transform">
                        <Mail className="w-8 h-8" />
                    </Link>
                    <Link href="/resume" className="text-brand-secondary hover:text-white transition-colors hover:scale-110 transform">
                        <FileText className="w-8 h-8" />
                    </Link>
                </div>

                <div className="flex gap-4 justify-center animate-slide-up delay-500">
                    <Button variant="primary" className="px-8 py-4 text-lg">
                        Check out my work
                    </Button>
                    <Button variant="outline" className="px-8 py-4 text-lg">
                        Contact Me
                    </Button>
                </div>
            </div>
        </section>
    );
}
