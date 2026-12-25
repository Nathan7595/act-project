(function () {
  function initLightbox() {
    const dialog = document.getElementById("imgLightbox");
    const bigImg = document.getElementById("lightboxImg");
    const titleEl = document.getElementById("lightboxTitle");
    const capEl = document.getElementById("lightboxCap");
    const closeBtn = document.getElementById("lightboxClose");
    if (!dialog || !bigImg) return;

    document.querySelectorAll("button.img-open").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const src = btn.getAttribute("data-src");
        const title = btn.getAttribute("data-title") || "";
        const cap = btn.getAttribute("data-cap") || "";
        bigImg.src = src;
        bigImg.alt = title;
        if (titleEl) titleEl.textContent = title;
        if (capEl) capEl.textContent = cap;
        if (typeof dialog.showModal === "function") dialog.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        dialog.close();
      });
    }
    dialog.addEventListener("click", function (ev) {
      if (ev.target === dialog) dialog.close();
    });
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function initImageGenerator() {
    const canvas = document.getElementById("genCanvas");
    const form = document.getElementById("genForm");
    const promptEl = document.getElementById("genPrompt");
    const paletteEl = document.getElementById("genPalette");
    const dlBtn = document.getElementById("genDownloadBtn");
    const statusEl = document.getElementById("genStatus");
    if (!canvas || !promptEl) return;

    const ctx = canvas.getContext("2d");

    const PALETTES = {
      blue: { bg: "#F3F5F9", card: "#FFFFFF", ink: "#101828", accent: "#2540D9", soft: "#E6EBFF", mark: "#FFD84D", line: "#D5DBE5" },
      warm: { bg: "#F6F3EC", card: "#FFFDF8", ink: "#1E1B16", accent: "#215A4C", soft: "#E2EFEA", mark: "#F4C95D", line: "#DAD3C4" },
      dark: { bg: "#0E1320", card: "#161C2E", ink: "#EAEFFA", accent: "#8AA2FF", soft: "#1E2747", mark: "#FFD84D", line: "#2A3350" },
    };

    function detectTheme(prompt) {
      const q = prompt.toLowerCase();
      if (q.includes("дерек") || q.includes("анализ") || q.includes("график") || q.includes("sql") || q.includes("python")) return "analytics";
      if (q.includes("дизайн") || q.includes("figma") || q.includes("ux") || q.includes("ui") || q.includes("прототип")) return "design";
      if (/(^|[^a-zа-яәіңғүұқөһ])(ai|бот|жасанды|интеллект|автомат)/i.test(q)) return "network";
      if (q.includes("әлем") || q.includes("қашық") || q.includes("upwork") || q.includes("глобал") || q.includes("карта")) return "network";
      if (/(^|[^a-zа-яәіңғүұқөһ])(smm|смм|видео|монтаж|таргет|reels)/i.test(q)) return "media";
      return "workspace";
    }

    function drawRoundRect(x, y, w, h, r, fill, stroke, lw) {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
    }

    function wrapLines(text, maxW) {
      const words = text.split(/\s+/);
      const out = [];
      let cur = "";
      words.forEach(function (w) {
        const test = cur ? cur + " " + w : w;
        if (ctx.measureText(test).width <= maxW || !cur) {
          cur = test;
        } else {
          out.push(cur);
          cur = w;
        }
      });
      if (cur) out.push(cur);
      if (out.length > 2) {
        let second = out[1].replace(/[.,;:\s]+$/, "");
        while (second.length > 1 && ctx.measureText(second + "…").width > maxW) {
          second = second.slice(0, -1);
        }
        return [out[0], second + "…"];
      }
      if (out.length === 2 && ctx.measureText(out[1]).width > maxW) {
        let second = out[1];
        while (second.length > 1 && ctx.measureText(second + "…").width > maxW) {
          second = second.slice(0, -1);
        }
        return [out[0], second + "…"];
      }
      return out;
    }

    function render(prompt, palKey) {
      const W = 800, H = 500;
      canvas.width = W;
      canvas.height = H;
      const p = PALETTES[palKey] || PALETTES.blue;
      const seed = hashString(prompt + palKey);
      const kind = detectTheme(prompt);

      ctx.fillStyle = p.bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle architectural grid
      ctx.strokeStyle = p.line;
      ctx.lineWidth = 0.7;
      for (let gx = 0; gx <= W; gx += 40) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }
      for (let gy = 0; gy <= H; gy += 40) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }

      // Soft geometric background disc
      const discX = 560 + (seed % 80) - 40;
      const discY = 200 + ((seed >> 4) % 60) - 30;
      ctx.fillStyle = p.soft;
      ctx.beginPath(); ctx.arc(discX, discY, 155, 0, Math.PI * 2); ctx.fill();

      // Main framed editorial illustration card
      drawRoundRect(74, 58, 666, 300, 10, p.accent, null, 0);
      drawRoundRect(64, 48, 666, 300, 10, p.card, p.ink, 3);

      // Window chrome strip
      drawRoundRect(66, 50, 662, 36, [8, 8, 0, 0], p.soft, null, 0);
      [p.mark, p.accent, p.ink].forEach(function (c, i) {
        ctx.fillStyle = c;
        ctx.beginPath(); ctx.arc(92 + i * 20, 68, 5, 0, Math.PI * 2); ctx.fill();
      });

      if (kind === "analytics") {
        // Bar chart + trend curve
        const bars = [82, 130, 108, 174, 146, 200, 162];
        bars.forEach(function (base, i) {
          const h = Math.max(46, base + (((seed >> (i * 2)) % 28) - 14));
          const x = 112 + i * 68;
          const y = 312 - h;
          drawRoundRect(x, y, 42, h, 4, i === 5 ? p.accent : (i === 3 ? p.mark : p.soft), p.ink, 1.5);
        });
        ctx.strokeStyle = p.ink;
        ctx.lineWidth = 3;
        ctx.beginPath();
        bars.forEach(function (base, i) {
          const h = Math.max(46, base + (((seed >> (i * 2)) % 28) - 14));
          const x = 133 + i * 68;
          const y = 300 - h;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();
        // Donut on right
        ctx.beginPath();
        ctx.arc(642, 202, 54, 0, Math.PI * 1.15);
        ctx.lineWidth = 22; ctx.strokeStyle = p.accent; ctx.stroke();
        ctx.beginPath();
        ctx.arc(642, 202, 54, Math.PI * 1.15, Math.PI * 1.75);
        ctx.lineWidth = 22; ctx.strokeStyle = p.mark; ctx.stroke();
        ctx.beginPath();
        ctx.arc(642, 202, 54, Math.PI * 1.75, Math.PI * 2);
        ctx.lineWidth = 22; ctx.strokeStyle = p.ink; ctx.stroke();
      } else if (kind === "design") {
        // Desktop & mobile wireframes + bezier curve
        drawRoundRect(98, 110, 336, 204, 6, p.bg, p.ink, 2);
        drawRoundRect(116, 128, 152, 92, 4, p.accent, null, 0);
        drawRoundRect(280, 128, 136, 40, 4, p.mark, p.ink, 1.5);
        drawRoundRect(280, 178, 136, 42, 4, p.soft, p.line, 1.5);
        for (let i = 0; i < 3; i++) {
          drawRoundRect(116 + i * 102, 236, 94, 60, 4, p.card, p.line, 1.5);
        }
        drawRoundRect(486, 108, 122, 206, 14, p.card, p.ink, 3);
        drawRoundRect(500, 128, 94, 72, 6, p.accent, null, 0);
        drawRoundRect(500, 212, 94, 24, 4, p.mark, null, 0);
        drawRoundRect(500, 246, 94, 46, 4, p.soft, null, 0);
        // Color swatches
        [p.ink, p.accent, p.mark, p.soft].forEach(function (c, i) {
          ctx.fillStyle = c;
          ctx.beginPath(); ctx.arc(656, 136 + i * 44, 15, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = p.ink; ctx.lineWidth = 1.5; ctx.stroke();
        });
      } else if (kind === "network") {
        // Global connected hubs
        const nodes = [
          [170, 195], [290, 145], [405, 220], [525, 165], [635, 225], [345, 290], [545, 285]
        ];
        ctx.strokeStyle = p.accent;
        ctx.lineWidth = 2.5;
        [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [2, 5], [2, 6], [3, 6], [0, 5]].forEach(function (pair) {
          const a = nodes[pair[0]], b = nodes[pair[1]];
          ctx.beginPath();
          ctx.moveTo(a[0], a[1]);
          ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 36, b[0], b[1]);
          ctx.stroke();
        });
        nodes.forEach(function (n, idx) {
          const main = idx === 2;
          ctx.fillStyle = main ? p.mark : p.accent;
          ctx.beginPath(); ctx.arc(n[0], n[1], main ? 18 : 11, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = p.ink; ctx.lineWidth = 2; ctx.stroke();
        });
      } else if (kind === "media") {
        // Video timeline + SMM post frame
        drawRoundRect(98, 108, 360, 206, 8, p.ink, null, 0);
        drawRoundRect(110, 120, 336, 152, 4, p.soft, null, 0);
        ctx.fillStyle = p.accent;
        ctx.beginPath(); ctx.arc(278, 196, 30, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = p.card;
        ctx.beginPath(); ctx.moveTo(270, 182); ctx.lineTo(294, 196); ctx.lineTo(270, 210); ctx.closePath(); ctx.fill();
        drawRoundRect(118, 286, 320, 10, 5, p.line, null, 0);
        drawRoundRect(118, 286, 165, 10, 5, p.mark, null, 0);
        // Side social/campaign cards
        drawRoundRect(486, 108, 214, 106, 8, p.card, p.ink, 2);
        drawRoundRect(504, 126, 46, 46, 6, p.mark, p.ink, 1.5);
        drawRoundRect(562, 128, 118, 14, 4, p.ink, null, 0);
        drawRoundRect(562, 150, 88, 12, 4, p.line, null, 0);
        drawRoundRect(504, 184, 178, 14, 4, p.soft, null, 0);
        drawRoundRect(486, 228, 214, 86, 8, p.accent, p.ink, 2);
        drawRoundRect(504, 248, 120, 14, 4, p.card, null, 0);
        drawRoundRect(504, 274, 166, 12, 4, p.mark, null, 0);
      } else {
        // Minimalist desk & laptop workspace
        drawRoundRect(142, 114, 380, 198, 8, p.ink, null, 0);
        drawRoundRect(154, 126, 356, 174, 4, p.card, null, 0);
        drawRoundRect(172, 144, 148, 138, 4, p.soft, null, 0);
        for (let r = 0; r < 5; r++) {
          drawRoundRect(188, 162 + r * 22, 72 + ((seed >> r) % 44), 10, 3, r === 1 ? p.accent : p.ink, null, 0);
        }
        drawRoundRect(336, 144, 156, 72, 4, p.accent, null, 0);
        drawRoundRect(336, 228, 72, 54, 4, p.mark, p.ink, 1.5);
        drawRoundRect(420, 228, 72, 54, 4, p.soft, p.line, 1.5);
        drawRoundRect(110, 312, 444, 14, 4, p.line, p.ink, 2);
        // Side notebook & cup
        drawRoundRect(574, 156, 114, 146, 6, p.mark, p.ink, 2.5);
        drawRoundRect(592, 180, 78, 12, 3, p.ink, null, 0);
        drawRoundRect(592, 204, 60, 10, 3, p.card, null, 0);
      }

      // Caption strip below artwork (prompt metadata)
      drawRoundRect(64, 376, 666, 92, 8, p.card, p.ink, 2);
      drawRoundRect(82, 394, 178, 24, 4, p.mark, null, 0);
      ctx.fillStyle = "#101828";
      ctx.font = '700 12px "PT Sans", system-ui, sans-serif';
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("AI PREVIEW • " + kind.toUpperCase(), 92, 406);

      ctx.fillStyle = p.ink;
      ctx.font = '700 17px "PT Serif", Georgia, serif';
      const lines = wrapLines(prompt, 620);
      lines.forEach(function (ln, i) {
        ctx.fillText(ln, 82, 434 + i * 22);
      });

      if (statusEl) {
        statusEl.className = "status-line ok";
        statusEl.textContent = "Превью сәтті жасалды (композиция түрі: " + kind + ").";
      }
    }

    render(promptEl.value, paletteEl ? paletteEl.value : "blue");

    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const text = promptEl.value.trim();
        if (text.length < 3) {
          if (statusEl) {
            statusEl.className = "status-line err";
            statusEl.textContent = "Кемінде 3 таңбадан тұратын сипаттама жазыңыз.";
          }
          return;
        }
        render(text, paletteEl ? paletteEl.value : "blue");
      });
    }

    if (paletteEl) {
      paletteEl.addEventListener("change", function () {
        render(promptEl.value.trim() || "Фрилансердің жұмыс үстелі", paletteEl.value);
      });
    }

    document.querySelectorAll("button[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const preset = btn.getAttribute("data-preset");
        promptEl.value = preset;
        render(preset, paletteEl ? paletteEl.value : "blue");
      });
    });

    if (dlBtn) {
      dlBtn.addEventListener("click", function () {
        const a = document.createElement("a");
        a.download = "ai-preview.png";
        a.href = canvas.toDataURL("image/png");
        a.click();
      });
    }
  }

  function initMediaPlayers() {
    const video = document.getElementById("docVideo");
    const chapterBtns = Array.from(document.querySelectorAll(".chapter-btn"));
    if (video && chapterBtns.length) {
      const times = chapterBtns.map(function (b) { return Number(b.getAttribute("data-time")) || 0; });

      function syncChapter() {
        const cur = video.currentTime || 0;
        let activeIdx = 0;
        for (let i = 0; i < times.length; i++) {
          if (cur + 0.15 >= times[i]) activeIdx = i;
        }
        chapterBtns.forEach(function (b, idx) {
          b.classList.toggle("active", idx === activeIdx);
        });
      }

      chapterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const sec = Number(btn.getAttribute("data-time")) || 0;
          chapterBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
          video.currentTime = sec;
          video.play().catch(function () {});
        });
      });
      video.addEventListener("timeupdate", syncChapter);
      video.addEventListener("seeked", syncChapter);
      syncChapter();
    }

    const audio = document.getElementById("studioAudio");
    const playBtn = document.getElementById("studioPlayBtn");
    const loopBtn = document.getElementById("studioLoopBtn");
    const volBtns = Array.from(document.querySelectorAll("button[data-vol]"));
    if (audio && playBtn) {
      function syncPlay() {
        playBtn.textContent = audio.paused ? "Ойнату" : "Кідірту";
      }
      function syncVolButtons() {
        const curV = Number(audio.volume);
        volBtns.forEach(function (b) {
          const targetV = Number(b.getAttribute("data-vol"));
          const isMatch = Math.abs(curV - targetV) < 0.05;
          b.classList.toggle("active", isMatch);
          b.setAttribute("aria-pressed", String(isMatch));
        });
      }
      playBtn.addEventListener("click", function () {
        if (audio.paused) audio.play().then(syncPlay).catch(syncPlay);
        else { audio.pause(); syncPlay(); }
      });
      audio.addEventListener("play", syncPlay);
      audio.addEventListener("pause", syncPlay);
      audio.addEventListener("ended", syncPlay);
      audio.addEventListener("volumechange", syncVolButtons);

      volBtns.forEach(function (b) {
        b.addEventListener("click", function () {
          audio.volume = Number(b.getAttribute("data-vol"));
          syncVolButtons();
        });
      });
      syncVolButtons();

      if (loopBtn) {
        loopBtn.addEventListener("click", function () {
          audio.loop = !audio.loop;
          loopBtn.textContent = audio.loop ? "Қайталау: қосулы" : "Қайталау: өшірулі";
          loopBtn.setAttribute("aria-pressed", String(audio.loop));
        });
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLightbox();
    initImageGenerator();
    initMediaPlayers();
  });
})();
