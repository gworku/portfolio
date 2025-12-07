export const TECH_STACK = [
    { name: "Python", category: "AI/Data" },
    { name: "React", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Express.js", category: "Backend" },
    { name: "Socket.io", category: "Backend" },
    { name: "GraphQL", category: "Backend" },
    { name: "Pandas", category: "Data" },
    { name: "Tableau", category: "Data" },
    { name: "SQL", category: "Data" },
    { name: "RAG", category: "AI/ML" },
    { name: "Generative AI", category: "AI/ML" },
    { name: "Scrum", category: "Process" },
    { name: "JIRA", category: "Tools" },
    { name: "Product Dev", category: "Process" },
    { name: "Docker", category: "DevOps" }, // Kept one devops skill as it's often implied/needed
];

export function TechStack() {
    return (
        <section className="w-full py-10 bg-brand-dark/50 border-y border-brand-secondary/10 overflow-hidden">
            <div className="flex w-full">
                <div className="flex animate-marquee whitespace-nowrap">
                    {[...TECH_STACK, ...TECH_STACK].map((tech, index) => (
                        <div
                            key={`${tech.name}-${index}`}
                            className="mx-8 flex items-center gap-2 text-brand-secondary opacity-50 hover:opacity-100 transition-opacity cursor-default"
                        >
                            <span className="text-xl font-bold font-mono">{tech.name}</span>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-brand-secondary/10 text-brand-primary">
                                {tech.category}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
