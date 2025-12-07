"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";

export function FraudDetectionDemo() {
    const [formData, setFormData] = useState({
        purchaseValue: "150",
        signupTime: "2",
        deviceId: "unique",
        ipCountry: "US",
    });
    const [result, setResult] = useState<{ isFraud: boolean; confidence: number; riskFactors: string[] } | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Simulate ML model prediction
        const purchaseValue = parseFloat(formData.purchaseValue);
        const signupTime = parseFloat(formData.signupTime);

        let fraudScore = 0;
        const riskFactors: string[] = [];

        if (purchaseValue > 500) {
            fraudScore += 0.3;
            riskFactors.push("High transaction value");
        }
        if (signupTime < 1) {
            fraudScore += 0.4;
            riskFactors.push("Suspicious signup-to-purchase time (<1 hour)");
        }
        if (formData.deviceId === "duplicate") {
            fraudScore += 0.3;
            riskFactors.push("Device ID linked to multiple accounts");
        }
        if (formData.ipCountry === "NG" || formData.ipCountry === "RU") {
            fraudScore += 0.2;
            riskFactors.push("High-risk country");
        }

        setResult({
            isFraud: fraudScore > 0.5,
            confidence: Math.min(fraudScore * 100, 95),
            riskFactors: riskFactors.length > 0 ? riskFactors : ["No significant risk factors detected"],
        });
    };

    return (
        <div className="space-y-8">
            <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Fraud Detection Simulator</h2>
                <p className="text-brand-secondary mb-6">
                    This demo simulates the fraud detection model. Enter transaction details to see how the ML model
                    classifies the transaction.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-white mb-2">Purchase Value ($)</label>
                            <input
                                type="number"
                                value={formData.purchaseValue}
                                onChange={(e) => setFormData({ ...formData, purchaseValue: e.target.value })}
                                className="w-full px-4 py-2 bg-brand-dark border border-brand-secondary/20 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-white mb-2">
                                Signup to Purchase Time (hours)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                value={formData.signupTime}
                                onChange={(e) => setFormData({ ...formData, signupTime: e.target.value })}
                                className="w-full px-4 py-2 bg-brand-dark border border-brand-secondary/20 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-white mb-2">Device ID Status</label>
                            <select
                                value={formData.deviceId}
                                onChange={(e) => setFormData({ ...formData, deviceId: e.target.value })}
                                className="w-full px-4 py-2 bg-brand-dark border border-brand-secondary/20 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                            >
                                <option value="unique">Unique</option>
                                <option value="duplicate">Duplicate (Suspicious)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-white mb-2">IP Country</label>
                            <select
                                value={formData.ipCountry}
                                onChange={(e) => setFormData({ ...formData, ipCountry: e.target.value })}
                                className="w-full px-4 py-2 bg-brand-dark border border-brand-secondary/20 rounded-lg text-white focus:outline-none focus:border-brand-primary"
                            >
                                <option value="US">United States</option>
                                <option value="UK">United Kingdom</option>
                                <option value="NG">Nigeria (High Risk)</option>
                                <option value="RU">Russia (High Risk)</option>
                                <option value="ET">Ethiopia</option>
                            </select>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full md:w-auto px-6 py-3 bg-brand-primary text-brand-dark font-bold rounded-lg hover:bg-brand-primary/90 transition-colors"
                    >
                        Analyze Transaction
                    </button>
                </form>
            </div>

            {result && (
                <div
                    className={`border rounded-xl p-6 ${result.isFraud
                            ? "bg-red-500/10 border-red-500/30"
                            : "bg-green-500/10 border-green-500/30"
                        }`}
                >
                    <div className="flex items-center gap-3 mb-4">
                        {result.isFraud ? (
                            <AlertTriangle className="w-8 h-8 text-red-500" />
                        ) : (
                            <CheckCircle className="w-8 h-8 text-green-500" />
                        )}
                        <div>
                            <h3 className="text-2xl font-bold text-white">
                                {result.isFraud ? "Fraudulent Transaction" : "Legitimate Transaction"}
                            </h3>
                            <p className="text-sm text-brand-secondary">
                                Confidence: {result.confidence.toFixed(1)}%
                            </p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h4 className="font-bold text-white flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            Risk Factors:
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-brand-secondary">
                            {result.riskFactors.map((factor, idx) => (
                                <li key={idx}>{factor}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}

            <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Model Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">94% Precision</h4>
                        <p className="text-sm text-brand-secondary">High accuracy in fraud detection</p>
                    </div>
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">SHAP Explainability</h4>
                        <p className="text-sm text-brand-secondary">Interpretable risk scores</p>
                    </div>
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">Real-time Processing</h4>
                        <p className="text-sm text-brand-secondary">Instant fraud assessment</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
