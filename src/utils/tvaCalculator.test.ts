import { describe, it, expect } from 'vitest';
import { calculateTVA, formatCurrency, formatPercentage, type TvaInput } from './tvaCalculator';

describe('calculateTVA', () => {
    it('should handle invalid countries', () => {
        const input: TvaInput = {
            sellerCode: 'INVALID',
            buyerCode: 'FR',
            buyerType: 'particulier',
            amount: 100
        };

        const result = calculateTVA(input);

        expect(result.regle).toBe('erreur');
        expect(result.message).toContain('Erreur : Pays invalide');
        expect(result.tauxTva).toBe(0);
        expect(result.montantTva).toBe(0);
        expect(result.montantTTC).toBe(100);
        expect(result.isZeroRate).toBe(true);
    });

    it('should apply rule 1: same country', () => {
        const input: TvaInput = {
            sellerCode: 'AT',
            buyerCode: 'AT',
            buyerType: 'particulier',
            amount: 100
        };

        const result = calculateTVA(input);

        expect(result.regle).toBe('regle1');
        expect(result.tauxTva).toBe(20); // Austria's VAT rate
        expect(result.montantTva).toBe(20);
        expect(result.montantTTC).toBe(120);
        expect(result.montantHT).toBe(100);
        expect(result.isZeroRate).toBe(false);
        expect(result.showOSSWarning).toBe(false);
    });

    it('should apply rule 2: B2C different countries', () => {
        const input: TvaInput = {
            sellerCode: 'AT',
            buyerCode: 'BE',
            buyerType: 'particulier',
            amount: 100
        };

        const result = calculateTVA(input);

        expect(result.regle).toBe('regle2');
        expect(result.tauxTva).toBe(21); // Belgium's VAT rate
        expect(result.montantTva).toBe(21);
        expect(result.montantTTC).toBe(121);
        expect(result.montantHT).toBe(100);
        expect(result.isZeroRate).toBe(false);
        expect(result.showOSSWarning).toBe(false);
        expect(result.message).toContain('Vente B2C vers Belgique');
    });

    it('should apply rule 4: B2B different countries', () => {
        const input: TvaInput = {
            sellerCode: 'AT',
            buyerCode: 'BE',
            buyerType: 'professionnel',
            amount: 100
        };

        const result = calculateTVA(input);

        expect(result.regle).toBe('regle4');
        expect(result.tauxTva).toBe(0);
        expect(result.montantTva).toBe(0);
        expect(result.montantTTC).toBe(100);
        expect(result.montantHT).toBe(100);
        expect(result.isZeroRate).toBe(true);
        expect(result.showOSSWarning).toBe(true);
        expect(result.message).toContain('Vente B2B intracommunautaire');
    });

    it('should apply rule 5: sale to UK', () => {
        const input: TvaInput = {
            sellerCode: 'AT',
            buyerCode: 'GB',
            buyerType: 'particulier',
            amount: 100
        };

        const result = calculateTVA(input);

        expect(result.regle).toBe('regle5');
        expect(result.tauxTva).toBe(0);
        expect(result.montantTva).toBe(0);
        expect(result.montantTTC).toBe(100);
        expect(result.montantHT).toBe(100);
        expect(result.isZeroRate).toBe(true);
        expect(result.showOSSWarning).toBe(false);
        expect(result.message).toContain('Royaume-Uni');
    });
});

describe('formatCurrency', () => {
    it('should format numbers as EUR currency', () => {
        const result = formatCurrency(1234.56);
        expect(result).toContain('1');
        expect(result).toContain('234,56');
        expect(result).toContain('€');
        expect(result).toMatch(/^\d{1,3}(?:\s\d{3})*,\d{2}\s*€$/);
    });
});

describe('formatPercentage', () => {
    it('should format whole numbers without decimals', () => {
        expect(formatPercentage(20)).toBe('20%');
        expect(formatPercentage(0)).toBe('0%');
    });

    it('should format decimal numbers with one decimal', () => {
        expect(formatPercentage(20.5)).toBe('20.5%');
        expect(formatPercentage(17.9)).toBe('17.9%');
    });
});