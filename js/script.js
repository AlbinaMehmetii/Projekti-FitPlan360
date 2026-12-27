/* FitPlan360 – script.js (Vanilla JS + jQuery) */

document.addEventListener("DOMContentLoaded", () => {
 initHeaderAndNav();
 initDateAndCountdown();
 initNewsletterForm();
 initProgramsPage();
 initCalculatorsPage();
 initNutritionPage();
 initContactForm();
});

/* 1. HEADER & NAVIGIMI */
function initHeaderAndNav() {
 const header = document.querySelector("[data-header]");
 const toggle = document.querySelector(".nav-toggle");
 const nav = document.getElementById("site-nav");
 const yearEl = document.querySelector("[data-year]");

 if (yearEl) yearEl.textContent = new Date().getFullYear();

 window.addEventListener("scroll", () => {
 header?.classList.toggle("is-scrolled", window.scrollY > 20);
 });

 if (toggle && nav) {
 toggle.addEventListener("click", () => {
 const expanded = toggle.getAttribute("aria-expanded") === "true";
 toggle.setAttribute("aria-expanded", String(!expanded));
 nav.classList.toggle("is-open", !expanded);
 });
 }
}

/* 2. MANIPULIMI I DATAVE & COUNTDOWN */
function initDateAndCountdown() {
 const todayEl = document.querySelector("[data-today]");
 const tipEl = document.querySelector("[data-tip]");
 const weekEl = document.querySelector("[data-week]");
 const cdContainer = document.querySelector("[data-countdown]");

 const now = new Date();
 const daysSq = ["e diel", "e hënë", "e martë", "e mërkurë", "e enjte", "e premte", "e shtunë"];
 const shortDays = ["Die", "Hën", "Mar", "Mër", "Enj", "Pre", "Sht"];
 const monthsSq = ["janar", "shkurt", "mars", "prill", "maj", "qershor", "korrik", "gusht", "shtator", "tetor", "nëntor", "dhjetor"];

 if (todayEl) {
 todayEl.textContent = `${daysSq[now.getDay()]}, ${now.getDate()} ${monthsSq[now.getMonth()]}`;
 }

 const tips = [
 "Pi një gotë ujë sapo zgjohesh, para kafesë.",
 "Bëj 10 minuta shtrirje pas çdo seance force.",
 "Fli 7–9 orë për rikuperim më të mirë muskulor.",
 "Planifiko vaktet e javës që të shmangësh zgjedhjet impulsive."
 ];
 if (tipEl) tipEl.textContent = tips[now.getDay() % tips.length];

 if (weekEl) {
 const startOfWeek = new Date(now);
 const diff = (now.getDay() + 6) % 7; // E hëna si dita e parë
 startOfWeek.setDate(now.getDate() - diff);

 weekEl.innerHTML = Array.from({ length: 7 }, (_, i) => {
 const d = new Date(startOfWeek);
 d.setDate(startOfWeek.getDate() + i);
 const isToday = d.toDateString() === now.toDateString();
 const isPast = d < now && !isToday;
 return `<li class="${isToday ? "is-today" : isPast ? "is-past" : ""}">
 <span>${shortDays[d.getDay()]}</span>
 <strong>${d.getDate()}</strong>
 </li>`;
 }).join("");
 }

 if (cdContainer) {
 const nextYear = now.getMonth() === 0 && now.getDate() === 1 ? now.getFullYear() : now.getFullYear() + 1;
 const target = new Date(nextYear, 0, 1, 0, 0, 0);

 const updateTimer = () => {
 const totalSec = Math.max(0, Math.floor((target - new Date()) / 1000));
 const d = Math.floor(totalSec / 86400);
 const h = Math.floor((totalSec % 86400) / 3600);
 const m = Math.floor((totalSec % 3600) / 60);
 const s = totalSec % 60;

 cdContainer.querySelector('[data-cd="d"]').textContent = String(d).padStart(2, "0");
 cdContainer.querySelector('[data-cd="h"]').textContent = String(h).padStart(2, "0");
 cdContainer.querySelector('[data-cd="m"]').textContent = String(m).padStart(2, "0");
 cdContainer.querySelector('[data-cd="s"]').textContent = String(s).padStart(2, "0");
 };
 updateTimer();
 setInterval(updateTimer, 1000);
 }
}

/* 3. VALIDIMI I NEWSLETTER */
function initNewsletterForm() {
 document.querySelectorAll("[data-newsletter]").forEach((form) => {
 form.addEventListener("submit", (e) => {
 e.preventDefault();
 const input = form.querySelector('input[type="email"]');
 const msg = form.querySelector(".newsletter-msg");
 const email = input.value.trim();

 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
 msg.textContent = "Ju lutem shkruani një email të vlefshëm.";
 msg.style.color = "var(--apricot-500)";
 return;
 }

 msg.textContent = "Faleminderit! U abonuat me sukses.";
 msg.style.color = "var(--mint-400)";
 form.reset();
 setTimeout(() => { msg.textContent = ""; }, 4000);
 });
 });
}

