import Link from "next/link";
import { Home, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center p-6 text-center">
            <div className="p-4 bg-brand-primary/10 rounded-full mb-6 animate-pulse">
                <AlertTriangle className="w-12 h-12 text-brand-primary" />
            </div>

            <h1 className="text-6xl md:text-9xl font-bold text-white mb-4 font-heading tracking-tighter">
                404
            </h1>

            <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">
                Page Not <span className="text-brand-primary">Found</span>
            </h2>

            <p className="text-brand-secondary text-lg max-w-md mb-8">
                The data you are looking for seems to have been corrupted or moved to another cluster.
            </p>

            <Link href="/">
                <Button variant="primary" className="flex items-center gap-2">
                    <Home className="w-4 h-4" /> Return Home
                </Button>
            </Link>
        </div>
    );
}
