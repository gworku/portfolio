"use client";

import { useState } from "react";
import { BarChart3, TrendingUp, Package } from "lucide-react";

const SAMPLE_DATA = {
    trendingProducts: [
        { name: "Surgical Masks (N95)", mentions: 1247, trend: "+23%" },
        { name: "Digital Thermometers", mentions: 892, trend: "+15%" },
        { name: "Hand Sanitizer (500ml)", mentions: 756, trend: "+8%" },
        { name: "Disposable Gloves", mentions: 634, trend: "+12%" },
    ],
    channelStats: [
        { channel: "Ethiopian Medical Supplies", messages: 2341, products: 156 },
        { channel: "Addis Medical Equipment", messages: 1876, products: 98 },
        { channel: "Healthcare Distributors ET", messages: 1543, products: 112 },
    ],
    detectedProducts: {
        total: 10234,
        today: 342,
        categories: ["Medications", "Equipment", "Supplies", "Diagnostics"],
    },
};

export function TelegramDataDemo() {
    const [activeTab, setActiveTab] = useState<"trends" | "channels" | "detection">("trends");

    return (
        <div className="space-y-8">
            <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Telegram Health Data Platform</h2>
                <p className="text-brand-secondary mb-6">
                    Real-time analytics dashboard for Ethiopian medical business data scraped from Telegram channels.
                    This demo showcases insights from 50+ channels and 10k+ daily messages.
                </p>

                <div className="flex gap-2 mb-6">
                    <button
                        onClick={() => setActiveTab("trends")}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === "trends"
                                ? "bg-brand-primary text-brand-dark"
                                : "bg-brand-dark text-brand-secondary hover:text-white"
                            }`}
                    >
                        Trending Products
                    </button>
                    <button
                        onClick={() => setActiveTab("channels")}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === "channels"
                                ? "bg-brand-primary text-brand-dark"
                                : "bg-brand-dark text-brand-secondary hover:text-white"
                            }`}
                    >
                        Channel Stats
                    </button>
                    <button
                        onClick={() => setActiveTab("detection")}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === "detection"
                                ? "bg-brand-primary text-brand-dark"
                                : "bg-brand-dark text-brand-secondary hover:text-white"
                            }`}
                    >
                        YOLOv8 Detection
                    </button>
                </div>

                {activeTab === "trends" && (
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                            <TrendingUp className="w-5 h-5 text-brand-primary" />
                            <h3 className="text-xl font-bold text-white">Top Trending Products (Last 7 Days)</h3>
                        </div>
                        {SAMPLE_DATA.trendingProducts.map((product, idx) => (
                            <div
                                key={idx}
                                className="p-4 bg-brand-dark rounded-lg border border-brand-secondary/20 hover:border-brand-primary/30 transition-colors"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-white">{product.name}</h4>
                                    <span className="text-green-500 text-sm font-bold">{product.trend}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex-1 bg-brand-secondary/10 rounded-full h-2">
                                        <div
                                            className="bg-brand-primary h-2 rounded-full"
                                            style={{ width: `${(product.mentions / 1500) * 100}%` }}
                                        />
                                    </div>
                                    <span className="text-sm text-brand-secondary">{product.mentions} mentions</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === "channels" && (
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                            <BarChart3 className="w-5 h-5 text-brand-primary" />
                            <h3 className="text-xl font-bold text-white">Top Channels by Activity</h3>
                        </div>
                        {SAMPLE_DATA.channelStats.map((channel, idx) => (
                            <div
                                key={idx}
                                className="p-4 bg-brand-dark rounded-lg border border-brand-secondary/20"
                            >
                                <h4 className="font-bold text-white mb-3">{channel.channel}</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-brand-secondary mb-1">Total Messages</p>
                                        <p className="text-2xl font-bold text-brand-primary">
                                            {channel.messages.toLocaleString()}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-brand-secondary mb-1">Products Detected</p>
                                        <p className="text-2xl font-bold text-brand-primary">{channel.products}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === "detection" && (
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                            <Package className="w-5 h-5 text-brand-primary" />
                            <h3 className="text-xl font-bold text-white">YOLOv8 Object Detection Stats</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="p-6 bg-brand-dark rounded-lg border border-brand-secondary/20 text-center">
                                <p className="text-sm text-brand-secondary mb-2">Total Products Detected</p>
                                <p className="text-4xl font-bold text-brand-primary">
                                    {SAMPLE_DATA.detectedProducts.total.toLocaleString()}
                                </p>
                            </div>
                            <div className="p-6 bg-brand-dark rounded-lg border border-brand-secondary/20 text-center">
                                <p className="text-sm text-brand-secondary mb-2">Detected Today</p>
                                <p className="text-4xl font-bold text-green-500">
                                    {SAMPLE_DATA.detectedProducts.today}
                                </p>
                            </div>
                            <div className="p-6 bg-brand-dark rounded-lg border border-brand-secondary/20 text-center">
                                <p className="text-sm text-brand-secondary mb-2">Model Accuracy (mAP@0.5)</p>
                                <p className="text-4xl font-bold text-brand-primary">87%</p>
                            </div>
                        </div>
                        <div className="p-4 bg-brand-dark rounded-lg border border-brand-secondary/20">
                            <h4 className="font-bold text-white mb-3">Detected Categories</h4>
                            <div className="flex flex-wrap gap-2">
                                {SAMPLE_DATA.detectedProducts.categories.map((category, idx) => (
                                    <span
                                        key={idx}
                                        className="px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full text-sm font-mono border border-brand-primary/20"
                                    >
                                        {category}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="bg-brand-secondary/5 border border-brand-secondary/10 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4">Platform Capabilities</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">50+ Channels</h4>
                        <p className="text-sm text-brand-secondary">Monitored daily</p>
                    </div>
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">10k+ Messages</h4>
                        <p className="text-sm text-brand-secondary">Processed per day</p>
                    </div>
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">dbt + Dagster</h4>
                        <p className="text-sm text-brand-secondary">Data orchestration</p>
                    </div>
                    <div className="p-4 bg-brand-dark rounded-lg">
                        <h4 className="font-bold text-brand-primary mb-2">FastAPI</h4>
                        <p className="text-sm text-brand-secondary">Real-time insights</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
