import { useState, useEffect } from 'react';
import { FaCalculator, FaBars, FaTimes } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle'; // Import du ThemeToggle
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from 'react-i18next';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { t } = useTranslation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#hero', text: t('discover') },
        { href: '#features', text: t('advantages') },
        { href: '#calculator', text: t('estimate_vat') },
        { href: '#faq', text: t('faq') },
    ];

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bg/80 dark:bg-bg-darker/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'
                }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2">
                        <FaCalculator className="text-accent" size={24} />
                        <span className="text-xl font-bold text-text-h">TVA Pro</span>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-text-light hover:text-text transition-colors"
                            >
                                {link.text}
                            </a>
                        ))}
                    </nav>

                    {/* CTA & Mobile Menu Button & Theme Toggle & Language Switcher */}
                    <div className="flex items-center gap-4">
                        <LanguageSwitcher /> {/* Ajout du LanguageSwitcher ici */}
                        <ThemeToggle /> {/* Ajout du ThemeToggle ici */}
                        <a href="#calculator" className="hidden sm:inline-flex btn btn-primary">
                            {t('calculate_tva')}
                        </a>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden p-2 rounded-md text-text-light hover:bg-accent-light/50 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-bg dark:bg-bg-darker border-t border-border"> {/* Ajustement du fond pour le mode sombre */}
                    <nav className="flex flex-col p-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="px-4 py-3 rounded-lg text-base font-medium text-text-light hover:text-text-h hover:bg-bg-light transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.text}
                            </a>
                        ))}
                        <a href="#calculator" className="mt-4 btn btn-primary w-full" onClick={() => setIsMenuOpen(false)}>
                            {t('calculate_tva')}
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}