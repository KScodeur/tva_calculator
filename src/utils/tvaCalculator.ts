import { COUNTRIES } from "../data/countries";

export type BuyerType = "particulier" | "professionnel";

export interface TvaInput {
    sellerCode: string;
    buyerCode: string;
    buyerType: BuyerType;
    amount: number;
    buyerVatNumber?: string; // Ajouté pour distinguer les professionnels avec/sans numéro de TVA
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
    const { sellerCode, buyerCode, buyerType, amount } = input;

    const vendeur = COUNTRIES[sellerCode];
    const acheteur = COUNTRIES[buyerCode];

    if (!vendeur || !acheteur) {
        return {
            tauxTva: 0,
            montantTva: 0,
            montantTTC: amount,
            montantHT: amount, // Ajouté
            regle: "erreur",
            message: "Erreur : Pays invalide",
            showOSSWarning: false,
            isZeroRate: true,
        };
    }

    // Règle 5: Vers Royaume-Uni → TVA 0%
    if (buyerCode === "GB") {
        return {
            tauxTva: 0,
            montantTva: 0,
            montantTTC: amount,
            montantHT: amount, // Ajouté
            regle: "regle5",
            message:
                "Le Royaume-Uni étant hors UE, aucune TVA n'est applicable. Le client doit déclarer lui-même cette acquisition.",
            showOSSWarning: false,
            isZeroRate: true,
        };
    }

    // Règle 1: Même pays → TVA du pays vendeur
    if (sellerCode === buyerCode) {
        const tauxTva = vendeur.taux_tva;
        const montantTva = parseFloat((amount * (tauxTva / 100)).toFixed(2));
        const montantTTC = parseFloat((amount + montantTva).toFixed(2));

        return {
            tauxTva,
            montantTva,
            montantTTC,
            montantHT: amount, // Ajouté
            regle: "regle1",
            message: `Transaction intérieure au même pays. TVA ${tauxTva}% appliquée (taux standard du pays).`,
            showOSSWarning: false,
            isZeroRate: false,
        };
    }

    // Règle 2 & 3: Particulier ou Pro sans numéro TVA → TVA du pays acheteur
    if (buyerType === "particulier" || (buyerType === "professionnel" && !input.buyerVatNumber)) {
        const tauxTva = acheteur.taux_tva;
        const montantTva = parseFloat((amount * (tauxTva / 100)).toFixed(2));
        const montantTTC = parseFloat((amount + montantTva).toFixed(2));

        return {
            tauxTva,
            montantTva,
            montantTTC,
            montantHT: amount, // Ajouté
            regle: buyerType === "particulier" ? "regle2" : "regle3", // Différencier la règle pour le message
            message: buyerType === "particulier"
                ? `Vente B2C vers ${acheteur.nom}. TVA ${tauxTva}% appliquée (taux du pays acheteur).`
                : `Vente B2B vers ${acheteur.nom} (sans numéro de TVA). TVA ${tauxTva}% appliquée (taux du pays acheteur).`,
            showOSSWarning: false,
            isZeroRate: false,
        };
    }

    // Règle 4: Pro avec numéro TVA → TVA 0% + OSS
    // (buyerType === "professionnel" et input.buyerVatNumber est présent)
    return {
        tauxTva: 0,
        montantTva: 0,
        montantTTC: amount,
        montantHT: amount, // Ajouté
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