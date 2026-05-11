import { COUNTRIES } from "../data/countries";

export type BuyerType = "particulier" | "professionnel";

export interface TvaInput {
    vendeurCode: string;
    acheteurCode: string;
    buyerType: BuyerType;
    montantHT: number;
}

export interface TvaResult {
    tauxTva: number; // en %
    montantTva: number; // en €
    montantTTC: number; // en €
    montantHT: number; // en € - Ajouté pour l'affichage
    regle: string; // identifiant règle appliquée
    message: string; // texte explicatif
    showOSSWarning: boolean; // afficher avertissement OSS
    isZeroRate: boolean; // TVA = 0%
}

/**
 * Applique les règles de TVA intracommunautaire EU
 *
 * Règle 1: Même pays → TVA du pays
 * Règle 2: Vente à particulier → TVA du pays acheteur
 * Règle 3: Vente à pro sans numéro TVA → TVA du pays acheteur
 * Règle 4: Vente à pro avec numéro TVA → TVA 0% + avertissement OSS
 * Règle 5: Vers Royaume-Uni → TVA 0%
 */
export function calculateTVA(input: TvaInput): TvaResult {
    const { vendeurCode, acheteurCode, buyerType, montantHT } = input;

    const vendeur = COUNTRIES[vendeurCode];
    const acheteur = COUNTRIES[acheteurCode];

    if (!vendeur || !acheteur) {
        return {
            tauxTva: 0,
            montantTva: 0,
            montantTTC: montantHT,
            montantHT: montantHT, // Ajouté
            regle: "erreur",
            message: "Erreur : Pays invalide",
            showOSSWarning: false,
            isZeroRate: true,
        };
    }

    // Règle 5: Vers Royaume-Uni → TVA 0%
    if (acheteurCode === "GB") {
        return {
            tauxTva: 0,
            montantTva: 0,
            montantTTC: montantHT,
            montantHT: montantHT, // Ajouté
            regle: "regle5",
            message:
                "Le Royaume-Uni étant hors UE, aucune TVA n'est applicable. Le client doit déclarer lui-même cette acquisition.",
            showOSSWarning: false,
            isZeroRate: true,
        };
    }

    // Règle 1: Même pays → TVA du pays vendeur
    if (vendeurCode === acheteurCode) {
        const tauxTva = vendeur.taux_tva;
        const montantTva = parseFloat((montantHT * (tauxTva / 100)).toFixed(2));
        const montantTTC = parseFloat((montantHT + montantTva).toFixed(2));

        return {
            tauxTva,
            montantTva,
            montantTTC,
            montantHT: montantHT, // Ajouté
            regle: "regle1",
            message: `Transaction intérieure au même pays. TVA ${tauxTva}% appliquée (taux standard du pays).`,
            showOSSWarning: false,
            isZeroRate: false,
        };
    }

    // Règle 2 & 3: Particulier ou Pro sans numéro TVA → TVA du pays acheteur
    if (buyerType === "particulier") {
        const tauxTva = acheteur.taux_tva;
        const montantTva = parseFloat((montantHT * (tauxTva / 100)).toFixed(2));
        const montantTTC = parseFloat((montantHT + montantTva).toFixed(2));

        return {
            tauxTva,
            montantTva,
            montantTTC,
            montantHT: montantHT, // Ajouté
            regle: "regle2",
            message: `Vente B2C vers ${acheteur.nom}. TVA ${tauxTva}% appliquée (taux du pays acheteur).`,
            showOSSWarning: false,
            isZeroRate: false,
        };
    }

    // Règle 4: Pro avec numéro TVA → TVA 0% + OSS
    // (buyerType === "professionnel")
    return {
        tauxTva: 0,
        montantTva: 0,
        montantTTC: montantHT,
        montantHT: montantHT, // Ajouté
        regle: "regle4",
        message: `Vente B2B intracommunautaire vers ${acheteur.nom}. Exonération de TVA (client peut la récupérer). Pensez à vous enregistrer au régime OSS de l'UE si vous dépassez ${acheteur.seuil_vente_distance}€/an de ventes B2C.`,
        showOSSWarning: true,
        isZeroRate: true,
    };
}

/**
 * Formate un nombre en devise EUR avec 2 décimales
 */
export function formatCurrency(value: number): string {
    return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
    }).format(value);
}

/**
 * Formate un nombre en pourcentage avec 1 décimale si nécessaire
 */
export function formatPercentage(value: number): string {
    if (value % 1 === 0) {
        return `${value}%`;
    }
    return `${value.toFixed(1)}%`;
}