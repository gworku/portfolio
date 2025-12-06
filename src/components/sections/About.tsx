"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const EXPERIENCE = [
    {
        role: "Senior Full-Stack AI Engineer",
        company: "Tech Solutions Inc.",
        period: "2023 - Present",
        description: "Leading the development of enterprise-grade AI applications. integrating LLMs with scalable MERN stack architectures.",
    },
    {
        role: "Data Scientist & ML Engineer",
        company: "DataCorp",
        period: "2021 - 2023",
        description: "Developed predictive models for customer churn and demand forecasting. Deployed models using Docker and Kubernetes.",
    },
    {
        role: "Management Information Systems (MIS) Specialist",
        company: "Regional Bureau",
        period: "2018 - 2021",
        description: "Managed large-scale data systems and optimized database queries for reporting dashboards. Spearheaded digital transformation initiatives.",
    },
];

export function About() {
    return (
        <section className="py-24 bg-brand-dark/50 relative overflow-hidden" id="about">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left Column: The Story */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-heading">
                            About <span className="text-brand-primary">Me</span>
                        </h2>
                        <div className="space-y-6 text-lg text-brand-secondary leading-relaxed">
                            <p>
                                I am a <strong>Full-Stack AI Solutions Architect</strong> with a unique background bridging the gap between raw data and finished products.
                            </p>
                            <p>
                                My journey began in <strong>Management Information Systems (MIS)</strong>, where I learned the importance of data integrity and business logic. I then pivoted to <strong>Data Science</strong>, mastering the art of extracting insights from complex datasets.
                            </p>
                            <p>
                                However, I realized that a model is only as valuable as the application delivering it. This drove me to master <strong>Full-Stack Engineering</strong>. Today, I don&apos;t just build models; I build the entire ecosystem around them—scalable, secure, and user-centric.
                            </p>

                            <div className="flex gap-4 mt-8">
                                <div className="p-4 bg-brand-secondary/5 rounded-xl border border-brand-secondary/10 flex-1 text-center">
                                    <h3 className="text-3xl font-bold text-white mb-1">5+</h3>
                                    <p className="text-sm text-brand-primary">Years Experience</p>
                                </div>
                                <div className="p-4 bg-brand-secondary/5 rounded-xl border border-brand-secondary/10 flex-1 text-center">
                                    <h3 className="text-3xl font-bold text-white mb-1">20+</h3>
                                    <p className="text-sm text-brand-primary">Projects Delivered</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Experience Timeline */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
                            <Briefcase className="text-brand-primary" /> Experience
                        </h3>

                        <div className="absolute left-4 top-16 bottom-0 w-0.5 bg-brand-secondary/20" />

                        <div className="space-y-12">
                            {EXPERIENCE.map((exp, index) => (
                                <div key={index} className="relative pl-12 group">
                                    {/* Dot */}
                                    <div className="absolute left-[11px] top-1.5 w-3 h-3 rounded-full bg-brand-primary border-4 border-brand-dark shadow-[0_0_0_4px_rgba(45,212,191,0.2)] group-hover:scale-125 transition-transform" />

                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                        <h4 className="text-xl font-bold text-white group-hover:text-brand-primary transition-colors">
                                            {exp.role}
                                        </h4>
                                        <span className="text-sm font-mono text-brand-secondary bg-brand-secondary/10 px-2 py-1 rounded inline-block w-fit mt-1 sm:mt-0">
                                            {exp.period}
                                        </span>
                                    </div>

                                    <p className="text-base text-brand-secondary/80 font-medium mb-2">
                                        {exp.company}
                                    </p>

                                    <p className="text-brand-secondary">
                                        {exp.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
