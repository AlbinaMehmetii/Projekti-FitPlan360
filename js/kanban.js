/* FitPlan360 – kanban.js (vetëm për planifikuesi.html) */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("kanban-root");
  if (!root) return;

  const STORAGE_KEY = "fitplan360_kanban_v1";
  const DAYS = ["E hënë", "E martë", "E mërkurë", "E enjte", "E premte", "E shtunë", "E diel"];
  const TYPE_LABELS = {
    forca: "Forcë",
    kardio: "Kardio",
    joga: "Joga",
    hiit: "HIIT",
    zakon: "Zakon"
  };
  const PILL_CLASSES = {
    forca: "c-forca",
    kardio: "c-kardio",
    joga: "c-joga",
    hiit: "c-hiit"
  };

  const DEFAULT_ITEMS = [
    { id: 1, title: "Forcë, 45 min", day: "E hënë", type: "forca", status: "todo" },
    { id: 2, title: "Kardio, 30 min", day: "E martë", type: "kardio", status: "doing" },
    { id: 3, title: "Joga, 30 min", day: "E mërkurë", type: "joga", status: "done" },
    { id: 4, title: "8 gota ujë", day: "E enjte", type: "zakon", status: "todo" }
  ];

  let items = loadItems();
  let activeFilter = "all";

  function loadItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [...DEFAULT_ITEMS];
    } catch {
      return [...DEFAULT_ITEMS];
    }
  }

  function saveItems() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function syncWeeklyTable() {
    const table = document.querySelector(".data-table");
    if (!table) return;

    DAYS.forEach((day) => {
      const row = table.querySelector(`tbody tr[data-day="${day}"]`);
      if (!row) return;

      const sessionCell = row.querySelector('[data-col="session"]');
      const habitCell = row.querySelector('[data-col="habit"]');

      const dayItems = items.filter((i) => i.day === day);
      const sessions = dayItems.filter((i) => i.type !== "zakon");
      const habits = dayItems.filter((i) => i.type === "zakon");

      if (sessionCell) {
        if (sessions.length === 0) {
          sessionCell.textContent = day === "E diel" ? "Pushim" : "—";
        } else {
          sessionCell.innerHTML = sessions
            .map((s) => {
              const typeLabel = TYPE_LABELS[s.type] || s.type;
const text = s.title.startsWith(typeLabel) ? s.title : `${typeLabel} · ${s.title}`;              const cls = PILL_CLASSES[s.type];
              return cls
                ? `<span class="class-pill ${cls}">${escapeHtml(text)}</span>`
                : escapeHtml(text);
            })
            .join(" ");
        }
      }

      if (habitCell) {
        habitCell.textContent = habits.length
          ? habits.map((h) => h.title).join("; ")
          : "—";
      }
    });
  }

  function render() {
    const todoAll = items.filter((i) => i.status === "todo");
    const doingAll = items.filter((i) => i.status === "doing");
    const doneAll = items.filter((i) => i.status === "done");

    const visible = activeFilter === "all"
      ? items
      : items.filter((i) => i.status === activeFilter);

    const todo = visible.filter((i) => i.status === "todo");
    const doing = visible.filter((i) => i.status === "doing");
    const done = visible.filter((i) => i.status === "done");

    root.innerHTML = `
      <div class="kanban-toolbar">
        <div class="kanban-stats" role="group" aria-label="Filtro sipas statusit">
          <button type="button" class="kanban-stat-btn ${activeFilter === "all" ? "is-active" : ""}" data-kb-filter="all">
            Të gjitha <strong>${items.length}</strong>
          </button>
          <button type="button" class="kanban-stat-btn ${activeFilter === "todo" ? "is-active" : ""}" data-kb-filter="todo">
            To Do <strong>${todoAll.length}</strong>
          </button>
          <button type="button" class="kanban-stat-btn ${activeFilter === "doing" ? "is-active" : ""}" data-kb-filter="doing">
            Progress <strong>${doingAll.length}</strong>
          </button>
          <button type="button" class="kanban-stat-btn ${activeFilter === "done" ? "is-active" : ""}" data-kb-filter="done">
            Done <strong>${doneAll.length}</strong>
          </button>
        </div>
        <button type="button" class="btn btn-ghost btn-sm kanban-reset" data-kb-reset>Rikthe shembujt</button>
      </div>

      <form class="kanban-form" data-kb-form>
        <input type="text" name="title" placeholder="p.sh. Vrap 5 km ose 8 gota ujë" required>
        <select name="day" aria-label="Dita">
          ${DAYS.map((d) => `<option>${d}</option>`).join("")}
        </select>
        <select name="type" aria-label="Kategoria">
          <option value="forca">Forcë</option>
          <option value="kardio">Kardio</option>
          <option value="joga">Joga</option>
          <option value="hiit">HIIT</option>
          <option value="zakon">Zakon</option>
        </select>
        <button type="submit" class="btn btn-accent btn-sm">Shto në bord</button>
      </form>

      <div class="kanban-board">
        ${renderCol("todo", "To Do", todo)}
        ${renderCol("doing", "Progress", doing)}
        ${renderCol("done", "Done", done)}
      </div>
    `;

    root.querySelectorAll("[data-kb-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.kbFilter;
        render();
      });
    });

    root.querySelector("[data-kb-form]").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const title = String(fd.get("title") || "").trim();
      if (!title) return;
      items.unshift({
        id: Date.now(),
        title,
        day: fd.get("day"),
        type: fd.get("type"),
        status: "todo"
      });
      activeFilter = "all";
      saveItems();
      render();
      e.target.reset();
    });

    root.querySelector("[data-kb-reset]").addEventListener("click", () => {
      items = [...DEFAULT_ITEMS];
      activeFilter = "all";
      saveItems();
      render();
    });

    root.querySelectorAll("[data-kb-move]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        const target = btn.dataset.kbMove;
        const item = items.find((i) => i.id === id);
        if (item) {
          item.status = target;
          saveItems();
          render();
        }
      });
    });

    root.querySelectorAll("[data-kb-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        items = items.filter((i) => i.id !== id);
        saveItems();
        render();
      });
    });

    syncWeeklyTable();
  }

  function renderCol(status, label, list) {
    const prev = status === "doing" ? "todo" : status === "done" ? "doing" : null;
    const next = status === "todo" ? "doing" : status === "doing" ? "done" : null;

    return `
      <section class="kanban-col kanban-col--${status}" aria-label="${label}">
        <header class="kanban-col-head">
          <h3>${label}</h3>
          <span class="chip kanban-count">${list.length}</span>
        </header>
        <div class="kanban-list">
          ${list.length === 0
            ? `<p class="kanban-empty">Asnjë detyrë këtu.</p>`
            : list.map((item) => `
              <article class="kanban-card">
                <div class="kanban-card-top">
                  <div class="kanban-tags">
                    <span class="chip kanban-tag">${escapeHtml(item.day)}</span>
                    <span class="kanban-type">${TYPE_LABELS[item.type] || escapeHtml(item.type)}</span>
                  </div>
                  <button type="button" class="kanban-del" data-kb-del data-id="${item.id}" aria-label="Fshi">×</button>
                </div>
                <p class="kanban-title">${escapeHtml(item.title)}</p>
                <div class="kanban-actions">
                  ${prev ? `<button type="button" class="kanban-move" data-kb-move="${prev}" data-id="${item.id}">←</button>` : ""}
                  ${next ? `<button type="button" class="kanban-move" data-kb-move="${next}" data-id="${item.id}">→</button>` : ""}
                </div>
              </article>
            `).join("")}
        </div>
      </section>
    `;
  }

  render();
});