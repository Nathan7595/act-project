(function () {
  const RATE_CACHE_KEY = "freelance_fx_cache_v1";
  const FALLBACK_RATES = { KZT: 498.5, EUR: 0.92, source: "Офлайн резерв" };

  const SEGMENTS = {
    web: {
      name: "Веб-әзірлеу (Frontend / Landing)",
      baseHourlyUsd: { junior: 12, middle: 26, senior: 44 },
      projectHours: { junior: 20, middle: 32, senior: 45 },
      trends: [
        "Шағын бизнес үшін жылдам бейімделгіш лендинг пен Telegram Web App сұранысы өсіп тұр.",
        "Клиенттер қарапайым беттеуден бөлек, базалық SEO және жүктелу жылдамдығын талап етеді.",
        "Upwork-та бастаушылар үшін 1–2 нақты кейсі бар портфолио бағадан гөрі маңыздырақ.",
        "AI көмекшілер рутиналық кодты жеделдеткендіктен, жобалау логикасына мән артады.",
      ],
    },
    design: {
      name: "UX/UI және графикалық дизайн",
      baseHourlyUsd: { junior: 11, middle: 24, senior: 40 },
      projectHours: { junior: 18, middle: 28, senior: 40 },
      trends: [
        "Figma Auto Layout және дизайн-жүйе жинау біліктілігі тапсырыстарды тұрақтандырады.",
        "Kaspi, банк және білім беру интерфейстерін қайта жобалау нарығында бәсеке жоғары.",
        "Behance-тағы 3–4 толық кейс шетелдік клиенттердің сенімін арттырады.",
        "Жылдам визуалды прототип ұсына алатын дизайнерлер келісімді тезірек жабады.",
      ],
    },
    data: {
      name: "Деректер талдауы және SQL",
      baseHourlyUsd: { junior: 15, middle: 31, senior: 52 },
      projectHours: { junior: 16, middle: 28, senior: 42 },
      trends: [
        "Интернет-дүкендер мен дистрибуция компаниялары сатылым есебін автоматтандыруды іздейді.",
        "Excel + SQL + Power BI немесе Python байланысы орташа чекті 35%-ға дейін көтереді.",
        "Қаржылық талдау мен болжам жасай алатын мамандарға ұзақ мерзімді ретейнер жиі ұсынылады.",
        "Көп жобаларда нақты бизнес-метрикамен (маржа, қайтарым) сөйлеу артықшылық береді.",
      ],
    },
    ai: {
      name: "AI-автоматтандыру және чат-боттар",
      baseHourlyUsd: { junior: 16, middle: 34, senior: 58 },
      projectHours: { junior: 14, middle: 24, senior: 38 },
      trends: [
        "WhatsApp/Telegram боттарын CRM-мен байланыстыру — Қазақстандағы ең жылдам сегмент.",
        "Қайталанатын контент пен құжат өңдеуді API арқылы автоматтандыруға сұраныс жоғары.",
        "Бастаушыларға нақты бизнес-мәселені шешетін дайын демо-бот көрсету тиімді.",
        "Дерек қауіпсіздігі мен қателіктерге төзімділік (fallback) клиентке үлкен сенім береді.",
      ],
    },
    smm: {
      name: "SMM, копирайтинг және видеомонтаж",
      baseHourlyUsd: { junior: 8, middle: 16, senior: 28 },
      projectHours: { junior: 20, middle: 30, senior: 40 },
      trends: [
        "Алматы мен Астанадағы шағын бизнес айлық пакеттік жүргізу форматын жиі таңдайды.",
        "Қысқа Reels/Shorts бейнемонтажына бірге субтитр және қарапайым графика сұралады.",
        "Қазақ тілінде сауатты, тірі жарнама мәтінін жазатын мамандар тапшы.",
        "Нәтижені тек лайкпен емес, өтінім мен сатылым санымен өлшеу маңызды.",
      ],
    },
  };

  let fx = loadCachedRates() || Object.assign({ updatedAt: "резервтік дерек" }, FALLBACK_RATES);
  let onlineMode = false;

  function loadCachedRates() {
    try {
      const raw = localStorage.getItem(RATE_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Number.isFinite(parsed.KZT) && parsed.KZT > 100) return parsed;
    } catch (_) {}
    return null;
  }

  function saveCachedRates(data) {
    try {
      localStorage.setItem(RATE_CACHE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function formatKzt(v) {
    return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₸";
  }

  function renderCalculation() {
    const segKey = document.getElementById("agentSegment")?.value || "web";
    const level = document.getElementById("agentLevel")?.value || "junior";
    const hours = Math.max(10, Math.min(200, Number(document.getElementById("agentHours")?.value) || 60));

    const seg = SEGMENTS[segKey] || SEGMENTS.web;
    const hourlyUsd = seg.baseHourlyUsd[level] || 15;
    const hourlyKzt = hourlyUsd * fx.KZT;
    const projectUsd = hourlyUsd * seg.projectHours[level];
    const projectKzt = projectUsd * fx.KZT;
    const monthlyKzt = hourlyKzt * hours;
    const taxEstimate = monthlyKzt * 0.03; // Оңайлатылған ЖК / АСР ориентирі (3%)
    const eurPerUsd = fx.EUR || 0.92;
    const kztPerEur = fx.KZT / eurPerUsd;

    const statusBadge = document.getElementById("agentApiStatus");
    if (statusBadge) {
      statusBadge.textContent = onlineMode
        ? "Онлайн API • 1 USD = " + fx.KZT.toFixed(2) + " ₸"
        : "Офлайн резерв • 1 USD = " + fx.KZT.toFixed(2) + " ₸";
      statusBadge.classList.toggle("offline", !onlineMode);
    }

    const rateNote = document.getElementById("agentRateMeta");
    if (rateNote) {
      rateNote.textContent =
        "Бағам негізі: 1 USD = " + fx.KZT.toFixed(2) + " ₸ • 1 EUR ≈ " + kztPerEur.toFixed(2) +
        " ₸ (" + (fx.updatedAt || "жергілікті кэш") + ")";
    }

    const outHourly = document.getElementById("kpiHourly");
    const outProject = document.getElementById("kpiProject");
    const outMonthly = document.getElementById("kpiMonthly");
    const outTax = document.getElementById("kpiTax");
    if (outHourly) outHourly.textContent = "$" + hourlyUsd + " / " + formatKzt(hourlyKzt);
    if (outProject) outProject.textContent = formatKzt(projectKzt) + " ($" + projectUsd + ")";
    if (outMonthly) outMonthly.textContent = formatKzt(monthlyKzt);
    if (outTax) outTax.textContent = formatKzt(taxEstimate) + " (~3%)";

    const list = document.getElementById("agentTrends");
    if (list) {
      list.innerHTML = "";
      seg.trends.forEach(function (t) {
        const li = document.createElement("li");
        li.textContent = t;
        list.appendChild(li);
      });
    }

    const summary = document.getElementById("agentSummary");
    if (summary) {
      const levelNames = { junior: "Бастаушы (Junior)", middle: "Тәжірибелі (Middle)", senior: "Сарапшы (Senior)" };
      summary.textContent =
        "Сараптамалық қорытынды: «" + seg.name + "» бағытында " + levelNames[level] +
        " деңгейімен айына " + hours + " сағат жұмыс істегенде болжамды табыс " +
        formatKzt(monthlyKzt) + " шамасында қалыптасады. Базалық салық бағдары (~3%) шегерілген шартты қалдық: " +
        formatKzt(monthlyKzt - taxEstimate) + " (әлеуметтік төлемдерді ескермегенде).";
    }
  }

  async function fetchLiveRates() {
    const btn = document.getElementById("agentRefreshBtn");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Жаңартылуда...";
    }

    const controller = new AbortController();
    const timer = setTimeout(function () { controller.abort(); }, 3500);

    try {
      const res = await fetch("https://open.er-api.com/v6/latest/USD", {
        signal: controller.signal,
        cache: "no-store",
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (data && data.rates && Number.isFinite(data.rates.KZT)) {
        fx = {
          KZT: Number(data.rates.KZT),
          EUR: Number(data.rates.EUR) || 0.92,
          source: "open.er-api.com",
          updatedAt: new Date().toLocaleTimeString("kk-KZ", { hour: "2-digit", minute: "2-digit" }) + " жаңартылды",
        };
        onlineMode = true;
        saveCachedRates(fx);
      }
    } catch (_) {
      // Seamless local fallback without noisy console errors during offline defense
      onlineMode = false;
      fx = loadCachedRates() || {
        KZT: FALLBACK_RATES.KZT,
        EUR: FALLBACK_RATES.EUR,
        source: "Офлайн резерв",
        updatedAt: "жергілікті дерек (байланыссыз режим)",
      };
    } finally {
      clearTimeout(timer);
      if (btn) {
        btn.disabled = false;
        btn.textContent = "Деректерді жаңарту";
      }
      renderCalculation();
    }
  }

  function init() {
    if (!document.getElementById("agentSegment")) return;
    ["agentSegment", "agentLevel"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("change", renderCalculation);
      }
    });
    const hoursEl = document.getElementById("agentHours");
    if (hoursEl) {
      function clampHoursInput() {
        const raw = Number(hoursEl.value);
        const clamped = Math.max(10, Math.min(200, Math.round(Number.isFinite(raw) && raw !== 0 ? raw : 60)));
        if (String(clamped) !== hoursEl.value) hoursEl.value = String(clamped);
        renderCalculation();
      }
      hoursEl.addEventListener("input", renderCalculation);
      hoursEl.addEventListener("change", clampHoursInput);
      hoursEl.addEventListener("blur", clampHoursInput);
    }
    const refreshBtn = document.getElementById("agentRefreshBtn");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", fetchLiveRates);
    }
    renderCalculation();
    fetchLiveRates();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
