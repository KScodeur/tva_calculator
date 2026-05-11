\# PROJET : Calculateur de TVA Intracommunautaire EU



\## STACK TECHNIQUE

\- React + Vite + TypeScript

\- Tailwind CSS v4 (avec @tailwindcss/vite)

\- react-hook-form (formulaires)

\- react-select (dropdowns)

\- react-icons (icônes)

\- jspdf (export PDF phase 2)

\- pnpm (gestionnaire de paquets)



\## STRUCTURE DU PROJET

tva-calculator/

├── src/

│   ├── components/

│   │   ├── Header.tsx

│   │   ├── Calculator.tsx

│   │   ├── ResultCard.tsx

│   │   └── Footer.tsx

│   ├── data/

│   │   └── countries.ts

│   ├── utils/

│   │   └── tvaCalculator.ts

│   ├── pages/

│   │   └── Home.tsx

│   ├── styles/

│   │   └── design-system.md   ← référence visuelle (commentaires uniquement)

│   ├── App.tsx

│   ├── main.tsx

│   └── index.css

├── vite.config.ts

└── package.json



\---



\## 🎨 DESIGN SYSTEM COMPLET



\### Couleurs

```ts

// Couleurs primaires

Navy:        #1a365d   → fond header, footer, bouton principal, titres

NavyHover:   #15304f   → état hover du bouton principal

NavyLight:   #2a4a7f   → variante claire pour cards



// Couleurs secondaires  

Green:       #38a169   → succès, badge TVA applicable, accents positifs

GreenHover:  #2f855a   → état hover éléments verts

GreenLight:  #f0fff4   → fond badge succès



// Neutres

White:       #ffffff   → fond principal, texte sur Navy

Gray50:      #f9fafb   → fond page / fond formulaire

Gray100:     #f3f4f6   → fond inputs, bordures légères

Gray200:     #e5e7eb   → séparateurs, bordures

Gray400:     #9ca3af   → placeholders, texte secondaire

Gray600:     #4b5563   → texte corps

Gray900:     #111827   → texte principal



// États

Error:       #e53e3e   → erreurs formulaire

ErrorLight:  #fff5f5   → fond message erreur

Warning:     #d69e2e   → avertissements (seuil OSS)

WarningLight:#fffff0   → fond avertissement

Info:        #3182ce   → informations neutres

InfoLight:   #ebf8ff   → fond info



// Badge TVA 0%

GrayBadge:   #718096   → texte badge TVA 0%

GrayBadgeBg: #edf2f7   → fond badge TVA 0%

```



\### Typographie

```ts

// Police principale

Font:        'Inter', system-ui, -apple-system, sans-serif

// À importer dans index.css via Google Fonts



// Échelle typographique

text-xs:     12px / line-height: 1.4  → disclaimer, labels secondaires

text-sm:     14px / line-height: 1.5  → labels formulaire, texte explicatif

text-base:   16px / line-height: 1.6  → texte corps, inputs

text-lg:     18px / line-height: 1.5  → sous-titres, résultats

text-xl:     20px / line-height: 1.4  → titres de section

text-2xl:    24px / line-height: 1.3  → titre header mobile

text-3xl:    30px / line-height: 1.2  → titre header desktop

text-4xl:    36px / line-height: 1.1  → montant TTC (résultat principal)



// Poids

font-normal:  400  → texte courant

font-medium:  500  → labels, sous-titres

font-semibold:600  → titres de section, valeurs importantes

font-bold:    700  → titre principal, montant TTC

```



\### Espacements (système cohérent 4px base)

```ts

// Espacements internes (padding)

p-2:   8px   → badges, petits éléments

p-3:   12px  → boutons secondaires

p-4:   16px  → cards mobiles, inputs

p-5:   20px  → cards desktop

p-6:   24px  → sections

p-8:   32px  → header, sections importantes

p-12:  48px  → padding page desktop



// Espacements externes (gap/margin)

gap-2:  8px  → entre icône et texte

gap-3: 12px  → entre éléments d'un groupe

gap-4: 16px  → entre champs formulaire

gap-6: 24px  → entre sections

gap-8: 32px  → entre blocs majeurs

```



\### Bordures \& Ombres

