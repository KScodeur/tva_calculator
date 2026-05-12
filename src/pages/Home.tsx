import { FaChartLine, FaGlobeEurope, FaShieldAlt } from "react-icons/fa";
import Calculator from "../components/Calculator";
import FeatureCard from "../components/FeatureCard";
import FaqItem from "../components/FaqItem";
import SectionHeading from "../components/SectionHeading";
import { useTranslation } from 'react-i18next';

const featureCards = [
    {
        icon: <FaGlobeEurope size={24} className="text-accent" />,
        titleKey: "feature_coverage_title",
        descriptionKey: "feature_coverage_description",
    },
    {
        icon: <FaShieldAlt size={24} className="text-accent" />,
        titleKey: "feature_compliance_title",
        descriptionKey: "feature_compliance_description",
    },
    {
        icon: <FaChartLine size={24} className="text-accent" />,
        titleKey: "feature_calculations_title",
        descriptionKey: "feature_calculations_description",
    },
];

const faqs = [
    {
        questionKey: "faq_reliability_question",
        answerKey: "faq_reliability_answer",
    },
    {
        questionKey: "faq_oss_question",
        answerKey: "faq_oss_answer",
    },
    {
        questionKey: "faq_zero_vat_question",
        answerKey: "faq_zero_vat_answer",
    },
];

export default function Home() {
    const { t } = useTranslation();
    return (
        <main>
            {/* Hero Section */}
            <section id="hero" className="relative overflow-hidden py-16 md:py-20 text-center bg-gradient-to-br from-bg to-bg-light">
                <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="fade-in-up">
                        <p className="section-eyebrow mb-4">{t('hero_eyebrow')}</p>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-text-h leading-tight mb-6">
                            {t('hero_title')}
                        </h1>
                        <p className="text-lg text-text-light mb-10 ">
                            {t('hero_description')}
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4">
                            <a href="#calculator" className="btn btn-primary w-full sm:w-auto max-w-xs text-center">{t('hero_cta_calculator')}</a>
                            <a href="#features" className="btn btn-secondary w-full sm:w-auto max-w-xs text-center">{t('hero_cta_features')}</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-12 md:py-20 bg-bg-light">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow={t('features_eyebrow')}
                        title={t('features_title')}
                        description={t('features_description')}
                    />
                    <div className="mt-16 grid gap-8 md:grid-cols-3">
                        {featureCards.map((feature) => (
                            <FeatureCard
                                key={feature.titleKey}
                                icon={feature.icon}
                                title={t(feature.titleKey)}
                                description={t(feature.descriptionKey)}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Calculator Section */}
            <section id="calculator" className="py-12 md:py-20 bg-bg">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Calculator />
                </div>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="py-12 md:py-20 bg-bg-light">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        eyebrow={t('faq_eyebrow')}
                        title={t('faq_title')}
                        description={t('faq_description')}
                    />
                    <div className="mt-16 space-y-4">
                        {faqs.map((faq) => (
                            <FaqItem key={faq.questionKey} question={t(faq.questionKey)} answer={t(faq.answerKey)} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 md:py-20 bg-bg-light">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="section-title mb-6">{t('cta_title')}</h2>
                    <p className="section-description mb-8">
                        {t('cta_description')}
                    </p>
                    <a href="#calculator" className="btn btn-primary mt-4">
                        {t('cta_button')}
                    </a>
                </div>
            </section>
        </main>
    );
}