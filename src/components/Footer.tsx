import { FaCalculator } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

export default function Footer() {
    const { t } = useTranslation();
    const navLinks = [
        { href: '#features', text: t('advantages') },
        { href: '#calculator', text: t('estimate_vat') },
        { href: '#faq', text: t('faq') },
    ];

    return (
        <footer className="bg-bg-light border-t border-border">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    {/* Logo & Copyright */}
                    <div className="text-center md:text-left">
                        <a href="#" className="flex items-center justify-center md:justify-start gap-3 mb-4">
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent-bg">
                                <FaCalculator className="text-accent-dark" size={20} />
                            </div>
                            <span className="text-xl font-bold text-text-h">TVA Pro</span>
                        </a>
                        <p className="text-sm text-text-light">
                            {t('footer_copyright', { year: new Date().getFullYear() })}
                        </p>
                        <p className="text-xs text-gray-400 mt-2">
                            {t('footer_disclaimer')}
                        </p>
                    </div>

                    {/* Navigation */}
                    <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-text-light hover:text-text-h transition-colors"
                            >
                                {link.text}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    );
}