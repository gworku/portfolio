import { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { BLOG_POSTS } from "@/lib/posts";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = siteConfig.url;

    // Static Pages
    const routes = [
        "",
        "/about",
        "/projects",
        "/blog",
        "/resume",
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: route === "" ? 1 : 0.8,
    }));

    // Dynamic Projects
    const projectRoutes = PROJECTS.map((project) => ({
        url: `${baseUrl}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.9,
    }));

    // Dynamic Blog Posts
    const blogRoutes = BLOG_POSTS.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date), // Use post date
        changeFrequency: "weekly" as const,
        priority: 0.7,
    }));

    return [...routes, ...projectRoutes, ...blogRoutes];
}
