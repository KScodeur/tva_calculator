import type { ReactNode } from "react";

interface FeatureCardProps {
    icon: ReactNode;
    title: string;
    description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
    return (
        <div className="card p-8 text-center items-center flex flex-col fade-in-up">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-accent-bg mb-6">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-text-h mb-3">{title}</h3>
            <p className="text-sm leading-relaxed text-text-light">{description}</p>
        </div>
    );
}