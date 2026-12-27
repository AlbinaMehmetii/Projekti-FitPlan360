# FitPlan360 – React

Versioni React i faqes **Kalkulatorët** nga projekti FitPlan360, i ndërtuar me Material UI.

## Funksionalitetet
- **BMI:** llogarit indeksin e masës trupore nga gjatësia dhe pesha, dhe tregon kategorinë.
- **Ritmi i vrapit:** llogarit minutat për kilometër nga distanca dhe koha.
- Mesazhe gabimi për vlera të pavlefshme.
- Dizajn responsiv për kompjuter dhe telefon.

## Teknologjitë
React, Material UI, Vite, ESLint

## Si hapet
Kërkon Node.js 20.19+ ose 22.12+.

```
cd react
npm install
npm run dev
```

Pastaj hape linkun që del në terminal (zakonisht `http://localhost:5173`).

Në Windows PowerShell, nëse `npm` bllokohet, përdor `npm.cmd`.

## Komponentët
- `App.jsx`: tema dhe renditja e faqes
- `BmiCalculator.jsx`: kalkulatori BMI
- `PaceCalculator.jsx`: kalkulatori i ritmit

Komponentët përdorin `useState` për gjendjen dhe `props` për titullin.