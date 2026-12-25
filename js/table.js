(function () {
  const STORAGE_KEY = "freelance_table_data_v1";
  const KZT_PER_USD = 500;

  const DEFAULT_ROWS = [
    { id: 1, name: "Веб-әзірлеуші (Frontend)", category: "Әзірлеу", tools: "HTML, CSS, JavaScript", priceKzt: 185000, demand: "Жоғары" },
    { id: 2, name: "UX/UI дизайнер", category: "Дизайн", tools: "Figma, Auto Layout", priceKzt: 155000, demand: "Жоғары" },
    { id: 3, name: "Графикалық дизайнер", category: "Дизайн", tools: "Photoshop, Illustrator", priceKzt: 95000, demand: "Орташа" },
    { id: 4, name: "Деректер талдаушысы", category: "Деректер және AI", tools: "Excel, SQL, Python", priceKzt: 210000, demand: "Жоғары" },
    { id: 5, name: "AI-автоматтандыру маманы", category: "Деректер және AI", tools: "API, Python, Prompting", priceKzt: 230000, demand: "Жоғары" },
    { id: 6, name: "Telegram-бот әзірлеуші", category: "Әзірлеу", tools: "Python, Node.js, REST API", priceKzt: 145000, demand: "Жоғары" },
    { id: 7, name: "SMM-маман", category: "Маркетинг және мәтін", tools: "Instagram, Telegram, Ads", priceKzt: 110000, demand: "Орташа" },
    { id: 8, name: "Копирайтер / UX-жазушы", category: "Маркетинг және мәтін", tools: "Google Docs, Notion", priceKzt: 75000, demand: "Орташа" },
    { id: 9, name: "Видеомонтажшы", category: "Маркетинг және мәтін", tools: "Premiere Pro, DaVinci, CapCut", priceKzt: 115000, demand: "Орташа" },
    { id: 10, name: "QA-тестілеуші", category: "Әзірлеу", tools: "Postman, DevTools, Jira", priceKzt: 140000, demand: "Бастапқы" },
  ];

  const DEMAND_RANK = { "Жоғары": 3, "Орташа": 2, "Бастапқы": 1 };

  let rows = loadRows();
  let sortKey = "priceKzt";
  let sortDir = "desc";
  let editingId = null;

  function loadRows() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return DEFAULT_ROWS.map(function (r) { return Object.assign({}, r); });
  }

  function saveRows() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
    } catch (_) {}
  }

  function getUsd(kzt) {
    return Math.round(kzt / KZT_PER_USD);
  }

  function formatKzt(val) {
    return String(Math.round(val)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₸";
  }

  function demandClass(demand) {
    if (demand === "Жоғары") return "high";
    if (demand === "Орташа") return "mid";
    return "low";
  }

  function getFiltered() {
    const search = (document.getElementById("tableSearch")?.value || "").trim().toLowerCase();
    const cat = document.getElementById("categoryFilter")?.value || "all";
    const dem = document.getElementById("demandFilter")?.value || "all";

    const list = rows.filter(function (r) {
      if (cat !== "all" && r.category !== cat) return false;
      if (dem !== "all" && r.demand !== dem) return false;
      if (search) {
        const blob = (r.name + " " + r.category + " " + r.tools + " " + r.demand).toLowerCase();
        if (!blob.includes(search)) return false;
      }
      return true;
    });

    list.sort(function (a, b) {
      let va = a[sortKey];
      let vb = b[sortKey];
      if (sortKey === "demand") {
        va = DEMAND_RANK[va] || 0;
        vb = DEMAND_RANK[vb] || 0;
      } else if (sortKey === "priceUsd") {
        va = a.priceKzt;
        vb = b.priceKzt;
      }
      if (typeof va === "string") {
        const cmp = va.localeCompare(vb, "kk");
        return sortDir === "asc" ? cmp : -cmp;
      }
      return sortDir === "asc" ? va - vb : vb - va;
    });
    return list;
  }

  function updateStats(list) {
    const countEl = document.getElementById("statCount");
    const avgKztEl = document.getElementById("statAvgKzt");
    const maxEl = document.getElementById("statMax");
    const highEl = document.getElementById("statHighShare");

    if (!countEl) return;
    countEl.textContent = String(list.length);
    if (!list.length) {
      avgKztEl.textContent = "0 ₸";
      maxEl.textContent = "0 ₸";
      highEl.textContent = "0%";
      return;
    }
    let sum = 0;
    let maxVal = 0;
    let highCount = 0;
    list.forEach(function (r) {
      sum += Number(r.priceKzt) || 0;
      if (r.priceKzt > maxVal) maxVal = r.priceKzt;
      if (r.demand === "Жоғары") highCount++;
    });
    const avg = sum / list.length;
    avgKztEl.textContent = formatKzt(avg) + " ($" + getUsd(avg) + ")";
    maxEl.textContent = formatKzt(maxVal);
    highEl.textContent = Math.round((highCount / list.length) * 100) + "%";
  }

  function updateSortIndicators() {
    document.querySelectorAll("button.sort-btn").forEach(function (btn) {
      const key = btn.getAttribute("data-sort");
      const ind = btn.querySelector(".sort-ind");
      if (!ind) return;
      if (key === sortKey) {
        ind.textContent = sortDir === "asc" ? "↑" : "↓";
        btn.setAttribute("aria-label", btn.getAttribute("data-label") + " — сұрыпталған (" + sortDir + ")");
      } else {
        ind.textContent = "↕";
      }
    });
  }

  function render() {
    const tbody = document.getElementById("professionsBody");
    if (!tbody) return;
    const list = getFiltered();
    updateStats(list);
    updateSortIndicators();

    tbody.innerHTML = "";
    if (!list.length) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 7;
      td.className = "muted";
      td.style.textAlign = "center";
      td.style.padding = "22px";
      td.textContent = "Сүзгі бойынша мамандық табылмады. Іздеу сұрауын өзгертіп көріңіз.";
      tr.appendChild(td);
      tbody.appendChild(tr);
      return;
    }

    list.forEach(function (r) {
      const tr = document.createElement("tr");

      const tdName = document.createElement("td");
      const strong = document.createElement("strong");
      strong.textContent = r.name;
      tdName.appendChild(strong);

      const tdCat = document.createElement("td");
      tdCat.textContent = r.category;

      const tdTools = document.createElement("td");
      tdTools.className = "muted";
      tdTools.textContent = r.tools;

      const tdKzt = document.createElement("td");
      tdKzt.className = "cell-num";
      tdKzt.textContent = formatKzt(r.priceKzt);

      const tdUsd = document.createElement("td");
      tdUsd.className = "cell-num";
      tdUsd.textContent = "$" + getUsd(r.priceKzt);

      const tdDem = document.createElement("td");
      const tag = document.createElement("span");
      tag.className = "tag " + demandClass(r.demand);
      tag.textContent = r.demand;
      tdDem.appendChild(tag);

      const tdAct = document.createElement("td");
      const actWrap = document.createElement("div");
      actWrap.className = "row-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn subtle sm";
      editBtn.textContent = "Өзгерту";
      editBtn.addEventListener("click", function () { startEdit(r.id); });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn danger";
      delBtn.textContent = "Жою";
      delBtn.addEventListener("click", function () { deleteRow(r.id); });

      actWrap.appendChild(editBtn);
      actWrap.appendChild(delBtn);
      tdAct.appendChild(actWrap);

      tr.appendChild(tdName);
      tr.appendChild(tdCat);
      tr.appendChild(tdTools);
      tr.appendChild(tdKzt);
      tr.appendChild(tdUsd);
      tr.appendChild(tdDem);
      tr.appendChild(tdAct);
      tbody.appendChild(tr);
    });
  }

  function setStatus(text, type) {
    const el = document.getElementById("tableStatus");
    if (!el) return;
    el.textContent = text;
    el.className = "status-line " + (type || "info");
  }

  function startEdit(id) {
    const item = rows.find(function (r) { return r.id === id; });
    if (!item) return;
    editingId = id;
    document.getElementById("fName").value = item.name;
    document.getElementById("fCategory").value = item.category;
    document.getElementById("fTools").value = item.tools;
    document.getElementById("fPrice").value = String(item.priceKzt);
    document.getElementById("fDemand").value = item.demand;
    document.getElementById("formTitle").textContent = "Жазбаны өңдеу: " + item.name;
    document.getElementById("saveRowBtn").textContent = "Өзгерісті сақтау";
    document.getElementById("cancelEditBtn").style.display = "inline-flex";
    document.getElementById("professionForm").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function resetFormMode() {
    editingId = null;
    const form = document.getElementById("professionForm");
    if (form) form.reset();
    document.getElementById("formTitle").textContent = "Жаңа мамандық қосу";
    document.getElementById("saveRowBtn").textContent = "Кестеге қосу";
    document.getElementById("cancelEditBtn").style.display = "none";
  }

  function deleteRow(id) {
    const item = rows.find(function (r) { return r.id === id; });
    rows = rows.filter(function (r) { return r.id !== id; });
    if (editingId === id) resetFormMode();
    saveRows();
    render();
    if (item) setStatus("«" + item.name + "» жолы өшірілді және өзгеріс сақталды.", "info");
  }

  function init() {
    const tableBody = document.getElementById("professionsBody");
    if (!tableBody) return;

    ["tableSearch", "categoryFilter", "demandFilter"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", render);
        el.addEventListener("change", render);
      }
    });

    document.querySelectorAll("button.sort-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-sort");
        if (sortKey === key) {
          sortDir = sortDir === "asc" ? "desc" : "asc";
        } else {
          sortKey = key;
          sortDir = key === "priceKzt" || key === "priceUsd" || key === "demand" ? "desc" : "asc";
        }
        render();
      });
    });

    const resetFiltersBtn = document.getElementById("resetDataBtn");
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", function () {
        rows = DEFAULT_ROWS.map(function (r) { return Object.assign({}, r); });
        document.getElementById("tableSearch").value = "";
        document.getElementById("categoryFilter").value = "all";
        document.getElementById("demandFilter").value = "all";
        resetFormMode();
        saveRows();
        render();
        setStatus("Бастапқы 10 мамандық тізімі қалпына келтірілді.", "ok");
      });
    }

    const cancelBtn = document.getElementById("cancelEditBtn");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", function () {
        resetFormMode();
        setStatus("Өңдеу тоқтатылды.", "info");
      });
    }

    const form = document.getElementById("professionForm");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const name = document.getElementById("fName").value.trim();
        const category = document.getElementById("fCategory").value;
        const tools = document.getElementById("fTools").value.trim();
        const priceKzt = Number(document.getElementById("fPrice").value);
        const demand = document.getElementById("fDemand").value;

        if (name.length < 2 || tools.length < 2 || !Number.isFinite(priceKzt) || priceKzt < 10000) {
          setStatus("Барлық өрістерді дұрыс толтырыңыз (ең төменгі баға — 10 000 ₸).", "err");
          return;
        }

        if (editingId !== null) {
          rows = rows.map(function (r) {
            return r.id === editingId
              ? { id: r.id, name: name, category: category, tools: tools, priceKzt: Math.round(priceKzt), demand: demand }
              : r;
          });
          setStatus("«" + name + "» жазбасы жаңартылды.", "ok");
        } else {
          const nextId = rows.reduce(function (m, r) { return Math.max(m, r.id); }, 0) + 1;
          rows.unshift({ id: nextId, name: name, category: category, tools: tools, priceKzt: Math.round(priceKzt), demand: demand });
          setStatus("«" + name + "» кестеге сәтті қосылды және localStorage-та сақталды.", "ok");
        }

        saveRows();
        resetFormMode();
        render();
      });
    }

    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
