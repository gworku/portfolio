/**
 * Site configuration
 * Update this after deployment with your actual domain
 */
export const siteConfig = {
  name: "Girma Worku",
  title: "Girma Worku | Software Programmer & IT Leader",
  description:
    "Girma Worku Assefa is an experienced Software Programmer and IT Leader with a Master's in Data Science. Specializing in digital transformation, ERP implementation, and large-scale billing systems for the public sector.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_URL ||
    "https://portfolio-gworku.vercel.app", // Fallback - update after deployment
  ogImage: "/opengraph-image",
  links: {
    github: "https://github.com/gworku",
    linkedin: "https://www.linkedin.com/in/girma-worku-745a77219/",
    email: "gworku3654@gmail.com",
    phone: "+251936540837",
  },
};