```ts

// Rayons

rounded-sm:  4px   → badges

rounded:     6px   → inputs, boutons

rounded-lg:  8px   → cards

rounded-xl:  12px  → card résultat

rounded-full:9999px → boutons radio custom



// Ombres

shadow-sm  → inputs au focus

shadow     → cards

shadow-md  → card résultat, dropdown

shadow-lg  → modal (phase 2)



// Bordures

border:           1px solid → inputs, cards

border-2:         2px solid → focus, sélection active

border-gray-200   → état normal

border-navy       → état focus (#1a365d)

border-green      → état succès (#38a169)

border-red-500    → état erreur

```



\### Transitions \& Animations

```ts

// Durées

duration-150  → hover buttons (rapide)

duration-200  → focus inputs

duration-300  → apparition résultat (fade-in)



// Effets

transition-all       → inputs, boutons

ease-in-out          → transitions générales



// Animation résultat (à définir dans index.css)

@keyframes fadeInUp {

&#x20; from { opacity: 0; transform: translateY(12px); }

&#x20; to   { opacity: 1; transform: translateY(0); }

}

.animate-fadeInUp {

&#x20; animation: fadeInUp 0.3s ease-out forwards;

}

```



\---



\## 📐 LAYOUT \& RESPONSIVE



\### Breakpoints

```

mobile:  < 640px   → 1 colonne, padding réduit

tablet:  640-1024px → centré, max-width 600px

desktop: > 1024px  → centré, max-width 680px

```



\### Structure de la page

```

<body bg-gray-50>

&#x20; <Header />           → fond #1a365d, full width

&#x20; <main>

&#x20;   <div max-w-2xl mx-auto px-4 py-8>

&#x20;     <Calculator />   → card blanche, shadow, rounded-xl

&#x20;     <ResultCard />   → card blanche, shadow-md, rounded-xl, mt-6

&#x20;   </div>

&#x20; </main>

&#x20; <Footer />           → fond #1a365d, full width

</body>

```



\---



\## 🧩 COMPOSANTS — DESIGN DÉTAILLÉ



\### Header.tsx

```

Fond: #1a365d

Padding: py-6 px-4

Contenu centré: max-w-2xl mx-auto



Logo row: flex items-center gap-3

&#x20; - Icône: 🧮 (ou FaCalculator de react-icons) taille 28px couleur #38a169

&#x20; - Titre: "TVA Calculator EU"

&#x20;   → font-bold text-2xl md:text-3xl text-white



Sous-titre: "Calculez instantanément la TVA applicable entre pays européens"

&#x20; → text-sm md:text-base text-blue-200 mt-1

&#x20; → (couleur #90cdf4 ou blue-200 Tailwind)



Badge UE: petit badge arrondi

&#x20; → "🇪🇺 27 pays UE + Royaume-Uni"

&#x20; → bg-white/10 text-white text-xs px-3 py-1 rounded-full mt-3

```



\### Calculator.tsx

