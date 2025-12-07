"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const EXPERIENCE = [
    {
        role: "Software Programmer & Technical Lead",
        company: "Oromia Water and Energy Bureau",
        period: "June 2022 - Present",
        description: "Spearheading the digital transformation of utility services. Architected and deployed a centralized billing ecosystem serving 420,000+ customers across 30+ towns, driving a massive tick-up in revenue realization.",
    },
    {
        role: "System Administrator",
        company: "Sebeta Town Water Supply Enterprises",
        period: "March 2021 - June 2022",
        description: "Modernized enterprise IT infrastructure and championed process automation. Achieved a 50% reduction in workflow latency and secured critical data assets through robust risk management protocols.",
    },
    {
        role: "HMIS Officer",
        company: "Sebeta Hawas Woreda Health Office",
        period: "Nov 2012 - July 2020",
        description: "Pioneered data-driven governance in the health sector. Deployed multi-site HMIS solutions that empowered leadership with real-time analytics for improved service delivery and resource allocation.",
    },
];

const EDUCATION = [
    {
        degree: "M.Sc. in Data Science",
        school: "Emerlad International College",
        period: "Jan 2024 - June 2025",
    },
    {
        degree: "B.Sc. in Management Information Systems",
        school: "Arsi University",
        period: "2016 - 2019",
    },
];

const CERTIFICATIONS = [
    { name: "AI Mastery", issuer: "10 Academy with Kifiya" },
    { name: "Full Stack Web App Development", issuer: "Evangadi.inc Boot Camp" },
    { name: "GIS", issuer: "Ethiopian Water Technology Institute" },
    { name: "Field Level Leadership", issuer: "Addis Ababa WSSE and World Bank" },
];

const LANGUAGES = ["Afaan Oromoo", "English", "Amharic"];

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
                        {/* Profile Picture */}
                        <div className="mb-8 flex justify-center lg:justify-start">
                            <div className="relative">
                                <div className="absolute inset-0 bg-brand-primary/20 rounded-full blur-2xl"></div>
                                <img
                                    src="/profile-photo.jpg"
                                    alt="Girma Worku Assefa"
                                    className="relative w-48 h-48 rounded-full object-cover border-4 border-brand-primary/30 shadow-2xl"
                                />
                            </div>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-heading">
                            About <span className="text-brand-primary">Me</span>
                        </h2>
                        <div className="space-y-6 text-lg text-brand-secondary leading-relaxed">
                            <p>
                                I am a strategic <strong>Software Programmer & IT Leader</strong> with over 12 years of experience driving large-scale digital transformation in the public sector.
                            </p>
                            <p>
                                With a <strong>Master&apos;s in Data Science</strong> and a deep background in MIS, I specialize in bridging the gap between legacy infrastructure and modern, cloud-native solutions. I have successfully architected and deployed critical billing and ERP systems that serve hundreds of thousands of users.
                            </p>
                            <p>
                                My expertise lies in building systems that don&apos;t just &quot;work&quot; but drive measurable business growth—optimizing revenue collection, streamlining operations, and enabling data-driven decision-making at an enterprise scale.
                            </p>

                            <div className="flex gap-4 mt-8">
                                <div className="p-4 bg-brand-secondary/5 rounded-xl border border-brand-secondary/10 flex-1 text-center">
                                    <h3 className="text-3xl font-bold text-white mb-1">12+</h3>
                                    <p className="text-sm text-brand-primary">Years Experience</p>
                                </div>
                                <div className="p-4 bg-brand-secondary/5 rounded-xl border border-brand-secondary/10 flex-1 text-center">
                                    <h3 className="text-3xl font-bold text-white mb-1">Large-Scale</h3>
                                    <p className="text-sm text-brand-primary">Systems Deployed</p>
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

                        {/* Education Section */}
                        <div className="mt-16">
                            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
                                Education
                            </h3>
                            <div className="space-y-8">
                                {EDUCATION.map((edu, index) => (
                                    <div key={index} className="bg-brand-secondary/5 p-6 rounded-xl border border-brand-secondary/10 hover:border-brand-primary/30 transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                                            <span className="text-xs font-mono text-brand-primary bg-brand-primary/10 px-2 py-1 rounded">{edu.period}</span>
                                        </div>
                                        <p className="text-brand-secondary">{edu.school}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Certifications & Languages */}
                        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                                    Certifications
                                </h3>
                                <ul className="space-y-4">
                                    {CERTIFICATIONS.map((cert) => (
                                        <li key={cert.name} className="flex flex-col">
                                            <span className="text-brand-primary font-bold">{cert.name}</span>
                                            <span className="text-sm text-brand-secondary/80">{cert.issuer}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                                    Languages
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {LANGUAGES.map((lang) => (
                                        <span key={lang} className="px-3 py-1 rounded-full bg-brand-secondary/10 text-brand-secondary border border-brand-secondary/20 text-sm font-mono">
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
