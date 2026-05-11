import { FaBolt, FaCheckCircle, FaChartLine, FaGlobeEurope, FaShieldAlt, FaQuestionCircle } from "react-icons/fa";
import Calculator from "../components/Calculator";
import FeatureCard from "../components/FeatureCard";
import FaqItem from "../components/FaqItem";
import SectionHeading from "../components/SectionHeading";

const featureCards = [
    {
        icon: <FaGlobeEurope size={24} className="text-accent" />,
        title: "Couverture Complète UE + UK",
        description: "Règles TVA intra-UE, seuils OSS et spécificités du Royaume-Uni pris en charge pour une conformité maximale.",
    },
    {
        icon: <FaShieldAlt size={24} className="text-accent" />,
        title: "Conformité Simplifiée",
        description: "Diagnostic B2C/B2B clair et suivi OSS pour des décisions de facturation fiables et rapides.",
    },
    {
        icon: <FaChartLine size={24} className="text-accent" />,
        title: "Calculs Instantanés",
        description: "Entrez le montant, sélectionnez les pays et obtenez immédiatement le montant TVA, TTC et le régime applicable.",
    },
];

const faqs = [
    {
        question: "Cet outil est-il fiable pour ma facturation ?",
        answer: "TVA Pro est un outil d'estimation puissant basé sur les règles actuelles. Il ne remplace pas la validation par un expert-comptable mais constitue une aide à la décision fiable.",
    },
    {
        question: "Qu'est-ce que le guichet unique de TVA (OSS) ?",
        answer: "L'OSS simplifie la déclaration de TVA pour les ventes B2C à distance dans l'UE. L'outil vous alerte lorsque le seuil de 10 000 € est potentiellement concerné.",
    },
    {
        question: "Pourquoi la TVA est-elle parfois à 0% ?",
        answer: "Dans les ventes B2B intracommunautaires avec un numéro de TVA valide, l'opération est souvent exonérée de TVA (autoliquidation).",
    },
];

export default function Home() {
    return (
        <main>
            {/* Hero Section */}
            <section id="hero" className="relative overflow-hidden py-24 md:py-40 text-center bg-gradient-to-br from-bg to-bg-light">
                <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="fade-in-up">
                        <p className="section-eyebrow mb-4">LA SOLUTION POUR LA TVA EUROPÉENNE</p>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-text-h leading-tight mb-6">
                            Maîtrisez la TVA pour vos ventes en Europe
                        </h1>
                        <p className="text-lg text-text-light mb-10 max-w-2xl mx-auto">
                            Calculez en temps réel la TVA applicable, identifiez les régimes B2B/B2C et assurez la conformité fiscale de vos transactions intracommunautaires.
                        </p>
                        <div className="flex justify-center gap-4">
                            <a href="#calculator" className="btn btn-primary btn-lg">Lancer le calculateur</a>
                            <a href="#features" className="btn btn-secondary btn-lg">Découvrir les avantages</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 md:py-28 bg-bg-light">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Avantages Clés"
                        title="Un outil puissant pour une conformité sereine"
                        description="Conçu pour les entrepreneurs, les équipes commerciales et les experts-comptables qui visent l'excellence opérationnelle."
                    />
                    <div className="mt-16 grid gap-8 md:grid-cols-3">
                        {featureCards.map((feature, index) => (
                            <FeatureCard
                                key={feature.title}
                                icon={feature.icon}
                                title={feature.title}
                                description={feature.description}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Calculator Section */}
            <section id="calculator" className="py-20 md:py-28 bg-bg">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Calculator />
                </div>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="py-20 md:py-28 bg-bg-light">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow="Des Questions ?"
                        title="Réponses claires et concises"
                        description="Pour vous aider à mieux comprendre les enjeux de la TVA intracommunautaire."
                    />
                    <div className="mt-16 space-y-4">
                        {faqs.map((faq) => (
                            <FaqItem key={faq.question} question={faq.question} answer={faq.answer} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 md:py-28 bg-bg-light">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="section-title mb-6">Prêt à simplifier votre gestion de la TVA ?</h2>
                    <p className="section-description mb-8">
                        Utilisez notre calculateur dès maintenant et prenez des décisions éclairées pour vos ventes en Europe.
                    </p>
                    <a href="#calculator" className="btn btn-primary btn-lg">
                        Commencer gratuitement
                    </a>
                </div>
            </section>
        </main>
    );
}