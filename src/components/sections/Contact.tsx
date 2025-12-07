"use client";

import { Button } from "../ui/Button";
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
    return (
        <section className="py-24 bg-brand-dark overflow-hidden relative" id="contact">
            {/* Background Blob */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[100px] -z-10 transform translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto bg-brand-secondary/5 border border-brand-secondary/10 rounded-2xl p-8 md:p-12 backdrop-blur-sm">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-heading">
                            Let&apos;s Work <span className="text-brand-primary">Together</span>
                        </h2>
                        <p className="text-brand-secondary text-lg max-w-2xl mx-auto">
                            Have a project in mind? Whether it&apos;s an AI integration, a full-stack web app, or a data analytics dashboard, I&apos;m ready to help you build it.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-brand-primary/10 rounded-lg text-brand-primary">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Email Me</h4>
                                    <p className="text-brand-secondary">gworku3654@gmail.com</p>
                                    <p className="text-brand-secondary text-sm mt-1">Response within 24 hours</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-brand-primary/10 rounded-lg text-brand-primary">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Call Me</h4>
                                    <p className="text-brand-secondary">+251 936 540 837</p>
                                    <p className="text-brand-secondary text-sm mt-1">Addis Ababa, Ethiopia</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-brand-primary/10 rounded-lg text-brand-primary">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Location</h4>
                                    <p className="text-brand-secondary">Ethiopia</p>
                                    <p className="text-brand-secondary text-sm mt-1">Available for Remote Work</p>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-brand-secondary">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full bg-brand-dark border border-brand-secondary/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-brand-secondary">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full bg-brand-dark border border-brand-secondary/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-brand-secondary">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    className="w-full bg-brand-dark border border-brand-secondary/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all"
                                    placeholder="Project Inquiry"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-brand-secondary">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full bg-brand-dark border border-brand-secondary/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-all resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <Button variant="primary" className="w-full">
                                Send Message
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
