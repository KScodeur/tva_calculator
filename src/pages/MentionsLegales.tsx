import { useTranslation } from 'react-i18next';

export default function MentionsLegales() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-bg">
            <main className="py-20 md:py-28">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold text-text-h mb-4">
                            {t('legal_mentions_title', 'Mentions Légales')}
                        </h1>
                        <p className="text-lg text-text-light">
                            {t('legal_mentions_subtitle', 'Informations légales sur TVA Pro')}
                        </p>
                    </div>

                    <div className="prose prose-lg max-w-none text-text-light">
                        {/* <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('legal_editor_title', 'Éditeur du site')}
                            </h2>
                            <div className="bg-bg-light p-6 rounded-lg border border-border">
                                <p className="mb-2"><strong>{t('legal_company_name', 'Nom de l\'entreprise')} :</strong> TVA Pro SARL</p>
                              {/*   <p className="mb-2"><strong>{t('legal_address', 'Adresse')} :</strong> 123 Rue de la Fiscalité, 75001 Paris, France</p> */}
                                {/* <p className="mb-2"><strong>{t('legal_siret', 'SIRET')} :</strong> 123 456 789 00012</p> */}
                                {/* <p className="mb-2"><strong>{t('legal_email', 'Email')} :</strong> contact@kernoly.com</p> */}
                                {/* <p className="mb-2"><strong>{t('legal_phone', 'Téléphone')} :</strong> +33 1 23 45 67 89</p> */}
                                {/* <p className="mb-2"><strong>{t('legal_director', 'Directeur de publication')} :</strong> Jean Dupont</p> */}
                            {/* </div> */}
                        {/* </section> */} 

                        {/* <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('legal_hosting_title', 'Hébergement')}
                            </h2>
                            <div className="bg-bg-light p-6 rounded-lg border border-border">
                                <p className="mb-2"><strong>{t('legal_host_name', 'Nom de l\'hébergeur')} :</strong> Vercel Inc.</p>
                                <p className="mb-2"><strong>{t('legal_host_address', 'Adresse')} :</strong> 340 S Lemon Ave #4133, Walnut, CA 91789, USA</p>
                                <p className="mb-2"><strong>{t('legal_host_website', 'Site web')} :</strong> <a href="https://vercel.com" className="text-accent hover:underline">vercel.com</a></p>
                            </div>
                        </section> */}

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('legal_purpose_title', 'Objet du site')}
                            </h2>
                            <p className="mb-4">
                                {t('legal_purpose_desc', 'Le site TVA Pro est un outil en ligne permettant de calculer la TVA applicable aux transactions intracommunautaires au sein de l\'Union Européenne. Cet outil est fourni à titre informatif et ne constitue pas un conseil fiscal ou comptable.')}
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('legal_liability_title', 'Responsabilité')}
                            </h2>
                            <p className="mb-4">
                                {t('legal_liability_desc', 'L\'éditeur du site s\'efforce d\'assurer l\'exactitude des informations diffusées sur ce site, mais ne peut garantir l\'absence d\'erreurs. L\'utilisateur est seul responsable de l\'utilisation qu\'il fait des informations fournies.')}
                            </p>
                            <p className="mb-4">
                                {t('legal_liability_links', 'Les liens hypertextes présents sur ce site renvoient vers d\'autres sites internet. L\'éditeur du site n\'assume aucune responsabilité quant au contenu de ces sites externes.')}
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('legal_intellectual_title', 'Propriété intellectuelle')}
                            </h2>
                            <p className="mb-4">
                                {t('legal_intellectual_desc', 'Le contenu de ce site (textes, images, graphismes, logos, icônes, sons, logiciels) est protégé par le droit d\'auteur. Toute reproduction, distribution, modification ou exploitation commerciale est interdite sans autorisation préalable.')}
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('legal_data_title', 'Données personnelles')}
                            </h2>
                            <p className="mb-4">
                                {t('legal_data_desc', 'Conformément au Règlement Général sur la Protection des Données (RGPD), les données personnelles collectées sur ce site sont traitées de manière confidentielle. Pour plus d\'informations, consultez notre ')}
                                <a href="/politique-confidentialite" className="text-accent hover:underline">
                                    {t('legal_data_policy', 'Politique de Confidentialité')}
                                </a>.
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('legal_cookies_title', 'Cookies')}
                            </h2>
                            <p className="mb-4">
                                {t('legal_cookies_desc', 'Ce site utilise des cookies techniques nécessaires au fonctionnement du site. Aucun cookie de suivi n\'est utilisé sans consentement préalable.')}
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('legal_law_title', 'Droit applicable')}
                            </h2>
                            <p className="mb-4">
                                {t('legal_law_desc', 'Les présentes mentions légales sont régies par le droit français. En cas de litige, les tribunaux français seront seuls compétents.')}
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('legal_update_title', 'Mise à jour')}
                            </h2>
                            <p className="mb-4">
                                {t('legal_update_desc', 'Les présentes mentions légales ont été mises à jour le 12 mai 2024. Elles peuvent être modifiées à tout moment sans préavis.')}
                            </p>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}