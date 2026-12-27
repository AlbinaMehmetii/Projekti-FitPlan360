# FitPlan360

**FitPlan360** është një aplikacion ueb i krijuar për të ndihmuar përdoruesit në menaxhimin e rutinës së fitnesit dhe ushqyerjes. Përmes një ndërfaqeje të pastër dhe responsive, platforma ofron programe stërvitore të filtrueshme, receta të shëndetshme, planifikues javor (Kanban) dhe kalkulatorë interaktivë (BMI dhe Pace) të ndërtuar me React.

Realizuar për lëndën Programimi në Ueb nga Ana e Klientit — FIEK, Universiteti i Prishtinës.

## Funksionalitetet
- **Ballina:** data e sotme, këshilla e ditës, kalendari javor, numërimi mbrapsht për sfidën dhe slider me dëshmi (jQuery).
- **Programet:** kërkim, filtrim sipas kategorisë, nivelit dhe pajisjeve, si dhe renditje.
- **Ushqyerja:** përgatitja e vaktit dhe tabela ditore me totalin e proteinave dhe kalorive.
- **Kalkulatorët:** BMI dhe ritmi i vrapit.
- **Planifikuesi:** tabelë Kanban për të shtuar, lëvizur dhe fshirë detyra. Ruhen në `localStorage` dhe përditësojnë tabelën "Java jote".
- **Rreth nesh:** misioni, mënyra e punës, ekipi dhe pyetjet e shpeshta.
- **Kontakti:** formë me validim. Është demo dhe nuk dërgon mesazhe në server.

## Teknologjitë
* **HTML5:** Strukturë semantike (`header`, `nav`, `main`, `section`, `footer`), forma interaktive, SEO (`title`, `meta description`, `alt` për imazhe) dhe aksesueshmëri (`label`, `aria-*`, `skip-link`).
* **CSS3:** Dizajn i pastër dhe plotësisht responsiv (Desktop, Tablet, Mobile) duke përdorur Flexbox, CSS Grid, Box Model, pseudo-klasa (`:hover`, `:focus`) dhe tranzicione të lëmuara, të centralizuara në `assets/css/style.css`.
* **JavaScript & jQuery:** Logjika interaktive e faqes (`js/script.js`) — manipulim i DOM-it, filtrim dinamik i programeve stërvitore, menaxhim i planifikuesit javor (Kanban), validim i formave (kontakti dhe newsletter) me mesazhe gabimi/suksesi dhe efekte vizuale me jQuery.
* **React + Vite:** Ndërtimi modular i kalkulatorëve (`BmiCalculator.jsx` dhe `PaceCalculator.jsx`) me menaxhim të gjendjes (`state`) dhe ndërfaqe konsistente.
* **Git & GitHub:** Menaxhimi i versioneve, puna me branch-e të veçanta (`finalizimi_i_projektit`) dhe bashkimi i kodit përmes Pull Requests.

## Si përdoret
1. Klono projektin:
   ```bash
   git clone https://github.com/AlbinaMehmetii/Projekti-FitPlan360.git`
2. Hape folderin në VS Code.
3. Kliko me të djathtën mbi `pages/index.html` dhe zgjidh **Open with Live Server**.
4. Lëviz nëpër faqe përmes menusë.

### Versioni React (Kalkulatorët)
Kërkon Node.js 20.19+ ose 22.12+.

```
cd react
npm install
npm run dev
```

## Struktura
Projekti është i organizuar në dy pjesë kryesore:

* **Pjesa kryesore (HTML5, CSS3, JavaScript & jQuery):**
  * `pages/index.html` – Faqja kryesore (Ballina)
  * `pages/programet.html` – Programet e stërvitjes me kërkim dhe filtrim
  * `pages/ushqyerja.html` – Plani i ushqyerjes dhe recetat
  * `pages/kalkulatoret.html` – Kalkulatorët e integruar
  * `pages/planifikuesi.html` – Planifikuesi javor (Kanban)
  * `pages/rrethnesh.html` – Misioni, ekipi dhe pyetjet e shpeshta
  * `pages/kontakti.html` – Forma e kontaktit me validim
  * `assets/css/style.css` – Stilet e centralizuara të dizajnit
  * `assets/img/` – Imazhet e përdorura në projekt
  * `js/script.js` – Logjika interaktive dhe validimi i formave
* **`/react`** – Moduli i kalkulatorëve i ndërtuar me React dhe Vite:
  * `src/components/BmiCalculator.jsx` – Kalkulatori i BMI-së
  * `src/components/PaceCalculator.jsx` – Kalkulatori i ritmit të vrapimit (Pace)
  * `package.json` – Varësitë dhe skriptet e React
* `README.md` – Dokumentacioni i projektit

## Ekipi

* **Team Leader:** Albina Mehmeti (`@AlbinaMehmetii`)– Menaxhimi i repository-t, rishikimi (review), koordinimi i ekipit dhe aprovimi i Pull Requests.
* **Anëtare:** Merva Abazi (`@merva-abazi`)
* **Anëtare:** Ilajda Kotere (`@ilajdakotere`)
* **Anëtare:** Eliza Alimusaj (`@elizaalimusaj-max`)
 

**Mësimdhënëset:** Prof. Ass. Dr. Dhuratë Hyseni, Ass. MSc. Ariana Kadriu