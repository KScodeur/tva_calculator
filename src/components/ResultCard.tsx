import { FaExclamationTriangle, FaLock } from "react-icons/fa";
import type { TvaResult } from "../utils/tvaCalculator";
import { formatCurrency, formatPercentage } from "../utils/tvaCalculator";
import { useTranslation } from 'react-i18next';


interface ResultCardProps {
    result: TvaResult;
}


const StatItem = ({ labelKey, value }: { labelKey: string; value: string }) => {
    const { t } = useTranslation();
    return (
        <div className="flex justify-between items-baseline py-4 border-b border-border last:border-b-0">
            <span className="text-sm text-text-light">{t(labelKey)}</span>
            <span className="text-lg font-semibold text-text-h">{value}</span>
        </div>
    );
};


export default function ResultCard({ result }: ResultCardProps) {
    const { t } = useTranslation();
    const isZeroRate = result.isZeroRate;


    return (
        <div className="fade-in-up mt-12">
            <div className="card p-8 md:p-10">
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-semibold text-text-h mb-2">{t('calculation_result_title')}</h3>
                    <p className={`font-semibold ${isZeroRate ? 'text-green-600' : 'text-accent'}`}>
                        {result.message}
                    </p>
                </div>


                <div className="bg-bg-light rounded-xl p-6 text-center mb-8 border border-border">
                    <p className="text-sm font-medium text-text-light block mb-2">{t('amount_to_invoice_ttc')}</p>
                    <span className="text-5xl font-bold text-text-h tracking-tight">
                        {formatCurrency(result.montantTTC)}
                    </span>
                </div>


                <div className="space-y-2 mb-8">
                    <StatItem labelKey="amount_ht" value={formatCurrency(result.montantHT)} />
                    <StatItem labelKey="applicable_vat_rate" value={formatPercentage(result.tauxTva)} />
                    <StatItem labelKey="vat_amount" value={formatCurrency(result.montantTva)} />
                </div>


                <div className="space-y-4">
                    {result.showOSSWarning && (
                        <div className="flex items-start gap-3 bg-yellow-50 text-yellow-800 p-4 rounded-lg text-sm">
                            <FaExclamationTriangle className="flex-shrink-0 mt-0.5" />
                            <span>{t('oss_warning_message')}</span>
                        </div>
                    )}
                    <div className="flex items-start gap-3 bg-gray-50 text-red-800 p-4 rounded-lg text-xs">
                        <FaLock className="flex-shrink-0 mt-0.5" />
                        <span>{t('disclaimer_message')}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}