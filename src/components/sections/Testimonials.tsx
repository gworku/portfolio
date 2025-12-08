"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
    {
        name: "Sarah Chen",
        role: "CTO @ TechFlow",
        quote:
            "Girma isn't just a developer; he's a product thinker. He took our rough data model and turned it into a production-grade dashboard that our clients actually love using.",
        image: "https://i.pravatar.cc/150?u=sarah",
    },
    {
        name: "Michael Ross",
        role: "Lead Data Scientist",
        quote:
            "Bridging the gap between Jupyter and React is rare. Girma speaks both languages fluently, making him an invaluable asset to any AI-driven team.",
        image: "https://i.pravatar.cc/150?u=michael",
    },
    {
        name: "Jessica Li",
        role: "Product Manager",
        quote:
            "Fast, reliable, and incredibly detail-oriented. The predictive analytics tool he built for us reduced our churn by 15% in just three months.",
        image: "https://i.pravatar.cc/150?u=jessica",
    },
];

export function Testimonials() {
    return (
        <section className="py-24 bg-brand-dark/50 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-white mb-4 font-heading"
                    >
                        What People <span className="text-brand-primary">Say</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-brand-secondary max-w-2xl mx-auto"
                    >
                        Trusted by technical leaders and product teams to deliver high-impact
                        AI solutions.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((t, index) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-brand-dark border border-brand-secondary/10 p-8 rounded-2xl hover:border-brand-primary/30 transition-colors relative group"
                        >
                            <Quote className="absolute top-8 right-8 text-brand-secondary/10 w-12 h-12 group-hover:text-brand-primary/10 transition-colors" />

                            <p className="text-brand-secondary mb-6 leading-relaxed relative z-10">
                                &ldquo;{t.quote}&rdquo;
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-brand-secondary/20">
                                    <Image
                                        src={t.image}
                                        alt={t.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-sm">{t.name}</h4>
                                    <p className="text-brand-primary text-xs font-mono">
                                        {t.role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
