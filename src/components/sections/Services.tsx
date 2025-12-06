"use client";

import { motion } from "framer-motion";
import { Brain, BarChart3, Code2, Database } from "lucide-react";

const SERVICES = [
    {
        icon: Brain,
        title: "AI & Machine Learning",
        description: "Custom model development (NLP, Computer Vision) and deployment. Transforming raw data into predictive insights.",
        tags: ["PyTorch", "Scikit", "LLMs"],
    },
    {
        icon: Code2,
        title: "Full-Stack Engineering",
        description: "End-to-end web application development. scalable microservices, and interactive frontends using modern frameworks.",
        tags: ["Next.js", "Node.js", "FastAPI"],
    },
    {
        icon: Database,
        title: "Data Architecture",
        description: "Designing robust ETL pipelines, data lakes, and warehouses. ensuring data quality and accessibility.",
        tags: ["Snowflake", "dbt", "PostgreSQL"],
    },
    {
        icon: BarChart3,
        title: "Analytics Dashboards",
        description: "Interactive data visualization and business intelligence tools. Making complex data understandable.",
        tags: ["D3.js", "Tableau", "Recharts"],
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-brand-dark relative">
            <div className="container mx-auto px-6">

                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4 font-heading"
                    >
                        My <span className="text-brand-primary">Expertise</span>
                    </motion.h2>
                    <p className="text-brand-secondary max-w-2xl mx-auto">
                        I don&apos;t just build models; I build the infrastructure, interfaces, and strategies that make them useful.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {SERVICES.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-brand-dark border border-brand-secondary/10 p-6 rounded-xl hover:border-brand-primary/50 hover:bg-brand-secondary/5 transition-all group"
                        >
                            <div className="mb-4 p-3 bg-brand-primary/10 rounded-lg w-fit group-hover:bg-brand-primary/20 transition-colors">
                                <service.icon className="w-8 h-8 text-brand-primary" />
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-brand-secondary text-sm mb-4 leading-relaxed">
                                {service.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {service.tags.map(tag => (
                                    <span key={tag} className="text-xs font-mono text-brand-secondary/70 bg-brand-secondary/5 px-2 py-1 rounded border border-brand-secondary/10">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