```

Card: bg-white rounded-xl shadow p-6 md:p-8



Titre section: "Paramètres de la transaction"

&#x20; → text-xl font-semibold text-gray-900 mb-6



Champ 1 - Pays vendeur:

&#x20; Label: "Pays du vendeur" → text-sm font-medium text-gray-700 mb-1

&#x20; react-select customisé :

&#x20;   → hauteur 44px, border-gray-200, rounded

&#x20;   → focus: border-navy, shadow-sm

&#x20;   → option: drapeau emoji + nom pays

&#x20;   → placeholder: "Sélectionnez un pays..."



Champ 2 - Pays acheteur:

&#x20; (identique au champ 1)

&#x20; Label: "Pays de l'acheteur"



Séparateur visuel entre les 2 pays:

&#x20; → icône ↔ (FaArrowsAltH) centrée entre les 2 selects

&#x20; → couleur gray-400, taille 16px

&#x20; → visible uniquement desktop (hidden md:flex)



Champ 3 - Type acheteur:

&#x20; Label: "Type d'acheteur" → text-sm font-medium text-gray-700 mb-2

&#x20; 2 boutons radio custom (pas les boutons HTML natifs) :

&#x20; 

&#x20; Option A - Particulier:

&#x20;   → Icône: FaUser (react-icons)

&#x20;   → Titre: "Particulier"

&#x20;   → Sous-titre: "B2C — Sans numéro TVA"

&#x20;   → Style non-sélectionné: border-gray-200 bg-white text-gray-700

&#x20;   → Style sélectionné: border-navy bg-blue-50 text-navy font-medium

&#x20;   → Taille: flex-1, p-3, rounded, border-2, cursor-pointer



&#x20; Option B - Professionnel:

&#x20;   → Icône: FaBuilding (react-icons)

&#x20;   → Titre: "Professionnel"

&#x20;   → Sous-titre: "B2B — Avec numéro TVA valide"

&#x20;   → Mêmes styles que Option A



Champ 4 - Montant HT:

&#x20; Label: "Montant hors taxes (HT)" → text-sm font-medium text-gray-700 mb-1

&#x20; Input:

&#x20;   → type="number" min="0" step="0.01"

&#x20;   → placeholder="0.00"

&#x20;   → Suffixe "€" à droite dans l'input (position relative)

&#x20;   → h-11, px-4, border border-gray-200, rounded

&#x20;   → focus: outline-none border-navy ring-1 ring-navy

&#x20;   → text-right (aligner les chiffres à droite)



Note informative sous le montant:

&#x20; → Icône ℹ️ + texte: "Le seuil OSS EU est de 10 000€/an (cumul toutes ventes B2C UE)"

&#x20; → text-xs text-gray-400 mt-1



Messages d'erreur (react-hook-form):

&#x20; → text-xs text-red-500 mt-1

&#x20; → Icône ⚠ devant le message



Bouton principal "Calculer la TVA":

&#x20; → w-full h-12 mt-6

&#x20; → bg-\[#1a365d] hover:bg-\[#15304f] text-white

&#x20; → font-semibold text-base rounded

&#x20; → transition-all duration-150

&#x20; → Icône FaCalculator à gauche

&#x20; → Loading state: spinner SVG animé si calcul en cours



Bouton secondaire "Réinitialiser":

&#x20; → w-full h-10 mt-2

&#x20; → bg-transparent border border-gray-200

&#x20; → text-gray-500 hover:text-gray-700 hover:border-gray-400

&#x20; → text-sm rounded transition-all duration-150

&#x20; → Icône FaRedo à gauche

```



\### ResultCard.tsx

```

Apparition: animation fadeInUp (définie dans index.css)

Card: bg-white rounded-xl shadow-md p-6 md:p-8 border-l-4



Couleur bordure gauche:

&#x20; → TVA applicable (> 0%): border-\[#38a169]

&#x20; → TVA 0%: border-gray-300



En-tête résultat: flex justify-between items-start mb-4

&#x20; Titre: "Résultat du calcul"

&#x20;   → text-lg font-semibold text-gray-900

&#x20; Badge règle appliquée:

&#x20;   → TVA applicable: bg-\[#f0fff4] text-\[#38a169] border border-\[#38a169]

&#x20;   → TVA 0%: bg-\[#edf2f7] text-\[#718096] border border-gray-300

&#x20;   → text-xs font-medium px-2 py-1 rounded-sm



Grille résultats (3 lignes):

&#x20; Ligne 1 - Taux TVA:

&#x20;   → Label: "Taux de TVA applicable" text-sm text-gray-500

&#x20;   → Valeur: "20%" text-2xl font-bold text-gray-900



&#x20; Ligne 2 - Montant TVA:

&#x20;   → Label: "Montant TVA" text-sm text-gray-500

&#x20;   → Valeur: "200,00 €" text-xl font-semibold text-gray-700



&#x20; Ligne 3 - Montant TTC (highlight):

&#x20;   → Fond: bg-gray-50 rounded-lg p-4 mt-2

&#x20;   → Label: "Montant TTC" text-sm font-medium text-gray-600

&#x20;   → Valeur: "1 200,00 €" text-4xl font-bold text-\[#1a365d]



Séparateur: border-t border-gray-100 my-4



Texte explicatif:

&#x20; → Icône ℹ️ FaInfoCircle text-\[#3182ce]

&#x20; → Texte: message selon règle appliquée

&#x20; → text-sm text-gray-600 leading-relaxed



Avertissement OSS (si règle 4):

&#x20; → Fond: bg-\[#fffff0] border border-\[#d69e2e] rounded p-3 mt-3

&#x20; → Icône ⚠ text-\[#d69e2e]

&#x20; → Texte: "Pensez au régime OSS pour simplifier vos déclarations TVA en UE"

&#x20; → text-sm text-yellow-800



Disclaimer légal (toujours visible):

&#x20; → Séparateur border-t border-gray-100 mt-4 pt-4

&#x20; → Icône 🔒 FaLock text-gray-300 text-xs

&#x20; → Texte: "Résultat fourni à titre indicatif uniquement. 

&#x20;            Ne constitue pas un conseil fiscal ou comptable. 

&#x20;            Consultez un professionnel pour toute décision."

&#x20; → text-xs text-gray-400 leading-relaxed

```



