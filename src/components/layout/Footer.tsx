import Link from "next/link";
import { Github, Linkedin, Twitter, Code2 } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-brand-dark border-t border-brand-secondary/10 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 group mb-4">
                            <div className="p-2 bg-brand-primary/10 rounded-lg group-hover:bg-brand-primary/20 transition-colors">
                                <Code2 className="text-brand-primary w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold font-heading text-white tracking-tight">
                                Girma<span className="text-brand-primary">.Worku</span>
                            </span>
                        </Link>
                        <p className="text-brand-secondary text-sm leading-relaxed">
                            Building the future of intelligence with Full-Stack Engineering and Data Science.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Navigation</h4>
                        <ul className="space-y-2">
                            <li><Link href="/" className="text-brand-secondary hover:text-brand-primary text-sm transition-colors">Home</Link></li>
                            <li><Link href="/#projects" className="text-brand-secondary hover:text-brand-primary text-sm transition-colors">Projects</Link></li>
                            <li><Link href="/#about" className="text-brand-secondary hover:text-brand-primary text-sm transition-colors">About</Link></li>
                            <li><Link href="/blog" className="text-brand-secondary hover:text-brand-primary text-sm transition-colors">Blog</Link></li>
                            <li><Link href="/resume" className="text-brand-secondary hover:text-brand-primary text-sm transition-colors">Resume</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Services</h4>
                        <ul className="space-y-2">
                            <li className="text-brand-secondary text-sm">Full-Stack Development</li>
                            <li className="text-brand-secondary text-sm">AI/ML Integration</li>
                            <li className="text-brand-secondary text-sm">Data Science Pipelines</li>
                            <li className="text-brand-secondary text-sm">System Architecture</li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Connect</h4>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 bg-brand-secondary/10 rounded-lg text-brand-secondary hover:bg-brand-primary hover:text-brand-dark transition-all">
                                <Github className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-brand-secondary/10 rounded-lg text-brand-secondary hover:bg-brand-primary hover:text-brand-dark transition-all">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-brand-secondary/10 rounded-lg text-brand-secondary hover:bg-brand-primary hover:text-brand-dark transition-all">
                                <Twitter className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-brand-secondary/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-brand-secondary text-sm">
                        © {new Date().getFullYear()} Girma Worku. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="text-brand-secondary hover:text-white text-sm transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="text-brand-secondary hover:text-white text-sm transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
