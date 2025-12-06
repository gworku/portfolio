"use client";

import { BLOG_POSTS } from "@/lib/posts";
import { BlogCard } from "@/components/ui/BlogCard";

export default function BlogListingParams() {
    return (
        <main className="min-h-screen bg-brand-dark pt-24 pb-16">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-heading">
                        Technical <span className="text-brand-primary">Insights</span>
                    </h1>
                    <p className="text-xl text-brand-secondary">
                        Thoughts on Full-Stack Engineering, AI Systems, and the architecture that bridges them.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {BLOG_POSTS.map((post, index) => (
                        <BlogCard key={post.slug} index={index} {...post} />
                    ))}
                </div>

            </div>
        </main>
    );
}
