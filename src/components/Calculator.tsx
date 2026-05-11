import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import { useState } from "react";
import { FaUser, FaBuilding } from "react-icons/fa";
import { COUNTRY_OPTIONS } from "../data/countries";
import { calculateTVA } from "../utils/tvaCalculator";
import type { TvaInput, BuyerType, TvaResult } from "../utils/tvaCalculator";
import ResultCard from "./ResultCard";

interface FormData {
    vendeurCode: string;
    acheteurCode: string;
    buyerType: BuyerType;
    montantHT: string;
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
    const [result, setResult] = useState<TvaResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { control, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
        defaultValues: {
            vendeurCode: "",
            acheteurCode: "",
            buyerType: "particulier",
            montantHT: "",
        },
    });

    const onSubmit = async (data: FormData) => {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 300));
        const input: TvaInput = {
            vendeurCode: data.vendeurCode,
            acheteurCode: data.acheteurCode,
            buyerType: data.buyerType,
            montantHT: parseFloat(data.montantHT) || 0,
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
                        <h2 className="section-title">Paramètres de la transaction</h2>
                        <p className="section-description">Entrez les informations pour obtenir un calcul précis.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="form-label" htmlFor="vendeurCode">Pays du vendeur</label>
                            <Controller
                                name="vendeurCode"
                                control={control}
                                rules={{ required: "Veuillez sélectionner un pays" }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        inputId="vendeurCode"
                                        options={COUNTRY_OPTIONS}
                                        placeholder="Sélectionnez..."
                                        styles={customSelectStyles} // Utilisation des styles personnalisés
                                        isSearchable
                                        value={COUNTRY_OPTIONS.find(option => option.value === field.value)}
                                        onChange={(selectedOption) => field.onChange(selectedOption ? selectedOption.value : '')}
                                    />
                                )}
                            />
                            {errors.vendeurCode && <p className="form-error">⚠ {errors.vendeurCode.message}</p>}
                        </div>
                        <div>
                            <label className="form-label" htmlFor="acheteurCode">Pays de l'acheteur</label>
                            <Controller
                                name="acheteurCode"
                                control={control}
                                rules={{ required: "Veuillez sélectionner un pays" }}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        inputId="acheteurCode"
                                        options={COUNTRY_OPTIONS}
                                        placeholder="Sélectionnez..."
                                        styles={customSelectStyles} // Utilisation des styles personnalisés
                                        isSearchable
                                        value={COUNTRY_OPTIONS.find(option => option.value === field.value)}
                                        onChange={(selectedOption) => field.onChange(selectedOption ? selectedOption.value : '')}
                                    />
                                )}
                            />
                            {errors.acheteurCode && <p className="form-error">⚠ {errors.acheteurCode.message}</p>}
                        </div>
                    </div>

                    <div className="mb-6">
                        <label className="form-label">Type d'acheteur</label>
                        <Controller
                            name="buyerType"
                            control={control}
                            render={({ field }) => (
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => field.onChange("particulier")}
                                        className={`form-radio-btn ${field.value === "particulier" ? 'selected' : ''}`}
                                    >
                                        <FaUser />
                                        <span>Particulier (B2C)</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => field.onChange("professionnel")}
                                        className={`form-radio-btn ${field.value === "professionnel" ? 'selected' : ''}`}
                                    >
                                        <FaBuilding />
                                        <span>Professionnel (B2B)</span>
                                    </button>
                                </div>
                            )}
                        />
                    </div>

                    <div className="mb-8">
                        <label className="form-label" htmlFor="montantHT">Montant hors taxes (HT)</label>
                        <div className="relative">
                            <Controller
                                name="montantHT"
                                control={control}
                                rules={{ required: "Veuillez entrer un montant", min: { value: 0, message: "Le montant doit être positif" } }}
                                render={({ field }) => (
                                    <input
                                        {...field}
                                        id="montantHT"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        placeholder="0.00"
                                        className="form-input text-right pr-10" // Augmenter le padding-right
                                    />
                                )}
                            />
                            <span className="absolute right-2 top-[calc(50%)] -translate-y-1/2 text-text-light">€</span>
                        </div>
                        {errors.montantHT && <p className="form-error">⚠ {errors.montantHT.message}</p>}
                    </div>

                    <div className="flex flex-col items-center">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="btn btn-primary w-full max-w-xs"
                        >
                            {isLoading ? 'Calcul en cours...' : 'Calculer la TVA'}
                        </button>
                        <button
                            type="button"
                            onClick={handleReset}
                            className="mt-3 text-sm font-medium text-text-light hover:text-text"
                        >
                            Réinitialiser
                        </button>
                    </div>
                </div>
            </form>

            {result && <ResultCard result={result} />}
        </div>
    );
}