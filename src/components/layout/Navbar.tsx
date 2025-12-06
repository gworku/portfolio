"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Code2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/#projects" },
    { name: "About", href: "/#about" },
    { name: "Blog", href: "/blog" },
    { name: "Resume", href: "/resume" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                    ? "bg-brand-dark/80 backdrop-blur-md border-b border-brand-secondary/20 py-4"
                    : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-brand-primary/10 rounded-lg group-hover:bg-brand-primary/20 transition-colors">
                        <Code2 className="text-brand-primary w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold font-heading text-white tracking-tight">
                        Girma<span className="text-brand-primary">.Worku</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors hover:scale-105 transform"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button variant="primary" className="px-6 py-2 text-sm">
                        Contact Me
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-brand-secondary hover:text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-brand-dark/95 backdrop-blur-xl border-b border-brand-secondary/20 p-6 flex flex-col gap-4 shadow-2xl animate-in slide-in-from-top-5">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="text-lg font-medium text-brand-secondary hover:text-brand-primary transition-colors py-2 border-b border-brand-secondary/10"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Button variant="primary" className="w-full mt-4">
                        Contact Me
                    </Button>
                </div>
            )}
        </nav>
    );
}
