import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { useState } from "react";
import { FaUser, FaBuilding } from "react-icons/fa";
import { COUNTRY_OPTIONS } from "../data/countries";
import { calculateTVA } from "../utils/tvaCalculator";
import type { TvaInput, BuyerType, TvaResult } from "../utils/tvaCalculator";
import ResultCard from "./ResultCard";
import { useTranslation } from "react-i18next";

interface FormData {
    sellerCode: string;
    buyerCode: string;
    buyerType: BuyerType;
    amount: string;
}

// Styles personnalisés pour react-select afin de gérer le mode sombre
const customSelectStyles = {
    control: (provided: any) => ({
        ...provided,
        backgroundColor: 'var(--bg)',
        borderColor: 'var(--border)',
        color: 'var(--text)',
        '&:hover': {
            borderColor: 'var(--border)', // Garde la couleur de la bordure cohérente au survol
        },
    }),
    menu: (provided: any) => ({
        ...provided,
        backgroundColor: 'var(--bg-light)',
        borderColor: 'var(--border)',
        boxShadow: 'var(--shadow-md)',
    }),
    option: (provided: any, state: any) => ({
        ...provided,
        backgroundColor: state.isSelected
            ? 'var(--accent)'
            : state.isFocused
                ? 'var(--accent-bg)'
                : 'var(--bg)',
        color: state.isSelected ? 'white' : 'var(--text)',
        '&:active': {
            backgroundColor: 'var(--accent)', // État actif
        },
    }),
    singleValue: (provided: any) => ({
        ...provided,
        color: 'var(--text)',
    }),
    input: (provided: any) => ({
        ...provided,
        color: 'var(--text)',
    }),
    placeholder: (provided: any) => ({
        ...provided,
        color: 'var(--text-light)',
    }),
};

export default function Calculator() {
    const { t } = useTranslation();
    const [result, setResult] = useState<TvaResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { control, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            sellerCode: "",
            buyerCode: "",
            buyerType: "particulier",
            amount: "",
        },
    });

    const onSubmit = async (data: FormData) => {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 300));
        const input: TvaInput = {
            sellerCode: data.sellerCode,
            buyerCode: data.buyerCode,
            buyerType: data.buyerType,
            amount: parseFloat(data.amount) || 0,
        };
        const calculResult = calculateTVA(input);
        setResult(calculResult);
        setIsLoading(false);
    };

    const handleReset = () => {
        reset();
        setResult(null);
    };

    return (
        <div className="w-full max-w-3xl mx-auto">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="card p-8 md:p-12">
                    <div className="text-center mb-10">
                        <h2 className="section-title">{t('parameters')}</h2>
                        <p className="section-description">{t('parameters_description')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label htmlFor="sellerCountry" className="block text-text-h text-sm font-bold mb-2">
                                {t('seller_country')}
                            </label>
                            <Controller
                                name="sellerCode"
                                control={control}
                                rules={{ required: t('select_country_required') }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        inputId="sellerCode"
                                        options={COUNTRY_OPTIONS}
                                        placeholder={t('select_placeholder')}
                                        styles={customSelectStyles} // Utilisation des styles personnalisés
                                        isSearchable
                                        value={COUNTRY_OPTIONS.find(option => option.value === field.value)}
                                        onChange={(selectedOption) => field.onChange(selectedOption ? selectedOption.value : '')}
                                    />
                                )}
                            />
                            {errors.sellerCode && <p className="form-error">⚠ {errors.sellerCode.message}</p>}
                        </div>
                        <div>
                            <label htmlFor="buyerCode" className="block text-text-h text-sm font-bold mb-2">
                                {t('buyer_country')}
                            </label>
                            <Controller
                                name="buyerCode"
                                control={control}
                                rules={{ required: t('select_country_required') }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        inputId="acheteurCode"
                                        options={COUNTRY_OPTIONS}
                                        placeholder={t('select_placeholder')}
                                        styles={customSelectStyles} // Utilisation des styles personnalisés
                                        isSearchable
                                        value={COUNTRY_OPTIONS.find(option => option.value === field.value)}
                                        onChange={(selectedOption) => field.onChange(selectedOption ? selectedOption.value : '')}
                                    />
                                )}
                            />
                            {errors.buyerCode && <p className="form-error">⚠ {errors.buyerCode.message}</p>}
                        </div>
                    </div>

                    <div className="mb-6">
                        <label htmlFor="buyerType" className="block text-text-h text-sm font-bold mb-2">
                            {t('buyer_type')}
                        </label>
                        <Controller
                            name="buyerType"
                            control={control}
                            render={({ field }) => (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => field.onChange("particulier")}
                                        className={`form-radio-btn ${field.value === "particulier" ? 'selected' : ''}`}
                                    >
                                        <FaUser className="w-5 h-5 text-text-light" />
                                        <span>{t('individual')}</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => field.onChange("professionnel")}
                                        className={`form-radio-btn ${field.value === "professionnel" ? 'selected' : ''}`}
                                    >
                                        <FaBuilding className="w-5 h-5 text-text-light" />
                                        <span>{t('professional')}</span>
                                    </button>
                                </div>
                            )}
                        />
                    </div>

                    <div className="mb-8">
                        <label htmlFor="amount" className="block text-text-h text-sm font-bold mb-2">
                            {t('amount_ht')}
                        </label>
                        <div className="relative">
                            <Controller
                                name="amount"
                                control={control}
                                rules={{
                                    required: t('amount_required'),
                                    min: { value: 0, message: t('amount_positive') }
                                }}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        id="amount"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        placeholder="0.00"
                                        className="form-input text-right pr-10"
                                    />
                                )}
                            />
                            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-text-light">€</span>
                        </div>
                        {errors.amount && <p className="form-error">⚠ {errors.amount.message}</p>}
                    </div>

                    <div className="flex flex-col items-center">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="btn btn-primary w-full max-w-xs"
                        >
                            {isLoading ? t('calculating') : t('calculate_tva')}
                        </button>
                        <button
                            type="button"
                            onClick={handleReset}
                            className="mt-3 text-sm font-medium text-text-light hover:text-text"
                        >
                            {t('reset')}
                        </button>
                    </div>
                </div>
            </form>

            {result && <ResultCard result={result} />}
        </div>
    );
}
