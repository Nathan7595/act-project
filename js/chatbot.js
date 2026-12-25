(function () {
  const RULES = [
    { k: ["сәлем", "салем", "саламат", "hello", "қайырлы"], a: "Сәлем! Мен фриланс және цифрлық мамандықтар бойынша көмекшімін. Мамандықтар, баға қою, платформалар, салық немесе алаяқтардан қорғану туралы сұраңыз. Немесе 5 сұрақтық кәсіби бағыт тестін өтіңіз." },
    { k: ["фриланс деген", "дегеніміз", "фриланс не", "фрилансер"], a: "Фриланс — тұрақты кеңсеге байланбай, нақты тапсырыспен жұмыс істеу форматы. Клиентті өзің табасың, мерзім мен бағаны келісесің және сапа үшін өзің жауап бересің." },
    { k: ["мамандық", "қандай жұмыс", "қай бағыт", "цифрлық"], a: "Қазақстан мен жаһандық нарықта сұранысы жоғары бағыттар: веб-әзірлеу, UX/UI дизайн, графикалық дизайн, деректер талдауы, AI-автоматтандыру, SMM, копирайтинг және видеомонтаж. Өзіңе сай бағытты табу үшін «Тест» деп жазыңыз." },
    { k: ["веб", "сайт", "frontend", "html", "css", "javascript", "код"], a: "Веб-әзірлеуші HTML, CSS және JavaScript арқылы лендинг пен веб-қосымшалар жасайды. Бастау үшін 2–3 түрлі сайт үлгісін жасап, GitHub Pages-ке жариялаңыз. Алғашқы чек ҚР нарығында шамамен 80–150 мың ₸." },
    { k: ["тестілеу", "тестілеуші", "qa", "postman"], a: "QA-тестілеуші сайт пен мобильді қосымшалардағы қателерді тауып, сапасын тексереді. Бастау үшін браузердің DevTools құралын, Postman және чек-лист жасауды үйрену жеткілікті." },
    { k: ["ux", "ui", "figma", "интерфейс", "прототип"], a: "UX/UI дизайнер Figma-да мобильді және веб-интерфейстерді жобалайды. Тек әдемі экран емес, қолданушы жолы мен Auto Layout логикасын үйренген дұрыс. Жұмыстарды Behance-ке салыңыз." },
    { k: ["графика", "photoshop", "illustrator", "логотип", "баннер"], a: "Графикалық дизайнер логотип, фирмалық стиль, презентация және әлеуметтік желі визуалын жасайды. Алғашқы тапсырыстарды Kwork пен шағын бизнес чаттарынан табу оңай." },
    { k: ["дерек", "аналитик", "sql", "excel", "python", "power bi"], a: "Деректер талдаушысы Excel, SQL және Python арқылы бизнес есептері мен дашбордтар құрады. Бұл — бастапқы мөлшерлемесі жоғары әрі тұрақты сұранысы бар бағыт." },
    { k: ["ai", "жасанды", "интеллект", "бот", "автомат", "prompt", "промпт"], a: "AI-автоматтандыру маманы чат-боттар, API интеграциялар және контент процестерін құрады. Қазақстанда шағын бизнеске Telegram/WhatsApp бот жасауға сұраныс көп." },
    { k: ["smm", "смм", "instagram", "tiktok", "контент", "таргет"], a: "SMM-маман брендтің әлеуметтік желідегі парақшасын, контент-жоспарын және жарнамасын жүргізеді. Нәтижені қаралыммен ғана емес, келген өтінім санымен бағалаңыз." },
    { k: ["копирайт", "мәтін", "мақала", "ux-жазушы"], a: "Копирайтер сайттарға, жарнамаға және оқыту жобаларына сауатты мәтін жазады. Портфолио үшін 3–5 әртүрлі стильдегі қысқа үлгі дайындаңыз." },
    { k: ["видео", "монтаж", "premiere", "davinci", "capcut", "reels"], a: "Видеомонтажшы Reels/Shorts, сұхбат және YouTube роликтерін жинайды. Бастаушыларға CapCut немесе DaVinci Resolve тегін нұсқасы жеткілікті." },
    { k: ["платформа", "upwork", "fiverr", "kwork", "freelancer", "behance", "қайдан"], a: "Ұзақ мерзімді шетелдік жобаларға Upwork, дайын пакеттерге Fiverr, орыс тілді нарыққа Kwork ыңғайлы. Дизайнерлер үшін Behance міндетті портфолио алаңы. Тіркелмес бұрын комиссия мен төлем шығару ережесін тексеріңіз." },
    { k: ["қалай баста", "бастау", "жаңадан", "қадам", "не істеу"], a: "Бастау реті: 1) бір нақты бағыт таңдау, 2) 3–4 апта негізгі құралды меңгеру, 3) 2–3 оқу жобасынан портфолио жинау, 4) профиль ашып алғашқы пікір алу, 5) ТЗ мен төлемді жазбаша бекіту." },
    { k: ["портфолио", "кейс", "үлгі"], a: "Нақты клиент болмаса да, «ойдан шығарылған» 2–3 бизнес кейс жасауға болады (мысалы, кофехана сайты, онлайн-мектеп прототипі). Әр кейсте мәселе, шешім және құралдар тізімін көрсетіңіз." },
    { k: ["баға", "табыс", "ақша", "жалақы", "мөлшерлеме", "төлем"], a: "Баға қоюда уақытыңызды, тәжірибеңізді және клиенттің тапсырма ауқымын ескеріңіз. Нақты есепті осы беттегі AI-агент калькуляторында USD/KZT бағамымен көруге болады." },
    { k: ["салық", "ип", "жк", "заң", "e-salyq", "зейнетақы", "тіркеу"], a: "Қазақстанда тұрақты табыс басталғанда e-Salyq Business қосымшасы немесе жеңілдетілген режимдегі ЖК (ИП) арқылы заңды жұмыс істеу тиімді. Әлеуметтік аударымдар мен салық мөлшерлемесін Мемлекеттік кірістер комитетінің ресми сайтынан нақтылаңыз." },
    { k: ["алаяқ", "қауіп", "алдау", "депозит", "сақта", "фишинг"], a: "Қауіпсіздік ережелері: 1) «тапсырыс алу үшін алдын ала депозит/комиссия төле» дейтін ұсыныс — 100% алаяқтық; 2) төлемді платформа ішіндегі эскроу арқылы алыңыз; 3) Telegram-дағы күдікті файлдар мен сілтемелерді ашпаңыз." },
    { k: ["тз", "келісім", "шарт", "мерзім", "алдын ала"], a: "Жұмысты бастамас бұрын қысқа жазбаша ТЗ бекітіңіз: не кіреді, қанша түзету тегін, мерзімі қай күнге дейін және 30–50% алдын ала төлем шарты." },
    { k: ["ағылшын", "тіл", "english"], a: "Жергілікті тапсырыстар үшін қазақ және орыс тілі жеткілікті. Upwork сияқты халықаралық нарыққа шығу үшін жазбаша ағылшын тілінің B1–B2 деңгейі үлкен артықшылық береді." },
    { k: ["рахмет", "жақсы", "сау болыңыз"], a: "Оқасы жоқ! Тағы сұрақ болса жазыңыз немесе жоғарыдағы кәсіби бағыт тестін қайта өтіп көріңіз." },
  ];

  const QUIZ = [
    {
      q: "1/5. Саған қандай жұмыс процесі көбірек ұнайды?",
      opts: [
        { label: "Код жазып, логика мен жұмыс істейтін сайт/бот құру", score: { web: 3, data: 1 } },
        { label: "Түс, композиция және ыңғайлы экран интерфейсін ойластыру", score: { design: 3, smm: 1 } },
        { label: "Сандармен жұмыс істеп, кесте мен графиктен заңдылық табу", score: { data: 3, web: 1 } },
        { label: "Мәтін, сценарий, видео және аудиториямен қарым-қатынас", score: { smm: 3, design: 1 } },
      ],
    },
    {
      q: "2/5. Оқу жобасында өзіңе қай рөлді бірінші таңдар едің?",
      opts: [
        { label: "Сайтты беттеп, JavaScript-пен интерактив қосу", score: { web: 3 } },
        { label: "Figma-да прототип пен презентация дизайнын жасау", score: { design: 3 } },
        { label: "Дерек жинап, талдау жүргізіп, AI-сценарий баптау", score: { data: 3 } },
        { label: "Бейнеролик түсіріп, монтаждап, таныстырылым мәтінін жазу", score: { smm: 3 } },
      ],
    },
    {
      q: "3/5. Қай құралды үйренуге қазір қызығушылығың жоғары?",
      opts: [
        { label: "HTML, CSS, JavaScript, Git", score: { web: 3 } },
        { label: "Figma, Illustrator, Photoshop", score: { design: 3 } },
        { label: "Excel, SQL, Python, REST API", score: { data: 3 } },
        { label: "CapCut, DaVinci Resolve, Telegram/Instagram Ads", score: { smm: 3 } },
      ],
    },
    {
      q: "4/5. Алғашқы табысты қандай форматта алған ыңғайлы?",
      opts: [
        { label: "Бір жолғы сайт немесе техникалық тапсырыс (80–180 мың ₸)", score: { web: 3 } },
        { label: "Фирмалық стиль, логотип немесе UI-кейс пакеті", score: { design: 3 } },
        { label: "Кешенді есеп, дашборд немесе бот автоматтандыру", score: { data: 3 } },
        { label: "Ай сайынғы контент пен бейне сүйемелдеу", score: { smm: 3 } },
      ],
    },
    {
      q: "5/5. Саған қиындық туындағанда нені бірінші жасайсың?",
      opts: [
        { label: "Құжаттаманы оқып, қатені қадамдап тексеремін", score: { web: 3, data: 1 } },
        { label: "Үздік визуалды мысалдарды (Behance, Dribbble) зерттеймін", score: { design: 3, smm: 1 } },
        { label: "Мәселені сандық деректермен салыстырып көремін", score: { data: 3, web: 1 } },
        { label: "Өзгелердің пікірін тыңдап, түрлі креатив нұсқа іздеймін", score: { smm: 3, design: 1 } },
      ],
    },
  ];

  const TRACKS = {
    web: {
      title: "Веб-әзірлеу (Frontend / Лендинг жасау)",
      tools: "HTML5, CSS3, JavaScript, GitHub Pages",
      rate: "Бастаушы: 80 000 – 150 000 ₸ / жоба ($10–15/сағ)",
      platforms: "Upwork, Kwork, жергілікті бизнес-чаттар",
      steps: [
        "1-апта: семантикалық HTML, Flexbox/Grid арқылы бір беттік сайт жасау.",
        "2–3-апта: JavaScript DOM, форма валидациясы және адаптивті мәзір қосу.",
        "4-апта: 2 демо-жобаны GitHub-қа салып, Kwork пен Telegram-да алғашқы ұсыныс беру.",
      ],
    },
    design: {
      title: "UX/UI және графикалық дизайн",
      tools: "Figma (Auto Layout, Components), Photoshop",
      rate: "Бастаушы: 70 000 – 140 000 ₸ / жоба ($10–14/сағ)",
      platforms: "Behance, Fiverr, Upwork, Kwork",
      steps: [
        "1-апта: типографика, түс контрасты және тор (grid) негіздерін тәжірибеде игеру.",
        "2–3-апта: мобильді қосымшаның 5 экранынан тұратын UX-прототип жасау.",
        "4-апта: Behance-те 2 толық кейс жариялап, дизайн пакетін Fiverr-ға орналастыру.",
      ],
    },
    data: {
      title: "Деректер талдауы және AI-автоматтандыру",
      tools: "Excel, SQL, Python, REST API, чат-бот сценарийлері",
      rate: "Бастаушы: 100 000 – 190 000 ₸ / жоба ($14–20/сағ)",
      platforms: "Upwork, Freelancer.com, отандық IT/сауда компаниялары",
      steps: [
        "1-апта: Excel жиынтық кестелері мен SQL базалық сұраныстарын бекіту.",
        "2–3-апта: ашық деректер негізінде 1 дашборд немесе қарапайым Telegram-бот жасау.",
        "4-апта: шешімнің бизнеске беретін уақыт үнемін цифрмен көрсетіп, клиентке ұсыну.",
      ],
    },
    smm: {
      title: "SMM, копирайтинг және видеомонтаж",
      tools: "Instagram/Telegram Ads, CapCut, DaVinci Resolve, Notion",
      rate: "Бастаушы: 60 000 – 120 000 ₸ / жоба ($8–12/сағ)",
      platforms: "Жергілікті шағын бизнес (Алматы/Астана), Kwork, Fiverr",
      steps: [
        "1-апта: 10 Reels/постқа контент-жоспар мен тірі мәтін үлгісін дайындау.",
        "2–3-апта: субтитрі мен таза дыбысы бар 3 қысқа демо-бейнеролик монтаждау.",
        "4-апта: шағын бизнеске 1 апталық тесттік пакет ұсынып, алғашқы кейс алу.",
      ],
    },
  };

  let logEl, inputEl;
  let quizIndex = -1;
  let scores = { web: 0, design: 0, data: 0, smm: 0 };

  function scrollBottom() {
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
  }

  function addMessage(role, text) {
    const p = document.createElement("p");
    p.className = "msg " + role;
    p.textContent = text;
    logEl.appendChild(p);
    scrollBottom();
  }

  const WORD_CH = "a-zA-Z0-9а-яА-ЯёЁәіңғүұқөһӘІҢҒҮҰҚӨҺ";
  const STRICT_BOTH = new Set(["ип", "жк", "ai", "ux", "ui", "тз", "smm", "смм", "sql", "qa", "бот"]);

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function keywordMatches(text, kw) {
    const escaped = escapeRegex(kw);
    if (STRICT_BOTH.has(kw)) {
      const re = new RegExp("(^|[^" + WORD_CH + "])" + escaped + "($|[^" + WORD_CH + "])", "i");
      return re.test(text);
    }
    const re = new RegExp("(^|[^" + WORD_CH + "])" + escaped, "i");
    return re.test(text);
  }

  function isQuizTrigger(text) {
    const q = text.toLowerCase().trim();
    if (/тестілеу|qa/.test(q)) return false;
    if (/^тест[!?.]*$/.test(q)) return true;
    return /(тест\s*(бастау|өту|өтейін|өткім|тапсыру)|5\s*сұрақ|бағыт\s*тесті|кәсіби\s*тест)/.test(q);
  }

  function findAnswer(query) {
    const q = query.toLowerCase();
    let best = null;
    let bestScore = 0;
    RULES.forEach(function (rule) {
      let n = 0;
      rule.k.forEach(function (kw) {
        if (keywordMatches(q, kw)) n++;
      });
      if (n > bestScore) {
        bestScore = n;
        best = rule;
      }
    });
    if (best) return best.a;
    return "Сұрағыңызды нақтылай түсіңіз. Мына тақырыптар бойынша жауап бере аламын: мамандықтар, веб, UX/UI, деректер, AI, QA-тестілеу, Upwork/Kwork, портфолио, салық (ЖК), ТЗ және алаяқтардан қорғану.";
  }

  function disableQuizButtons(container) {
    if (!container) return;
    container.querySelectorAll("button.quiz-opt").forEach(function (b) {
      b.disabled = true;
      b.style.opacity = "0.65";
      b.style.cursor = "default";
    });
  }

  function appendTrackBlock(box, track, includeBadgeLabel) {
    const badge = document.createElement("span");
    badge.className = "mark";
    badge.textContent = includeBadgeLabel;
    box.appendChild(badge);

    const h4 = document.createElement("h4");
    h4.textContent = track.title;
    box.appendChild(h4);

    const pMeta = document.createElement("p");
    pMeta.style.margin = "0 0 6px";
    pMeta.style.fontSize = "0.93rem";
    pMeta.innerHTML =
      "<strong>Құралдар:</strong> " + track.tools +
      "<br><strong>Бастапқы бағдар:</strong> " + track.rate +
      "<br><strong>Платформалар:</strong> " + track.platforms;
    box.appendChild(pMeta);

    const pSteps = document.createElement("div");
    pSteps.style.fontWeight = "700";
    pSteps.style.fontSize = "0.92rem";
    pSteps.textContent = "Алғашқы 30 күнге 3 қадам:";
    box.appendChild(pSteps);

    const ol = document.createElement("ol");
    ol.style.fontSize = "0.91rem";
    track.steps.forEach(function (s) {
      const li = document.createElement("li");
      li.textContent = s;
      ol.appendChild(li);
    });
    box.appendChild(ol);
  }

  function renderQuizResult() {
    let top = -1;
    Object.keys(scores).forEach(function (k) {
      if (scores[k] > top) top = scores[k];
    });
    const winners = Object.keys(scores).filter(function (k) { return scores[k] === top; });

    const box = document.createElement("div");
    box.className = "quiz-result-box";

    if (winners.length > 1) {
      const intro = document.createElement("p");
      intro.style.margin = "0 0 10px";
      intro.style.fontWeight = "700";
      intro.textContent = "Ұпай тең түсті (" + top + " балл) — сізге мына " + winners.length + " бағыт қатар сәйкес келеді:";
      box.appendChild(intro);
      winners.forEach(function (key, idx) {
        if (idx > 0) {
          const hr = document.createElement("hr");
          hr.style.border = "0";
          hr.style.borderTop = "1px solid var(--line)";
          hr.style.margin = "12px 0";
          box.appendChild(hr);
        }
        appendTrackBlock(box, TRACKS[key], (idx + 1) + "-бағыт");
      });
    } else {
      appendTrackBlock(box, TRACKS[winners[0]], "Ұсынылатын бағыт");
    }

    logEl.appendChild(box);
    scrollBottom();
    quizIndex = -1;
  }

  function renderQuizStep() {
    if (quizIndex < 0) return;
    if (quizIndex >= QUIZ.length) {
      renderQuizResult();
      return;
    }
    const stepIdx = quizIndex;
    const q = QUIZ[stepIdx];
    const card = document.createElement("div");
    card.className = "quiz-card";

    const title = document.createElement("strong");
    title.textContent = q.q;
    card.appendChild(title);

    const opts = document.createElement("div");
    opts.className = "quiz-options";

    q.opts.forEach(function (o) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = o.label;
      btn.addEventListener("click", function () {
        if (quizIndex !== stepIdx) return;
        disableQuizButtons(card);
        Object.keys(o.score).forEach(function (k) {
          scores[k] = (scores[k] || 0) + o.score[k];
        });
        addMessage("me", o.label);
        quizIndex++;
        setTimeout(renderQuizStep, 180);
      });
      opts.appendChild(btn);
    });

    card.appendChild(opts);
    logEl.appendChild(card);
    scrollBottom();
  }

  function startQuiz() {
    disableQuizButtons(logEl);
    scores = { web: 0, design: 0, data: 0, smm: 0 };
    quizIndex = 0;
    addMessage("me", "Кәсіби бағыт тестін өткім келеді (5 сұрақ)");
    addMessage("bot", "Жақсы! Әр сұрақта өзіңізге жақын жауапты таңдаңыз. Соңында сәйкес цифрлық бағыт пен алғашқы қадамдарды ұсынамын.");
    renderQuizStep();
  }

  function ask(text) {
    const clean = text.trim();
    if (!clean) return;
    if (isQuizTrigger(clean)) {
      startQuiz();
      return;
    }
    addMessage("me", clean);
    const ans = findAnswer(clean);
    setTimeout(function () { addMessage("bot", ans); }, 200);
  }

  function init() {
    logEl = document.getElementById("chatLog");
    inputEl = document.getElementById("chatInput");
    if (!logEl || !inputEl) return;

    addMessage("bot", "Сәлем! Мен мамандық таңдау және фриланс бойынша интерактивті көмекшімін. Сұрақ жазыңыз немесе төмендегі тест арқылы өзіңізге сай бағытты анықтаңыз.");

    const startQuizBtn = document.getElementById("startQuizBtn");
    if (startQuizBtn) startQuizBtn.addEventListener("click", startQuiz);

    const quick = [
      { label: "Қандай платформадан бастаймын?", q: "Қай платформадан бастау керек?" },
      { label: "Алаяқтардан қалай сақтанамын?", q: "Алаяқтардан қалай сақтанамын?" },
      { label: "ҚР-да салық пен ЖК қалай?", q: "Салық пен ЖК туралы айтшы" },
      { label: "ТЗ мен алдын ала төлем", q: "ТЗ мен келісім туралы" },
    ];
    const chipBox = document.getElementById("chatChips");
    if (chipBox) {
      const qBtn = document.createElement("button");
      qBtn.type = "button";
      qBtn.className = "chip primary";
      qBtn.textContent = "5 сұрақтық тест";
      qBtn.addEventListener("click", startQuiz);
      chipBox.appendChild(qBtn);

      quick.forEach(function (item) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip";
        b.textContent = item.label;
        b.addEventListener("click", function () { ask(item.q); });
        chipBox.appendChild(b);
      });
    }

    const form = document.getElementById("chatForm");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        ask(inputEl.value);
        inputEl.value = "";
      });
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
