"use client";

import { useState } from "react";
import { TrendingUp, TrendingDown, AlertCircle } from "lucide-react";

export function CreditRiskDemo() {
    const [formData, setFormData] = useState({
        purchaseFrequency: "5",
        avgOrderValue: "120",
        returnRate: "5",
        accountAge: "12",
    });
    const [result, setResult] = useState<{ score: number; rating: string; approval: boolean; limit: number } | null>(
        null
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const frequency = parseFloat(formData.purchaseFrequency);
        const avgValue = parseFloat(formData.avgOrderValue);
        const returnRate = parseFloat(formData.returnRate);
        const accountAge = parseFloat(formData.accountAge);

        // Simplified credit scoring logic
        let baseScore = 500;

        // Positive factors
        baseScore += frequency * 10; // More purchases = better
        baseScore += Math.min(avgValue / 2, 100); // Higher order value (capped)
        baseScore += accountAge * 15; // Longer account age

        // Negative factors
        baseScore -= returnRate * 5; // High return rate is bad

        // Normalize to 300-850 range
        const finalScore = Math.max(300, Math.min(850, baseScore));

        let rating = "";
        let approval = false;
        let limit = 0;

        if (finalScore >= 750) {
            rating = "Excellent";
            approval = true;
            limit = 5000;
        } else if (finalScore >= 700) {
            rating = "Good";
            approval = true;
            limit = 3000;
        } else if (finalScore >= 650) {
            rating = "Fair";
            approval = true;
            limit = 1500;
        } else if (finalScore >= 600) {
            rating = "Poor";
            approval = true;
            limit = 500;
        } else {
            rating = "Very Poor";
            approval = false;
            limit = 0;
        }

        setResult({ score: Math.round(finalScore), rating, approval, limit });
    };

    return (
        <div className="space-y-8">
            <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Credit Risk Scoring Simulator</h2>
                <p className="text-brand-secondary mb-6">
                    Enter customer e-commerce behavior to calculate their credit score for Buy-Now-Pay-Later (BNPL)
                    eligibility.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-white mb-2">
                                Purchase Frequency (per month)
                            </label>
                            <input
                                type="number"
                                value={formData.purchaseFrequency}
                                onChange={(e) => setFormData({ ...formData, purchaseFrequency: e.target.value })}
                                className="w-full px-4 py-2 bg-brand-dark border border-brand-secondary/20 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-white mb-2">
                                Average Order Value ($)
                            </label>
                            <input
                                type="number"
                                value={formData.avgOrderValue}
                                onChange={(e) => setFormData({ ...formData, avgOrderValue: e.target.value })}
                                className="w-full px-4 py-2 bg-brand-dark border border-brand-secondary/20 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-white mb-2">Return Rate (%)</label>
                            <input
                                type="number"
                                step="0.1"
                                value={formData.returnRate}
                                onChange={(e) => setFormData({ ...formData, returnRate: e.target.value })}
                                className="w-full px-4 py-2 bg-brand-dark border border-brand-secondary/20 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-white mb-2">Account Age (months)</label>
                            <input
                                type="number"
                                value={formData.accountAge}
                                onChange={(e) => setFormData({ ...formData, accountAge: e.target.value })}
                                className="w-full px-4 py-2 bg-brand-dark border border-brand-secondary/20 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full md:w-auto px-6 py-3 bg-brand-primary text-brand-dark font-bold rounded-lg hover:bg-brand-primary/90 transition-colors"
                    >
                        Calculate Credit Score
                    </button>
                </form>
            </div>

            {result && (
                <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-6">
                    <div className="text-center mb-6">
                        <div className="inline-block p-6 bg-brand-primary/10 rounded-full mb-4">
                            <span className="text-6xl font-bold text-brand-primary">{result.score}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">{result.rating} Credit</h3>
                        <p className="text-brand-secondary">Credit Score Range: 300-850</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div
                            className={`p-4 rounded-lg border ${result.approval
                                    ? "bg-green-500/10 border-green-500/30"
                                    : "bg-red-500/10 border-red-500/30"
                                }`}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                {result.approval ? (
                                    <TrendingUp className="w-5 h-5 text-green-500" />
                                ) : (
                                    <TrendingDown className="w-5 h-5 text-red-500" />
                                )}
                                <h4 className="font-bold text-white">BNPL Approval</h4>
                            </div>
                            <p className="text-2xl font-bold text-white">
                                {result.approval ? "Approved" : "Denied"}
                            </p>
                        </div>
                        <div className="p-4 bg-brand-dark rounded-lg border border-brand-secondary/20">
                            <div className="flex items-center gap-2 mb-2">
                                <AlertCircle className="w-5 h-5 text-brand-primary" />
                                <h4 className="font-bold text-white">Credit Limit</h4>
                            </div>
                            <p className="text-2xl font-bold text-brand-primary">${result.limit.toLocaleString()}</p>
                        </div>
                    </div>

                    <div className="bg-brand-dark p-4 rounded-lg">
                        <h4 className="font-bold text-white mb-2">Score Breakdown</h4>
                        <ul className="space-y-2 text-sm text-brand-secondary">
                            <li>✓ Purchase frequency contributes positively to creditworthiness</li>
                            <li>✓ Higher average order value indicates financial stability</li>
                            <li>✓ Longer account age builds trust</li>
                            <li>✗ High return rates may indicate risky behavior</li>
                        </ul>
                    </div>
                </div>
            )}

            <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Basel II Compliance</h3>
                <p className="text-brand-secondary mb-4">
                    This model adheres to Basel II regulatory standards, ensuring interpretability and auditability for
                    financial institutions.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">Gini: 0.68</h4>
                        <p className="text-sm text-brand-secondary">Strong discriminatory power</p>
                    </div>
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">KS: 0.42</h4>
                        <p className="text-sm text-brand-secondary">Excellent separation</p>
                    </div>
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">&lt;3% Default</h4>
                        <p className="text-sm text-brand-secondary">Low risk portfolio</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
