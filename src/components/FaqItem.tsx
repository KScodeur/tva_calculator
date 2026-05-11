import { FaChevronDown } from "react-icons/fa";

interface FaqItemProps {
    question: string;
    answer: string;
}

export default function FaqItem({ question, answer }: FaqItemProps) {
    return (
        <details className="py-6 border-b border-border last:border-b-0 group">
            <summary className="flex justify-between items-center cursor-pointer list-none">
                <h3 className="text-lg font-semibold text-text-h">{question}</h3>
                <div className="transition-transform duration-300 transform group-open:rotate-180">
                    <FaChevronDown className="text-accent text-lg" />
                </div>
            </summary>
            <div className="mt-4 text-base text-text-light leading-relaxed">
                <p>{answer}</p>
            </div>
        </details>
    );
}