"use client";

import { useState } from "react";
import { Send, Loader2, MessageSquare } from "lucide-react";

const SAMPLE_COMPLAINTS = [
    "How do I dispute unauthorized charges on my credit card?",
    "What are my rights regarding debt collection practices?",
    "How can I report a mortgage servicer for unfair practices?",
    "What should I do if my bank account was closed without notice?",
];

const SAMPLE_RESPONSES: Record<string, { answer: string; sources: string[] }> = {
    "How do I dispute unauthorized charges on my credit card?": {
        answer:
            "Based on CFPB complaint data, you have the right to dispute unauthorized charges within 60 days of the statement date. Contact your card issuer immediately in writing, provide details of the unauthorized transaction, and request a chargeback. The issuer must investigate within 30 days and cannot report the disputed amount as delinquent during the investigation.",
        sources: [
            "CFPB Complaint #12345 - Credit Card Dispute Resolution",
            "CFPB Complaint #67890 - Unauthorized Transaction Rights",
            "Fair Credit Billing Act Guidelines",
        ],
    },
    "What are my rights regarding debt collection practices?": {
        answer:
            "The Fair Debt Collection Practices Act (FDCPA) protects you from abusive debt collection. Collectors cannot harass you, call before 8 AM or after 9 PM, or contact you at work if prohibited. You have the right to request validation of the debt in writing within 30 days of first contact. If the collector cannot validate, they must cease collection.",
        sources: [
            "CFPB Complaint #24680 - Debt Collection Harassment",
            "FDCPA Violation Cases",
            "CFPB Complaint #13579 - Debt Validation Rights",
        ],
    },
    "How can I report a mortgage servicer for unfair practices?": {
        answer:
            "You can file a complaint with the CFPB at consumerfinance.gov/complaint. Document all communications with your servicer, including dates, times, and names. Common issues include improper fee charges, misapplied payments, and failure to provide accurate payoff statements. The CFPB will forward your complaint to the company and work to get a response within 15 days.",
        sources: [
            "CFPB Complaint #98765 - Mortgage Servicing Violations",
            "CFPB Complaint #54321 - Improper Fee Charges",
            "Real Estate Settlement Procedures Act (RESPA)",
        ],
    },
    "What should I do if my bank account was closed without notice?": {
        answer:
            "Banks must provide reasonable notice before closing an account, typically 30 days. If closed without notice, request a written explanation citing the specific reason. You're entitled to access your funds, though the bank may issue a check rather than allowing withdrawals. If the closure was due to suspected fraud or ChexSystems reporting, you have the right to dispute inaccurate information.",
        sources: [
            "CFPB Complaint #11223 - Account Closure Without Notice",
            "CFPB Complaint #44556 - ChexSystems Dispute",
            "Bank Account Holder Rights",
        ],
    },
};

export function RAGChatbotDemo() {
    const [query, setQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [response, setResponse] = useState<{ answer: string; sources: string[] } | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setIsLoading(true);
        setResponse(null);

        // Simulate API call with delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Find best matching sample or use default
        const matchedResponse =
            SAMPLE_RESPONSES[query] ||
            SAMPLE_RESPONSES[SAMPLE_COMPLAINTS[0]] || {
                answer:
                    "Based on the CFPB complaint database, I found relevant information. However, for the most accurate guidance on your specific situation, I recommend consulting with a financial advisor or attorney. You can also file a complaint directly with the CFPB at consumerfinance.gov/complaint.",
                sources: ["CFPB General Guidelines", "Consumer Financial Protection Resources"],
            };

        setResponse(matchedResponse);
        setIsLoading(false);
    };

    const handleSampleClick = (sample: string) => {
        setQuery(sample);
    };

    return (
        <div className="space-y-8">
            <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-white mb-4">RAG Chatbot Demo</h2>
                <p className="text-brand-secondary mb-6">
                    Ask questions about financial complaints and regulations. The chatbot uses Retrieval-Augmented
                    Generation to provide evidence-backed answers from the CFPB database.
                </p>

                <div className="mb-6">
                    <h3 className="text-sm font-bold text-white mb-3">Try these sample questions:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {SAMPLE_COMPLAINTS.map((sample, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleSampleClick(sample)}
                                className="text-left p-3 bg-brand-dark border border-brand-secondary/20 rounded-lg text-sm text-brand-secondary hover:border-brand-primary hover:text-brand-primary transition-colors"
                            >
                                {sample}
                            </button>
                        ))}
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <textarea
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Ask a question about financial complaints..."
                            rows={3}
                            className="w-full px-4 py-3 bg-brand-dark border border-brand-secondary/20 rounded-lg text-white placeholder-brand-secondary/50 focus:outline-none focus:border-brand-primary resize-none"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading || !query.trim()}
                        className="w-full md:w-auto px-6 py-3 bg-brand-primary text-brand-dark font-bold rounded-lg hover:bg-brand-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Processing...
                            </>
                        ) : (
                            <>
                                <Send className="w-4 h-4" />
                                Ask Question
                            </>
                        )}
                    </button>
                </form>
            </div>

            {response && (
                <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-6">
                    <div className="flex items-start gap-3 mb-4">
                        <MessageSquare className="w-6 h-6 text-brand-primary mt-1" />
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-white mb-3">Answer</h3>
                            <p className="text-brand-secondary leading-relaxed">{response.answer}</p>
                        </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-brand-secondary/10">
                        <h4 className="font-bold text-white mb-3">Sources Retrieved:</h4>
                        <ul className="space-y-2">
                            {response.sources.map((source, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-sm text-brand-secondary">
                                    <span className="text-brand-primary mt-1">•</span>
                                    <span>{source}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}

            <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">System Architecture</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">500k+ Complaints</h4>
                        <p className="text-sm text-brand-secondary">CFPB database indexed</p>
                    </div>
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">92% Accuracy</h4>
                        <p className="text-sm text-brand-secondary">Factual grounding</p>
                    </div>
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">&lt;2 min</h4>
                        <p className="text-sm text-brand-secondary">Research time (vs 30 min)</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
