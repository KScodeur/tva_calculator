import { useTranslation } from 'react-i18next';

export default function PolitiqueConfidentialite() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-bg">
            <main className="py-20 md:py-28">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold text-text-h mb-4">
                            {t('privacy_policy_title', 'Politique de Confidentialité')}
                        </h1>
                        <p className="text-lg text-text-light">
                            {t('privacy_policy_subtitle', 'Protection de vos données personnelles')}
                        </p>
                    </div>

                    <div className="prose prose-lg max-w-none text-text-light">
                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_intro_title', 'Introduction')}
                            </h2>
                            <p className="mb-4">
                                {t('privacy_intro_desc', 'La présente politique de confidentialité décrit comment TVA Pro collecte, utilise et protège vos données personnelles lorsque vous utilisez notre site web et nos services.')}
                            </p>
                            <p className="mb-4">
                                {t('privacy_intro_commitment', 'Nous nous engageons à respecter votre vie privée et à traiter vos données personnelles conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés.')}
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_collected_title', 'Données collectées')}
                            </h2>
                            <div className="bg-bg-light p-6 rounded-lg border border-border mb-4">
                                <h3 className="text-lg font-semibold text-text-h mb-3">
                                    {t('privacy_collected_auto_title', 'Données collectées automatiquement')}
                                </h3>
                                <ul className="list-disc list-inside space-y-2">
                                    <li>{t('privacy_collected_auto_1', 'Adresse IP')}</li>
                                    <li>{t('privacy_collected_auto_2', 'Type de navigateur et version')}</li>
                                    <li>{t('privacy_collected_auto_3', 'Système d\'exploitation')}</li>
                                    <li>{t('privacy_collected_auto_4', 'Pages visitées et durée de consultation')}</li>
                                    <li>{t('privacy_collected_auto_5', 'Préférences de langue')}</li>
                                    <li>{t('privacy_collected_auto_6', 'Préférences d\'affichage (thème clair/sombre)')}</li>
                                </ul>
                            </div>

                            <div className="bg-bg-light p-6 rounded-lg border border-border">
                                <h3 className="text-lg font-semibold text-text-h mb-3">
                                    {t('privacy_collected_manual_title', 'Données que vous nous fournissez')}
                                </h3>
                                <p className="mb-3">
                                    {t('privacy_collected_manual_desc', 'Lorsque vous utilisez notre calculateur de TVA, vous pouvez saisir :')}
                                </p>
                                <ul className="list-disc list-inside space-y-2">
                                    <li>{t('privacy_collected_manual_1', 'Pays du vendeur')}</li>
                                    <li>{t('privacy_collected_manual_2', 'Pays de l\'acheteur')}</li>
                                    <li>{t('privacy_collected_manual_3', 'Type d\'acheteur (particulier/professionnel)')}</li>
                                    <li>{t('privacy_collected_manual_4', 'Montant HT de la transaction')}</li>
                                </ul>
                                <p className="mt-3 text-sm text-text-light">
                                    {t('privacy_collected_manual_note', 'Ces données ne sont pas stockées sur nos serveurs et sont uniquement utilisées pour le calcul en temps réel.')}
                                </p>
                            </div>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_use_title', 'Utilisation des données')}
                            </h2>
                            <p className="mb-4">
                                {t('privacy_use_desc', 'Nous utilisons vos données personnelles pour :')}
                            </p>
                            <ul className="list-disc list-inside space-y-2 mb-4">
                                <li>{t('privacy_use_1', 'Fournir et améliorer notre service de calcul de TVA')}</li>
                                <li>{t('privacy_use_2', 'Analyser l\'utilisation du site pour optimiser l\'expérience utilisateur')}</li>
                                <li>{t('privacy_use_3', 'Assurer la sécurité et prévenir les abus')}</li>
                                <li>{t('privacy_use_4', 'Respecter nos obligations légales')}</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_sharing_title', 'Partage des données')}
                            </h2>
                            <p className="mb-4">
                                {t('privacy_sharing_desc', 'Nous ne vendons, n\'échangeons ni ne louons vos données personnelles à des tiers. Nous pouvons partager vos données dans les cas suivants :')}
                            </p>
                            <ul className="list-disc list-inside space-y-2 mb-4">
                                <li>{t('privacy_sharing_1', 'Avec votre consentement explicite')}</li>
                                <li>{t('privacy_sharing_2', 'Pour respecter nos obligations légales ou réglementaires')}</li>
                                <li>{t('privacy_sharing_3', 'Pour protéger nos droits et notre sécurité')}</li>
                                <li>{t('privacy_sharing_4', 'Avec nos prestataires techniques (hébergement, analyse) sous contrat de confidentialité')}</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_storage_title', 'Durée de conservation')}
                            </h2>
                            <div className="bg-bg-light p-6 rounded-lg border border-border">
                                <ul className="list-disc list-inside space-y-2">
                                    <li><strong>{t('privacy_storage_logs', 'Journaux de connexion')} :</strong> {t('privacy_storage_logs_desc', '30 jours maximum')}</li>
                                    <li><strong>{t('privacy_storage_cookies', 'Cookies techniques')} :</strong> {t('privacy_storage_cookies_desc', 'Session ou 1 an selon le cookie')}</li>
                                    <li><strong>{t('privacy_storage_calc', 'Données de calcul')} :</strong> {t('privacy_storage_calc_desc', 'Non stockées - traitement en temps réel uniquement')}</li>
                                </ul>
                            </div>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_rights_title', 'Vos droits')}
                            </h2>
                            <p className="mb-4">
                                {t('privacy_rights_desc', 'Conformément au RGPD, vous disposez des droits suivants :')}
                            </p>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="bg-bg-light p-4 rounded-lg border border-border">
                                    <h3 className="font-semibold text-text-h mb-2">{t('privacy_right_access', 'Droit d\'accès')}</h3>
                                    <p className="text-sm">{t('privacy_right_access_desc', 'Connaître les données personnelles vous concernant que nous détenons.')}</p>
                                </div>
                                <div className="bg-bg-light p-4 rounded-lg border border-border">
                                    <h3 className="font-semibold text-text-h mb-2">{t('privacy_right_rectification', 'Droit de rectification')}</h3>
                                    <p className="text-sm">{t('privacy_right_rectification_desc', 'Faire corriger des données inexactes ou incomplètes.')}</p>
                                </div>
                                <div className="bg-bg-light p-4 rounded-lg border border-border">
                                    <h3 className="font-semibold text-text-h mb-2">{t('privacy_right_erasure', 'Droit à l\'effacement')}</h3>
                                    <p className="text-sm">{t('privacy_right_erasure_desc', 'Faire supprimer vos données dans certaines conditions.')}</p>
                                </div>
                                <div className="bg-bg-light p-4 rounded-lg border border-border">
                                    <h3 className="font-semibold text-text-h mb-2">{t('privacy_right_portability', 'Droit à la portabilité')}</h3>
                                    <p className="text-sm">{t('privacy_right_portability_desc', 'Recevoir vos données dans un format structuré.')}</p>
                                </div>
                            </div>
                            <p className="mt-4">
                                {t('privacy_rights_contact', 'Pour exercer ces droits, contactez-nous à : ')}
                                <a href="mailto:contact@tva-pro.fr" className="text-accent hover:underline">contact@tva-pro.fr</a>
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_cookies_title', 'Cookies et technologies similaires')}
                            </h2>
                            <div className="bg-bg-light p-6 rounded-lg border border-border">
                                <h3 className="text-lg font-semibold text-text-h mb-3">
                                    {t('privacy_cookies_types', 'Types de cookies utilisés')}
                                </h3>
                                <ul className="list-disc list-inside space-y-2">
                                    <li><strong>{t('privacy_cookies_essential', 'Cookies essentiels')} :</strong> {t('privacy_cookies_essential_desc', 'Nécessaires au fonctionnement du site (langue, thème)')}</li>
                                    <li><strong>{t('privacy_cookies_analytics', 'Cookies analytiques')} :</strong> {t('privacy_cookies_analytics_desc', 'Mesure d\'audience anonymisée (si activés)')}</li>
                                </ul>
                                <p className="mt-3 text-sm text-text-light">
                                    {t('privacy_cookies_manage', 'Vous pouvez gérer vos préférences de cookies via les paramètres de votre navigateur.')}
                                </p>
                            </div>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_security_title', 'Sécurité des données')}
                            </h2>
                            <p className="mb-4">
                                {t('privacy_security_desc', 'Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre la perte, l\'accès non autorisé, la modification ou la divulgation.')}
                            </p>
                            <ul className="list-disc list-inside space-y-2">
                                <li>{t('privacy_security_1', 'Chiffrement des données en transit (HTTPS)')}</li>
                                <li>{t('privacy_security_2', 'Accès limité aux données selon le principe du moindre privilège')}</li>
                                <li>{t('privacy_security_3', 'Surveillance continue des accès et des menaces')}</li>
                                <li>{t('privacy_security_4', 'Sauvegardes régulières et sécurisées')}</li>
                            </ul>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_transfers_title', 'Transferts de données hors UE')}
                            </h2>
                            <p className="mb-4">
                                {t('privacy_transfers_desc', 'Certaines données peuvent être transférées vers des pays hors Union Européenne (notamment pour l\'hébergement chez Vercel aux États-Unis). Dans ce cas, nous nous assurons que des garanties appropriées sont en place (clauses contractuelles types, Privacy Shield, etc.).')}
                            </p>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_contact_title', 'Contact')}
                            </h2>
                            <p className="mb-4">
                                {t('privacy_contact_desc', 'Pour toute question concernant cette politique de confidentialité ou l\'exercice de vos droits, contactez-nous :')}
                            </p>
                            <div className="bg-bg-light p-6 rounded-lg border border-border">
                                <p className="mb-2"><strong>{t('privacy_contact_email', 'Email')} :</strong> <a href="mailto:contact@kernoly.com" className="text-accent hover:underline">contact@kernoly.com</a></p>
                                {/* <p className="mb-2"><strong>{t('privacy_contact_address', 'Adresse')} :</strong> TVA Pro SARL, 123 Rue de la Fiscalité, 75001 Paris, France</p> */}
                                {/* <p className="mb-2"><strong>{t('privacy_contact_dpo', 'Délégué à la protection des données')} :</strong> dpo@tva-pro.fr</p> */}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold text-text-h mb-4">
                                {t('privacy_updates_title', 'Mises à jour de cette politique')}
                            </h2>
                            <p className="mb-4">
                                {t('privacy_updates_desc', 'Cette politique de confidentialité peut être mise à jour pour refléter les changements dans nos pratiques ou la législation applicable. La date de dernière mise à jour est indiquée en haut de cette page.')}
                            </p>
                            <p className="text-sm text-text-light">
                                {t('privacy_updates_last_update', 'Dernière mise à jour : 12 mai 2024')}
                            </p>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}