/* 4. PROGRAMET (filter, map, search, sort) */
const PROGRAMS = [
  { id: 1, title: "Forca Bazë 3×", category: "forca", level: "Fillestar", weeks: 8, home: false, img: "../assets/img/strength.jpeg", desc: "Tre seanca në javë me ushtrimet që ndërtojnë themelet." },
  { id: 2, title: "Nga 0 në 5 km", category: "kardio", level: "Fillestar", weeks: 6, home: true, img: "../assets/img/cardio.jpeg", desc: "Ec, vrap, përsërit. Deri në 5 km pa ndalur." },
  { id: 3, title: "HIIT 25", category: "hiit", level: "Mesatar", weeks: 4, home: true, img: "../assets/img/hiit.jpeg", desc: "Seanca 25-minutëshe për ditët me pak kohë." },
  { id: 4, title: "Mobilitet & Joga", category: "joga", level: "Fillestar", weeks: 12, home: true, img: "../assets/img/yoga.jpeg", desc: "Shpinë më e lirë dhe gjumë më i thellë." },
  { id: 5, title: "Forca Pro 5×", category: "forca", level: "I avancuar", weeks: 10, home: false, img: "../assets/img/strength.jpeg", desc: "Program intensiv për ndërtim maksimal të forcës." }
 { id: 1, title: "Forca Bazë 3×", category: "forca", level: "Fillestar", weeks: 8, home: false, img:"../assets/img/strength.jpeg", desc: "Tre seanca në javë me ushtrimet që ndërtojnë themelet." },
 { id: 2, title: "Nga 0 në 5 km", category: "kardio", level: "Fillestar", weeks: 6, home: true, img: "../assets/img/run.jpeg", desc: "Ec, vrap, përsërit. Deri në 5 km pa ndalur." },
 { id: 3, title: "HIIT 25", category: "hiit", level: "Mesatar", weeks: 4, home: true, img: "../assets/img/heoe.jpeg", desc: "Seanca 25-minutëshe për ditët me pak kohë." },
 { id: 4, title: "Mobilitet & Joga", category: "joga", level: "Fillestar", weeks: 12, home: true, img: "../assets/img/yogaa.jpeg", desc: "Shpinë më e lirë dhe gjumë më i thellë." }
];



function initProgramsPage() {
 const grid = document.querySelector("[data-programs]");
 if (!grid) return;

 const countLabel = document.querySelector("[data-count-label]");
 const emptyState = document.querySelector("[data-empty]");
 const searchInput = document.querySelector("[data-search]");
 const levelSelect = document.querySelector("[data-level]");
 const sortSelect = document.querySelector("[data-sort]");
 const homeCheck = document.querySelector("[data-home]");
 let activeCat = "all";

 const render = () => {
 const query = (searchInput?.value || "").trim().toLowerCase();
 const level = levelSelect?.value || "all";
 const onlyHome = homeCheck?.checked || false;

 let filtered = PROGRAMS.filter((p) => {
 const matchCat = activeCat === "all" || p.category === activeCat;
 const matchLevel = level === "all" || p.level === level;
 const matchHome = !onlyHome || p.home;
 const matchQuery = !query || p.title.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
 return matchCat && matchLevel && matchHome && matchQuery;
 });

 if (sortSelect?.value === "short") filtered.sort((a, b) => a.weeks - b.weeks);
 if (sortSelect?.value === "long") filtered.sort((a, b) => b.weeks - a.weeks);
 if (sortSelect?.value === "az") filtered.sort((a, b) => a.title.localeCompare(b.title));

 countLabel.textContent = `${filtered.length} programe`;
 emptyState.hidden = filtered.length > 0;

 grid.innerHTML = filtered.map((p) => `
 <li class="program-tile">
 <article class="program-card">
 <img src="${p.img}" alt="${p.title}" loading="lazy">
 <div class="tile-body">
 <span class="chip">${p.level} · ${p.weeks} javë</span>
 <h3>${p.title}</h3>
 <p>${p.desc}</p>
 </div>
 </article>
 </li>
 `).join("");
 };

 document.querySelectorAll(".filter-chip").forEach((btn) => {
 btn.addEventListener("click", () => {
 document.querySelectorAll(".filter-chip").forEach((b) => {
 b.classList.remove("is-active");
 b.setAttribute("aria-pressed", "false");
 });
 btn.classList.add("is-active");
 btn.setAttribute("aria-pressed", "true");
 activeCat = btn.dataset.filter;
 render();
 });
 });

 [searchInput, levelSelect, sortSelect, homeCheck].forEach((el) => el?.addEventListener("input", render));
 document.querySelector("[data-reset]")?.addEventListener("click", () => {
 activeCat = "all";
 if (searchInput) searchInput.value = "";
 if (levelSelect) levelSelect.value = "all";
 if (homeCheck) homeCheck.checked = false;
 render();
 });

 render();
}

