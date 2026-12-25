(function () {
  const THEME_KEY = "freelance_theme";
  const FEEDBACK_KEY = "freelance_feedback_log_v1";

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateThemeButton(btn, theme) {
    if (!btn) return;
    const isDark = theme === "dark";
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("title", isDark ? "Ашық тақырыпқа ауысу" : "Қараңғы тақырыпқа ауысу");
    const label = btn.querySelector(".theme-label");
    if (label) label.textContent = isDark ? "Ашық" : "Түнгі";
    const sun = btn.querySelector(".icon-sun");
    const moon = btn.querySelector(".icon-moon");
    if (sun && moon) {
      sun.style.display = isDark ? "block" : "none";
      moon.style.display = isDark ? "none" : "block";
    }
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
    updateThemeButton(document.getElementById("themeToggle"), theme);
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
  }

  function initHeader() {
    const themeBtn = document.getElementById("themeToggle");
    const initial = document.documentElement.dataset.theme || getPreferredTheme();
    updateThemeButton(themeBtn, initial);

    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        const cur = document.documentElement.dataset.theme || getPreferredTheme();
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }

    const menuBtn = document.getElementById("menuToggle");
    const nav = document.getElementById("siteNav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        const open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    const topBtn = document.getElementById("backToTop");
    if (topBtn) {
      topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initBriefSwitcher() {
    const titleEl = document.getElementById("briefTitle");
    const clientEl = document.getElementById("briefClient");
    const termEl = document.getElementById("briefTerm");
    const toolsEl = document.getElementById("briefTools");
    const budgetEl = document.getElementById("briefBudget");
    const statusEl = document.getElementById("briefStatus");
    const tabs = document.querySelectorAll(".brief-tab");
    if (!titleEl || !tabs.length) return;

    const samples = {
      web: {
        title: "Тапсырыс: лендинг сайт жасау",
        client: "Алматыдағы шағын кофехана",
        term: "5 жұмыс күні",
        tools: "HTML, CSS, JavaScript",
        budget: "120 000 ₸ ($240)",
        status: "Қабылданды",
      },
      design: {
        title: "Тапсырыс: UX-прототип және дизайн-жүйе",
        client: "Онлайн оқу платформасы",
        term: "7 жұмыс күні",
        tools: "Figma, Auto Layout",
        budget: "150 000 ₸ ($300)",
        status: "Келісілуде",
      },
      data: {
        title: "Тапсырыс: сатылым дашборды",
        client: "Интернет-дүкен (Астана)",
        term: "6 жұмыс күні",
        tools: "Excel, SQL, Python",
        budget: "190 000 ₸ ($380)",
        status: "Аяқталуда",
      },
    };

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const key = tab.getAttribute("data-brief");
        const item = samples[key];
        if (!item) return;
        tabs.forEach(function (t) {
          t.classList.toggle("active", t === tab);
          t.setAttribute("aria-pressed", String(t === tab));
        });
        titleEl.textContent = item.title;
        clientEl.textContent = item.client;
        termEl.textContent = item.term;
        toolsEl.textContent = item.tools;
        budgetEl.textContent = item.budget;
        statusEl.textContent = item.status;
      });
    });
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  function initMiniAudio() {
    const audio = document.getElementById("bgAudio");
    const toggle = document.getElementById("bgAudioToggle");
    const vol = document.getElementById("bgAudioVol");
    const timeEl = document.getElementById("bgAudioTime");
    if (!audio || !toggle) return;

    audio.volume = vol ? Number(vol.value) : 0.45;

    function syncLabel() {
      toggle.textContent = audio.paused ? "Әуенді қосу" : "Тоқтату";
      toggle.setAttribute("aria-pressed", String(!audio.paused));
    }

    toggle.addEventListener("click", function () {
      if (audio.paused) {
        audio.play().then(syncLabel).catch(function () {
          syncLabel();
        });
      } else {
        audio.pause();
        syncLabel();
      }
    });

    if (vol) {
      vol.addEventListener("input", function () {
        audio.volume = Number(vol.value);
      });
    }

    audio.addEventListener("timeupdate", function () {
      if (timeEl) {
        timeEl.textContent = formatTime(audio.currentTime) + " / " + formatTime(audio.duration);
      }
    });
    audio.addEventListener("loadedmetadata", function () {
      if (timeEl) {
        timeEl.textContent = "0:00 / " + formatTime(audio.duration);
      }
    });
    audio.addEventListener("play", syncLabel);
    audio.addEventListener("pause", syncLabel);
    audio.addEventListener("ended", syncLabel);
  }

  function initMarketChart() {
    const canvas = document.getElementById("marketChart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const detailEl = document.getElementById("chartDetail");
    const tabs = document.querySelectorAll(".chart-tab");

    const data = [
      {
        label: "Веб-әзірлеу",
        shortLabel: "Веб-код",
        tinyLabel: "Веб",
        share: 30,
        hourly: 28,
        projectKzt: 185,
        tools: "HTML, CSS, JS, React",
        note: "Лендинг, корпоративті сайт және Telegram Web App тапсырыстары ең көп кездеседі.",
      },
      {
        label: "UX/UI дизайн",
        shortLabel: "UX/UI",
        tinyLabel: "UX/UI",
        share: 19,
        hourly: 24,
        projectKzt: 155,
        tools: "Figma, ProtoPie",
        note: "Мобильді қосымша интерфейстері мен стартап прототиптеріне сұраныс тұрақты.",
      },
      {
        label: "Деректер / SQL",
        shortLabel: "Деректер",
        tinyLabel: "Дерек",
        share: 14,
        hourly: 32,
        projectKzt: 210,
        tools: "Excel, SQL, Python",
        note: "Бизнес есептері мен дашбордтарды автоматтандыру — жоғары төленетін бағыт.",
      },
      {
        label: "AI-автоматтау",
        shortLabel: "AI / Bot",
        tinyLabel: "AI",
        share: 12,
        hourly: 35,
        projectKzt: 230,
        tools: "API, Python, Prompting",
        note: "Чат-бот, контент-пайплайн және CRM байланыстыру жобалары тез өсіп келеді.",
      },
      {
        label: "SMM және контент",
        shortLabel: "SMM",
        tinyLabel: "SMM",
        share: 15,
        hourly: 15,
        projectKzt: 110,
        tools: "Instagram, Telegram, Ads",
        note: "Алматы мен Астанадағы шағын бизнес үшін жүйелі айлық жүргізу форматы кең тараған.",
      },
      {
        label: "Видеомонтаж",
        shortLabel: "Видео",
        tinyLabel: "Видео",
        share: 10,
        hourly: 19,
        projectKzt: 115,
        tools: "Premiere, DaVinci, CapCut",
        note: "Қысқа Reels/Shorts форматтарына және оқыту курстарына монтаждау қажет.",
      },
    ];

    const metricMeta = {
      share: { key: "share", unit: "%", max: 36, title: "Сұраныс үлесі" },
      hourly: { key: "hourly", unit: " $/сағ", max: 40, title: "Орташа мөлшерлеме (жаһандық)" },
      projectKzt: { key: "projectKzt", unit: " мың ₸", max: 260, title: "Орташа жоба құны (ҚР)" },
    };

    let mode = "share";
    let selectedIndex = 0;
    let barBoxes = [];

    function cssVar(name, fallback) {
      const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return val || fallback;
    }

    function updateDetail() {
      if (!detailEl) return;
      const d = data[selectedIndex];
      const meta = metricMeta[mode];
      detailEl.innerHTML =
        "<div><strong>" + d.label + "</strong> (" + d.tools + ")<br>" +
        "<span class='muted'>" + d.note + "</span></div>" +
        "<div style='text-align:right'><strong>" + d[meta.key] + meta.unit + "</strong><br>" +
        "<span class='muted small'>" + meta.title + "</span></div>";
    }

    function draw() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width);
      const h = 310;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const bg = cssVar("--surface", "#FFFFFF");
      const ink = cssVar("--ink", "#101828");
      const muted = cssVar("--muted", "#475467");
      const line = cssVar("--line", "#D5DBE5");
      const accent = cssVar("--accent", "#2540D9");
      const soft = cssVar("--soft", "#E6EBFF");
      const mark = cssVar("--mark", "#FFD84D");

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const isNarrow = w < 420;
      const pad = { top: 34, right: isNarrow ? 10 : 18, bottom: 52, left: isNarrow ? 36 : 48 };
      const cw = w - pad.left - pad.right;
      const ch = h - pad.top - pad.bottom;
      const meta = metricMeta[mode];

      ctx.font = (isNarrow ? "10.5px " : "12px ") + '"PT Sans", system-ui, sans-serif';
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      const steps = 4;
      for (let i = 0; i <= steps; i++) {
        const val = Math.round((meta.max / steps) * i);
        const y = pad.top + ch - (ch * i) / steps;
        ctx.strokeStyle = line;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(w - pad.right, y);
        ctx.stroke();
        ctx.fillStyle = muted;
        ctx.fillText(String(val), pad.left - 8, y);
      }

      const slotW = cw / data.length;
      const barW = Math.min(62, Math.max(24, slotW * 0.62));
      barBoxes = [];

      data.forEach(function (d, i) {
        const v = d[meta.key];
        const bh = Math.max(6, (v / meta.max) * ch);
        const bx = pad.left + i * slotW + (slotW - barW) / 2;
        const by = pad.top + ch - bh;
        const active = i === selectedIndex;

        ctx.fillStyle = active ? accent : soft;
        ctx.fillRect(bx, by, barW, bh);
        ctx.strokeStyle = active ? ink : accent;
        ctx.lineWidth = active ? 2 : 1.2;
        ctx.strokeRect(bx, by, barW, bh);

        if (active) {
          ctx.fillStyle = mark;
          ctx.fillRect(bx, by - 6, barW, 6);
        }

        ctx.fillStyle = ink;
        ctx.font = '700 12px "PT Sans", system-ui, sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        const valLabel = mode === "share" ? v + "%" : mode === "hourly" ? "$" + v : v + "к";
        ctx.fillText(valLabel, bx + barW / 2, by - (active ? 9 : 5));

        ctx.fillStyle = active ? ink : muted;
        ctx.font = (active ? "700 " : "400 ") + (isNarrow ? "10.5px " : "12px ") + '"PT Sans", system-ui, sans-serif';
        ctx.textBaseline = "top";
        ctx.fillText(isNarrow ? (d.tinyLabel || d.shortLabel) : d.shortLabel, bx + barW / 2, pad.top + ch + 12);

        barBoxes.push({ x: bx - 6, y: pad.top, w: barW + 12, h: ch + 30, i: i });
      });

      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pad.left, pad.top + ch);
      ctx.lineTo(w - pad.right, pad.top + ch);
      ctx.stroke();

      updateDetail();
    }

    canvas.addEventListener("click", function (ev) {
      const r = canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const y = ev.clientY - r.top;
      for (let k = 0; k < barBoxes.length; k++) {
        const b = barBoxes[k];
        if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
          selectedIndex = b.i;
          draw();
          break;
        }
      }
    });

    canvas.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
        ev.preventDefault();
        selectedIndex = (selectedIndex + 1) % data.length;
        draw();
      } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
        ev.preventDefault();
        selectedIndex = (selectedIndex - 1 + data.length) % data.length;
        draw();
      }
    });

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const nextMode = tab.getAttribute("data-metric");
        if (!metricMeta[nextMode]) return;
        mode = nextMode;
        tabs.forEach(function (t) {
          t.classList.toggle("active", t === tab);
          t.setAttribute("aria-pressed", String(t === tab));
        });
        draw();
      });
    });

    window.addEventListener("themechange", draw);
    window.addEventListener("resize", draw);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(draw);
    }
    draw();
  }

  function initFeedbackForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("cName");
    const mailInput = document.getElementById("cMail");
    const topicInput = document.getElementById("cTopic");
    const msgInput = document.getElementById("cMsg");
    const status = document.getElementById("contactStatus");
    const historyBox = document.getElementById("feedbackHistory");

    function loadSaved() {
      try {
        const raw = localStorage.getItem(FEEDBACK_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (_) {
        return [];
      }
    }

    function renderHistory() {
      if (!historyBox) return;
      const list = loadSaved();
      if (!list.length) {
        historyBox.innerHTML = "<p class='muted small'>Әзірге жіберілген хабарламалар жоқ.</p>";
        return;
      }
      historyBox.innerHTML = "";
      list.slice(0, 3).forEach(function (item) {
        const div = document.createElement("div");
        div.style.padding = "10px 0";
        div.style.borderTop = "1px solid var(--line)";
        const head = document.createElement("strong");
        head.textContent = item.topic + " — " + item.name;
        const meta = document.createElement("div");
        meta.className = "small muted";
        meta.textContent = item.mail + " • " + item.date;
        const body = document.createElement("p");
        body.style.margin = "4px 0 0";
        body.textContent = item.msg;
        div.appendChild(head);
        div.appendChild(meta);
        div.appendChild(body);
        historyBox.appendChild(div);
      });
    }

    function setErr(id, text) {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      setErr("errName", "");
      setErr("errMail", "");
      setErr("errMsg", "");
      status.className = "status-line";
      status.textContent = "";

      const name = nameInput.value.trim();
      const mail = mailInput.value.trim();
      const topic = topicInput ? topicInput.value : "Жалпы сұрақ";
      const msg = msgInput.value.trim();
      let valid = true;

      if (name.length < 2) {
        setErr("errName", "Аты-жөніңізді кемінде 2 таңбадан тұратындай енгізіңіз.");
        valid = false;
      }
      const mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail);
      if (!mailOk) {
        setErr("errMail", "Электрондық пошта пішімін тексеріңіз (мысалы: name@example.kz).");
        valid = false;
      }
      if (msg.length < 10) {
        setErr("errMsg", "Хабарлама кемінде 10 таңбадан тұруы керек.");
        valid = false;
      }

      if (!valid) {
        status.className = "status-line err";
        status.textContent = "Формада қателер бар, белгіленген өрістерді түзетіңіз.";
        return;
      }

      const items = loadSaved();
      items.unshift({
        name: name,
        mail: mail,
        topic: topic,
        msg: msg,
        date: new Date().toLocaleString("kk-KZ"),
      });
      try {
        localStorage.setItem(FEEDBACK_KEY, JSON.stringify(items.slice(0, 10)));
      } catch (_) {}

      status.className = "status-line ok";
      status.textContent = "Рахмет, " + name + "! Хабарламаңыз тексеріліп, жергілікті журналға сақталды (оқу жобасы).";
      form.reset();
      renderHistory();
    });

    renderHistory();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initBriefSwitcher();
    initMiniAudio();
    initMarketChart();
    initFeedbackForm();
  });
})();