\### Footer.tsx

```

Fond: #1a365d

Padding: py-8 px-4

Contenu: max-w-2xl mx-auto



Ligne 1: flex justify-between items-center flex-wrap gap-4

&#x20; Gauche: "🧮 TVA Calculator EU"

&#x20;   → text-white font-semibold text-sm

&#x20; Droite: liens

&#x20;   → "Mentions légales" | "À propos"

&#x20;   → text-blue-200 text-xs hover:text-white



Séparateur: border-t border-white/10 my-4



Ligne 2: text-center

&#x20; → "Outil indicatif — Non contractuel — Données mises à jour 2024"

&#x20; → text-blue-200 text-xs



Ligne 3: text-center mt-1

&#x20; → "© 2025 TVA Calculator EU — Développé avec ❤️"

&#x20; → text-blue-300 text-xs

```



\---



\## 📊 DONNÉES PAYS (src/data/countries.ts)



```ts

export interface Country {

&#x20; code: string;

&#x20; nom: string;

&#x20; emoji: string;        // drapeau emoji

&#x20; taux\_tva: number;     // taux standard en %

&#x20; seuil\_vente\_distance: number;  // seuil OSS en €

&#x20; isEU: boolean;        // membre UE ou non

}



export const COUNTRIES: Record<string, Country> = {

&#x20; "AT": { code:"AT", nom:"Autriche",    emoji:"🇦🇹", taux\_tva:20,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "BE": { code:"BE", nom:"Belgique",    emoji:"🇧🇪", taux\_tva:21,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "BG": { code:"BG", nom:"Bulgarie",    emoji:"🇧🇬", taux\_tva:20,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "CY": { code:"CY", nom:"Chypre",      emoji:"🇨🇾", taux\_tva:19,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "CZ": { code:"CZ", nom:"Tchéquie",    emoji:"🇨🇿", taux\_tva:21,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "DE": { code:"DE", nom:"Allemagne",   emoji:"🇩🇪", taux\_tva:19,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "DK": { code:"DK", nom:"Danemark",    emoji:"🇩🇰", taux\_tva:25,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "EE": { code:"EE", nom:"Estonie",     emoji:"🇪🇪", taux\_tva:22,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "ES": { code:"ES", nom:"Espagne",     emoji:"🇪🇸", taux\_tva:21,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "FI": { code:"FI", nom:"Finlande",    emoji:"🇫🇮", taux\_tva:25.5, seuil\_vente\_distance:10000, isEU:true  },

&#x20; "FR": { code:"FR", nom:"France",      emoji:"🇫🇷", taux\_tva:20,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "GR": { code:"GR", nom:"Grèce",       emoji:"🇬🇷", taux\_tva:24,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "HR": { code:"HR", nom:"Croatie",     emoji:"🇭🇷", taux\_tva:25,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "HU": { code:"HU", nom:"Hongrie",     emoji:"🇭🇺", taux\_tva:27,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "IE": { code:"IE", nom:"Irlande",     emoji:"🇮🇪", taux\_tva:23,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "IT": { code:"IT", nom:"Italie",      emoji:"🇮🇹", taux\_tva:22,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "LT": { code:"LT", nom:"Lituanie",    emoji:"🇱🇹", taux\_tva:21,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "LU": { code:"LU", nom:"Luxembourg",  emoji:"🇱🇺", taux\_tva:17,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "LV": { code:"LV", nom:"Lettonie",    emoji:"🇱🇻", taux\_tva:21,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "MT": { code:"MT", nom:"Malte",       emoji:"🇲🇹", taux\_tva:18,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "NL": { code:"NL", nom:"Pays-Bas",    emoji:"🇳🇱", taux\_tva:21,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "PL": { code:"PL", nom:"Pologne",     emoji:"🇵🇱", taux\_tva:23,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "PT": { code:"PT", nom:"Portugal",    emoji:"🇵🇹", taux\_tva:23,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "RO": { code:"RO", nom:"Roumanie",    emoji:"🇷🇴", taux\_tva:19,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "SE": { code:"SE", nom:"Suède",       emoji:"🇸🇪", taux\_tva:25,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "SI": { code:"SI", nom:"Slovénie",    emoji:"🇸🇮", taux\_tva:22,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "SK": { code:"SK", nom:"Slovaquie",   emoji:"🇸🇰", taux\_tva:23,   seuil\_vente\_distance:10000, isEU:true  },

&#x20; "GB": { code:"GB", nom:"Royaume-Uni", emoji:"🇬🇧", taux\_tva:0,    seuil\_vente\_distance:0,     isEU:false }

}



// Liste triée alphabétiquement pour les selects

export const COUNTRIES\_LIST = Object.values(COUNTRIES)

&#x20; .sort((a, b) => a.nom.localeCompare(b.nom));



// Options formatées pour react-select

export const COUNTRY\_OPTIONS = COUNTRIES\_LIST.map(c => ({

&#x20; value: c.code,

&#x20; label: `${c.emoji} ${c.nom}`,

&#x20; data: c

}));

```



