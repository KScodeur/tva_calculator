interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    description: string;
}

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
    return (
        <div className="section-heading text-center fade-in-up">
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 className="section-title">{title}</h2>
            <p className="section-description">{description}</p>
        </div>
    );
}