/* 5. KALKULATORËT (BMI, TDEE, UJI, RITMI) */
function initCalculatorsPage() {
 // BMI
 const bmiForm = document.querySelector('[data-calc="bmi"]');
 bmiForm?.addEventListener("submit", (e) => {
 e.preventDefault();
 const h = parseFloat(bmiForm.height.value) / 100;
 const w = parseFloat(bmiForm.weight.value);
 if (!h || !w) return;
 const bmi = (w / (h * h)).toFixed(1);
 const label = bmi < 18.5 ? "Nën peshë" : bmi < 25 ? "Normale" : bmi < 30 ? "Mbi peshë" : "Obezitet";
 const res = document.querySelector('[data-result="bmi"]');
 res.hidden = false;
 res.querySelector("[data-bmi-value]").textContent = bmi;
 res.querySelector("[data-bmi-label]").textContent = `(${label})`;
 });

 // Ritmi i vrapit (manipulim stringjesh)
 const paceForm = document.querySelector('[data-calc="pace"]');
 paceForm?.addEventListener("submit", (e) => {
 e.preventDefault();
 const dist = parseFloat(paceForm.distance.value.replace(",", "."));
 const parts = paceForm.time.value.trim().split(":").map(Number);
 if (!dist || parts.some(isNaN)) return;
 const totalSec = parts.length === 3 ? parts[0] * 3600 + parts[1] * 60 + parts[2] : parts[0] * 60 + parts[1];
 const paceSec = Math.round(totalSec / dist);
 const min = Math.floor(paceSec / 60);
 const sec = String(paceSec % 60).padStart(2, "0");
 const res = document.querySelector('[data-result="pace"]');
 res.hidden = false;
 res.querySelector("[data-pace-value]").textContent = `${min}:${sec}`;
 });
}

/* 6. USHQYERJA (reduce për totalin ditor) */
function initNutritionPage() {
 const body = document.querySelector("[data-meal-body]");
 if (!body) return;

 const meals = [
 { name: "Mëngjesi", time: "08:00", dish: "Kos grek me tërshërë e mjedër", protein: 28, kcal: 420 },
 { name: "Dreka", time: "13:00", dish: "Pulë e pjekur me kuinoa & sallatë", protein: 46, kcal: 640 },
 { name: "Darka", time: "19:00", dish: "Salmon në furrë me patate të ëmbla", protein: 38, kcal: 580 }
 ];

 body.innerHTML = meals.map((m) => `
 <tr>
 <td>${m.name}</td>
 <td>${m.time}</td>
 <td>${m.dish}</td>
 <td class="num">${m.protein}</td>
 <td class="num">${m.kcal}</td>
 </tr>
 `).join("");

 const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
 const totalKcal = meals.reduce((sum, m) => sum + m.kcal, 0);
 document.querySelector("[data-total-protein]").textContent = totalProtein;
 document.querySelector("[data-total-kcal]").textContent = totalKcal;
}

/* 7. FORMULARI I KONTAKTIT */
function initContactForm() {
 const form = document.querySelector("[data-contact-form]");
 form?.addEventListener("submit", (e) => {
 e.preventDefault();
 const status = form.querySelector(".form-status");
 if (status) {
 status.textContent = "Mesazhi u dërgua me sukses! Ju kontaktojmë brenda 24 orësh.";
 status.style.color = "var(--emerald-600)";
 }
 form.reset();
 });
}

/* 8. JQUERY – Slider i dëshmive */
if (typeof jQuery !== "undefined") {
 jQuery(function ($) {
 const $slides = $("[data-testimonials] .testi");
 const $count = $("[data-testi-count]");
 let idx = 0;

 function showSlide(newIdx) {
 idx = (newIdx + $slides.length) % $slides.length;
 $slides.removeClass("is-active").hide();
 $slides.eq(idx).addClass("is-active").fadeIn(300);
 $count.text(`${idx + 1} / ${$slides.length}`);
 }

 $('[data-testi="next"]').on("click", () => showSlide(idx + 1));
 $('[data-testi="prev"]').on("click", () => showSlide(idx - 1));
 });
} 