\---



\## ⚙️ LOGIQUE DE CALCUL (src/utils/tvaCalculator.ts)



```ts

export type BuyerType = 'particulier' | 'professionnel';



export interface TvaInput {

&#x20; vendeurCode: string;

&#x20; acheteurCode: string;

&#x20; buyerType: BuyerType;

&#x20; montantHT: number;

}



export interface TvaResult {

&#x20; tauxTva: number;           // en %

&#x20; montantTva: number;        // en €

&#x20; montantTTC: number;        // en €

&#x20; regle: string;             // identifiant règle appliquée

&#x20; message: string;           // texte explicatif

&#x20; showOSSWarning: boolean;   // afficher avertissement OSS

&#x20; isZeroRate: boolean;       // TVA = 0%

}



// Implémenter les 5 règles décrites ci-dessus

// Formater les montants avec 2 décimales

// Retourner toujours un objet TvaResult complet

```



\---



\## 🗂️ index.css

```css

@import "tailwindcss";

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700\&display=swap');



\* {

&#x20; font-family: 'Inter', system-ui, -apple-system, sans-serif;

}



@keyframes fadeInUp {

&#x20; from {

&#x20;   opacity: 0;

&#x20;   transform: translateY(12px);

&#x20; }

&#x20; to {

&#x20;   opacity: 1;

&#x20;   transform: translateY(0);

&#x20; }

}



.animate-fadeInUp {

&#x20; animation: fadeInUp 0.3s ease-out forwards;

}



/\* Scrollbar discrète \*/

::-webkit-scrollbar { width: 6px; }

::-webkit-scrollbar-track { background: #f1f1f1; }

::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 3px; }

::-webkit-scrollbar-thumb:hover { background: #a1a1a1; }

```



\---



\## 🚫 CE QUI N'EST PAS DANS CE MVP

\- Système de compte utilisateur

\- Limitation 5 calculs/jour

\- Export PDF

\- Paiement Stripe/Lemon Squeezy

\- Version anglaise

\- Historique des calculs



\---



\## ✅ INSTRUCTIONS POUR L'IA

1\. Génère TOUS les fichiers dans l'ordre suivant :

&#x20;  index.css → countries.ts → tvaCalculator.ts → 

&#x20;  Header.tsx → Footer.tsx → ResultCard.tsx → 

&#x20;  Calculator.tsx → Home.tsx → App.tsx → main.tsx

2\. Respecte STRICTEMENT le design system (couleurs, typographie, espacements)

3\. Code TypeScript propre, interfaces typées, commentaires utiles

4\. Utilise Tailwind v4 uniquement (pas de tailwind.config.js)

5\. Pour les couleurs custom (#1a365d, #38a169, etc.) : utilise la syntaxe Tailwind v4 → bg-\[#1a365d]

6\. react-select doit être customisé via la prop "styles" pour matcher le design system

7\. Tous les montants formatés en français : "1 200,00 €" (espace milliers, virgule décimale)

8\. Le ResultCard n'apparaît QUE après le clic sur "Calculer"

9\. Le bouton "Réinitialiser" remet tout à zéro (formulaire + résultat)

10\. Teste mentalement chaque règle avant d'écrire le code

