"use client";

import { Button } from "@/components/ui/Button";
import { Download, Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

export default function Resume() {
    return (
        <main className="min-h-screen bg-brand-dark pt-24 pb-16">
            <div className="container mx-auto px-6 max-w-4xl">

                {/* Header Actions */}
                <div className="flex justify-end mb-8 print:hidden">
                    <Button variant="primary" className="flex items-center gap-2" onClick={() => window.print()}>
                        <Download className="w-4 h-4" /> Download PDF
                    </Button>
                </div>

                {/* Resume Paper */}
                <div className="bg-white text-slate-800 p-8 md:p-12 rounded-xl shadow-2xl print:shadow-none print:p-0 print:rounded-none">

                    {/* Header */}
                    <header className="border-b-2 border-slate-800 pb-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2 uppercase tracking-tight">Girma Worku</h1>
                            <p className="text-xl text-brand-primary font-bold uppercase tracking-widest">Full-Stack AI Solutions Architect</p>
                        </div>
                        <div className="text-sm space-y-2 text-slate-600">
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" /> contact@girma.worku
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4" /> +1 (555) 123-4567
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" /> Remote / Wordwide
                            </div>
                            <div className="flex gap-4 mt-2">
                                <span className="flex items-center gap-1 font-bold text-slate-900"><Linkedin className="w-3 h-3" /> linkedin.com/in/girma</span>
                                <span className="flex items-center gap-1 font-bold text-slate-900"><Github className="w-3 h-3" /> github.com/girma</span>
                            </div>
                        </div>
                    </header>

                    {/* Summary */}
                    <section className="mb-8">
                        <h3 className="text-lg font-bold uppercase border-b border-slate-200 pb-1 mb-3 text-slate-900">Professional Summary</h3>
                        <p className="border-l-4 border-brand-primary pl-4 text-slate-700 leading-relaxed">
                            Senior Full-Stack AI Engineer with 5+ years of experience bridging the gap between Data Science and Production Engineering. Expert in building end-to-end AI applications using MERN stack (MongoDB, Express, React, Node.js) and Python (FastAPI/Flask). Proven track record of deploying scalable ML models that drive business value, from predictive maintenance systems to real-time analytics platforms.
                        </p>
                    </section>

                    {/* Skills */}
                    <section className="mb-8">
                        <h3 className="text-lg font-bold uppercase border-b border-slate-200 pb-1 mb-3 text-slate-900">Technical Skills</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">Languages & Core</h4>
                                <p className="text-slate-700">JavaScript (ES6+), TypeScript, Python, SQL, HTML5, CSS3</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">Frontend</h4>
                                <p className="text-slate-700">React.js, Next.js, Tailwind CSS, Redux, D3.js, Framer Motion</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">Backend & API</h4>
                                <p className="text-slate-700">Node.js, Express, FastAPI, Flask, REST, GraphQL, WebSockets</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">AI & Data Science</h4>
                                <p className="text-slate-700">TensorFlow, PyTorch, Scikit-Learn, Pandas, NLP, Computer Vision</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">DevOps & Cloud</h4>
                                <p className="text-slate-700">Docker, Kubernetes, AWS (Lambda, EC2), CI/CD, Git</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">Databases</h4>
                                <p className="text-slate-700">MongoDB, PostgreSQL, Redis, Snowflake</p>
                            </div>
                        </div>
                    </section>

                    {/* Experience */}
                    <section className="mb-8">
                        <h3 className="text-lg font-bold uppercase border-b border-slate-200 pb-1 mb-4 text-slate-900">Professional Experience</h3>

                        <div className="mb-6">
                            <div className="flex justify-between items-baseline mb-1">
                                <h4 className="text-lg font-bold text-brand-primary">Senior Full-Stack AI Engineer</h4>
                                <span className="text-sm font-bold text-slate-500">2023 - Present</span>
                            </div>
                            <div className="text-slate-900 font-medium mb-2">Tech Solutions Inc.</div>
                            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                                <li>Architected and led the development of a Predictive Maintenance Dashboard, reducing client downtime by 30%.</li>
                                <li>Integrated LLMs (GPT-4) into customer support workflows, automating 40% of tier-1 tickets.</li>
                                <li>Mentored junior developers in transitioning from pure React development to AI-integrated workflows.</li>
                            </ul>
                        </div>

                        <div className="mb-6">
                            <div className="flex justify-between items-baseline mb-1">
                                <h4 className="text-lg font-bold text-brand-primary">Data Scientist & ML Engineer</h4>
                                <span className="text-sm font-bold text-slate-500">2021 - 2023</span>
                            </div>
                            <div className="text-slate-900 font-medium mb-2">DataCorp</div>
                            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                                <li>Developed churn prediction models achieving 94% accuracy using Random Forest and XGBoost.</li>
                                <li>Built and deployed microservices using Docker and Kubernetes to serve ML models at scale.</li>
                                <li>Optimized SQL queries for large-scale ETL pipelines, reducing processing time by 60%.</li>
                            </ul>
                        </div>

                        <div className="mb-6">
                            <div className="flex justify-between items-baseline mb-1">
                                <h4 className="text-lg font-bold text-brand-primary">MIS Specialist</h4>
                                <span className="text-sm font-bold text-slate-500">2018 - 2021</span>
                            </div>
                            <div className="text-slate-900 font-medium mb-2">Regional Bureau</div>
                            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                                <li>Managed enterprise database systems ensuring 99.9% uptime.</li>
                                <li>Designed internal reporting tools using Python and Tableau.</li>
                            </ul>
                        </div>
                    </section>

                    {/* Education */}
                    <section>
                        <h3 className="text-lg font-bold uppercase border-b border-slate-200 pb-1 mb-3 text-slate-900">Education</h3>
                        <div className="flex justify-between items-baseline mb-2">
                            <div>
                                <h4 className="font-bold text-slate-900">M.Sc. in Data Science</h4>
                                <p className="text-sm text-slate-700">University of Technology</p>
                            </div>
                            <span className="text-sm text-slate-500 font-bold">2016 - 2018</span>
                        </div>
                        <div className="flex justify-between items-baseline">
                            <div>
                                <h4 className="font-bold text-slate-900">B.Sc. in Management Information Systems</h4>
                                <p className="text-sm text-slate-700">State University</p>
                            </div>
                            <span className="text-sm text-slate-500 font-bold">2012 - 2016</span>
                        </div>
                    </section>

                </div>
            </div>
        </main>
    );
}
