/* ==========================================================================
   KARIRFY WEB - Hero Parallax, Floating Nav, Launch Promo, Mini-CAT & FAQ
   ========================================================================== */

(function () {
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 0. First-Party Zero-PII Landing Funnel Beacons (fire-and-forget, silent catch)
  const FUNNEL_EVENTS_URL =
    "https://bgcwktmkrhvwygwmruce.supabase.co/rest/v1/product_events";
  const FUNNEL_ANON_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnY3drdG1rcmh2d3lnd21ydWNlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUyODAzNDQsImV4cCI6MjExMDg1NjM0NH0.QnOtw0YqvAsfHa_vgcW4c1LwuWhcPpkwbuLst6wOeKw";
  const FUNNEL_SESSION_KEY_STORAGE = "karirfy_funnel_session_key_v1";
  const PENDING_REF_CODE_KEY = "karirfy_pending_ref_code";
  let landingSessionKey = null;

  // Capture ?ref=CODE query parameter for post-signup promo/referral auto-prefill
  try {
    const refParam = new URLSearchParams(window.location.search).get("ref");
    if (refParam) {
      const cleanRef = refParam.trim().toUpperCase();
      if (/^[A-Z0-9_-]{4,24}$/.test(cleanRef)) {
        window.localStorage.setItem(PENDING_REF_CODE_KEY, cleanRef);
      }
    }
  } catch (_err) {
    // ignore restricted storage
  }

  function getLandingSessionKey() {
    if (landingSessionKey && landingSessionKey.length >= 8) return landingSessionKey;
    try {
      const existing = window.sessionStorage.getItem(FUNNEL_SESSION_KEY_STORAGE);
      if (existing && existing.length >= 8 && existing.length <= 64) {
        landingSessionKey = existing;
        return existing;
      }
    } catch (_err) {
      // ignore restricted storage
    }
    const fresh =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID().replace(/-/g, "").slice(0, 24)
        : (Date.now().toString(36) + Math.random().toString(36).slice(2) + "00000000").slice(0, 24);
    landingSessionKey = fresh;
    try {
      window.sessionStorage.setItem(FUNNEL_SESSION_KEY_STORAGE, fresh);
    } catch (_err) {
      // ignore restricted storage
    }
    return fresh;
  }

  function sendLandingBeacon(eventName, surface, props) {
    if (typeof fetch !== "function") return;
    try {
      const cleanSurface = String(surface || "landing").trim().slice(0, 64) || "landing";
      const safeProps = {};
      if (props && typeof props === "object") {
        Object.keys(props).forEach((k) => {
          const v = props[k];
          if (typeof v === "boolean" || (typeof v === "number" && Number.isFinite(v))) {
            safeProps[k.slice(0, 32)] = v;
          } else if (typeof v === "string") {
            const s = v.trim().slice(0, 64);
            if (s && s.indexOf("@") === -1) safeProps[k.slice(0, 32)] = s;
          }
        });
      }
      fetch(FUNNEL_EVENTS_URL, {
        method: "POST",
        keepalive: true,
        credentials: "omit",
        headers: {
          "Content-Type": "application/json",
          apikey: FUNNEL_ANON_KEY,
          Authorization: "Bearer " + FUNNEL_ANON_KEY,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          event_name: eventName,
          platform: "web",
          surface: cleanSurface,
          session_key: getLandingSessionKey(),
          is_authenticated: false,
          is_pro: false,
          props: safeProps,
        }),
      }).catch(() => {});
    } catch (_err) {
      // silent fire-and-forget
    }
  }

  // 1. Scroll Parallax on Hero + Floating Liquid Glass Navbar
  const heroBg = document.getElementById("heroBg");
  const heroText = document.getElementById("heroText");
  const progressBar = document.getElementById("progressBar");
  const progressFill = document.getElementById("progressFill");
  const floatingNav = document.getElementById("floatingNav");
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = ["showcase", "mini-cat", "creed", "jalur", "faq"];

  function onScroll() {
    const y = window.scrollY;
    const vh = Math.max(1, window.innerHeight);
    const ratio = Math.min(1, y / vh);

    if (!prefersReducedMotion) {
      if (heroBg) {
        heroBg.style.transform = `translate3d(0, ${ratio * 16}%, 0) scale(${1 + ratio * 0.06})`;
      }
      if (heroText) {
        heroText.style.transform = `translate3d(0, ${ratio * 24}%, 0)`;
        heroText.style.opacity = String(Math.max(0, 1 - ratio * 1.15));
      }
    }

    const docH = Math.max(1, document.documentElement.scrollHeight - vh);
    if (progressFill) progressFill.style.width = `${Math.min(100, (y / docH) * 100)}%`;

    const pastHero = y > vh * 0.62;
    if (progressBar) progressBar.classList.toggle("is-visible", pastHero);
    if (floatingNav) floatingNav.classList.toggle("is-visible", pastHero);

    const probe = y + 220;
    let active = "";
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && probe >= el.offsetTop && probe < el.offsetTop + el.offsetHeight) {
        active = id;
        break;
      }
    }
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("data-nav") === active));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 2. Scroll Reveal Observer + Fast Anchor-Jump Reveal (Zero Blank Flash)
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  function markRevealed(el) {
    if (!el) return;
    el.classList.add("is-visible", "visible");
  }
  function revealSectionByHash(hash) {
    if (!hash || hash.length < 2) return;
    const id = hash.charAt(0) === "#" ? hash.slice(1) : hash;
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    if (target.classList.contains("reveal")) markRevealed(target);
    target.querySelectorAll(".reveal").forEach(markRevealed);
    const targetBottom = target.offsetTop + target.offsetHeight;
    reveals.forEach((el) => {
      if (el.offsetTop <= targetBottom + 120) {
        markRevealed(el);
      }
    });
  }

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markRevealed(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach(markRevealed);
  }

  if (window.location.hash) {
    revealSectionByHash(window.location.hash);
  }
  window.addEventListener("hashchange", () => {
    revealSectionByHash(window.location.hash);
  });
  document.addEventListener("click", (event) => {
    const anchor =
      event.target && typeof event.target.closest === "function"
        ? event.target.closest('a[href^="#"]')
        : null;
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (href && href.length > 1) {
      revealSectionByHash(href);
    }
  });

  // 3. Auto-Expiring Launch Open Week Promo Strip (ends 2026-12-31T23:59:59+07:00)
  const promoStrip = document.getElementById("launchPromoStrip");
  const promoCountdown = document.getElementById("launchPromoCountdown");
  const LAUNCH_START_MS = Date.parse("2026-11-28T00:00:00+07:00");
  const LAUNCH_END_MS = Date.parse("2026-12-31T23:59:59+07:00");

  function syncLaunchPromoStrip() {
    if (!promoStrip) return;
    const now = Date.now();
    if (!Number.isFinite(now) || now < LAUNCH_START_MS || now > LAUNCH_END_MS) {
      promoStrip.hidden = true;
      return;
    }
    promoStrip.hidden = false;
    if (promoCountdown) {
      const remMs = Math.max(0, LAUNCH_END_MS - now);
      const days = Math.floor(remMs / 86_400_000);
      const hours = Math.floor((remMs % 86_400_000) / 3_600_000);
      promoCountdown.textContent =
        days > 0 ? `sisa ${days} hari ${hours} jam` : `sisa ${Math.max(1, hours)} jam terakhir`;
    }
  }
  syncLaunchPromoStrip();
  window.setInterval(syncLaunchPromoStrip, 60_000);

  // Fire initial landing_view beacon and wire CTA/App Store/APK click beacons
  sendLandingBeacon("landing_view", "landing_home", {
    promo_active: Boolean(promoStrip && !promoStrip.hidden),
  });

  document.addEventListener("click", (event) => {
    const target = event.target && typeof event.target.closest === "function"
      ? event.target.closest("a[data-funnel-appstore], a[data-funnel-apk], a[data-funnel-cta]")
      : null;
    if (!target) return;
    const appStoreSurface = target.getAttribute("data-funnel-appstore");
    if (appStoreSurface) {
      sendLandingBeacon("appstore_click", appStoreSurface, { placement: appStoreSurface });
      return;
    }
    const apkSurface = target.getAttribute("data-funnel-apk");
    if (apkSurface) {
      sendLandingBeacon("apk_download_click", apkSurface, { placement: apkSurface });
      return;
    }
    const ctaSurface = target.getAttribute("data-funnel-cta");
    if (ctaSurface) {
      sendLandingBeacon("landing_cta_click", ctaSurface, {
        target: (target.getAttribute("href") || "").slice(0, 60),
      });
    }
  });

  // 3B. Android APK Sideload 3-Step Guide Modal
  const apkModal = document.getElementById("apkInstallModal");
  const closeApkBtn = document.getElementById("closeApkModalBtn");
  const closeApkFooterBtn = document.getElementById("closeApkModalFooterBtn");
  let lastApkTrigger = null;

  function openApkModal(trigger) {
    if (!apkModal) return;
    lastApkTrigger = trigger || document.activeElement;
    apkModal.hidden = false;
    document.body.classList.add("is-modal-open");
    if (closeApkBtn && typeof closeApkBtn.focus === "function") {
      closeApkBtn.focus();
    }
  }

  function closeApkModal() {
    if (!apkModal || apkModal.hidden) return;
    apkModal.hidden = true;
    document.body.classList.remove("is-modal-open");
    if (lastApkTrigger && typeof lastApkTrigger.focus === "function") {
      lastApkTrigger.focus();
    }
  }

  if (apkModal) {
    document.addEventListener("click", (event) => {
      const openTrigger =
        event.target && typeof event.target.closest === "function"
          ? event.target.closest("[data-open-apk-modal]")
          : null;
      if (openTrigger) {
        event.preventDefault();
        openApkModal(openTrigger);
      }
    });
    if (closeApkBtn) closeApkBtn.addEventListener("click", closeApkModal);
    if (closeApkFooterBtn) closeApkFooterBtn.addEventListener("click", closeApkModal);
    apkModal.addEventListener("click", (event) => {
      if (event.target === apkModal) closeApkModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !apkModal.hidden) {
        closeApkModal();
      }
    });
  }

  // 4. Interactive Mini-CAT 3 Contoh Soal HOTS (TWK, TIU, TKP 1-5)
  const MINI_QUESTIONS = [
    {
      badge: "TWK · Penalaran Konstitusi",
      weightLabel: "Benar = 5 poin",
      weighted: false,
      prompt:
        "Sebuah pemerintah daerah menerbitkan peraturan daerah yang membatasi akses layanan kesehatan dasar hanya bagi warga ber-KTP domisili setempat, padahal fasilitas tersebut menerima pembiayaan dari skema jaminan nasional. Ditinjau dari UUD NRI Tahun 1945, kaidah konstitusional yang paling utama dilanggar adalah:",
      options: [
        {
          id: "a",
          text: "Kewajiban penyesuaian pembagian dana perimbangan fiskal antara pemerintah pusat dan pemerintah daerah otonom.",
          score: 0,
        },
        {
          id: "b",
          text: "Kewenangan pemerintah pusat menetapkan standar tarif tunggal bagi seluruh fasilitas kesehatan swasta.",
          score: 0,
        },
        {
          id: "c",
          text: "Jaminan hak setiap orang atas pelayanan kesehatan serta larangan perlakuan diskriminatif antarwarga.",
          score: 5,
        },
        {
          id: "d",
          text: "Kewajiban memperoleh persetujuan dewan perwakilan daerah sebelum peraturan daerah diundangkan secara resmi.",
          score: 0,
        },
        {
          id: "e",
          text: "Asas kepastian tata kelola belanja operasional fasilitas publik pada anggaran pendapatan daerah.",
          score: 0,
        },
      ],
      correctId: "c",
      discussion:
        "Pasal 28H ayat (1) UUD NRI Tahun 1945 menjamin hak setiap orang memperoleh pelayanan kesehatan, sedangkan Pasal 28I ayat (2) melarang perlakuan diskriminatif atas dasar apa pun. Pembatasan layanan kesehatan dasar berdasarkan KTP domisili melanggar jaminan hak konstitusional tersebut (Opsi C), bukan sekadar soal dana perimbangan, tarif fasilitas swasta, prosedur DPD, atau tata kelola belanja daerah.",
    },
    {
      badge: "TIU · Penalaran Kuantitatif",
      weightLabel: "Benar = 5 poin",
      weighted: false,
      prompt:
        "Sebuah tim verifikator beranggotakan 6 orang mampu memeriksa 540 berkas dalam 3 jam dengan kecepatan seragam. Jika 2 orang dialihkan ke loket lain, berapa lama waktu yang dibutuhkan sisa tim untuk memeriksa 480 berkas?",
      options: [
        { id: "a", text: "3 jam 20 menit", score: 0 },
        { id: "b", text: "3 jam 45 menit", score: 0 },
        { id: "c", text: "4 jam 00 menit", score: 5 },
        { id: "d", text: "4 jam 30 menit", score: 0 },
        { id: "e", text: "5 jam 00 menit", score: 0 },
      ],
      correctId: "c",
      discussion:
        "Laju 1 orang = 540 / (6 x 3) = 30 berkas/jam. Sisa tim = 6 - 2 = 4 orang, sehingga laju gabungan = 4 x 30 = 120 berkas/jam. Untuk 480 berkas dibutuhkan 480 / 120 = 4 jam (4 jam 00 menit).",
    },
    {
      badge: "TKP · Pelayanan Publik (Skor 1-5)",
      weightLabel: "Skala bobot 1-5 poin",
      weighted: true,
      prompt:
        "Menjelang penutupan loket layanan publik pukul 15.00 WIB, seorang warga lanjut usia datang membawa berkas yang kurang satu lembar fotokopi dan tampak kesulitan mengoperasikan aplikasi antrean daring. Sikap paling tepat Anda sebagai petugas adalah:",
      options: [
        {
          id: "a",
          text: "Membantu warga mendaftar pada aplikasi antrean daring lalu mengarahkan ke gerai fotokopi terdekat sebelum loket tutup.",
          score: 3,
        },
        {
          id: "b",
          text: "Memandu pendaftaran aplikasi antrean, memverifikasi berkas tersedia, dan memfasilitasi salinan sesuai SOP prioritas.",
          score: 5,
        },
        {
          id: "c",
          text: "Menyampaikan secara tertulis ketentuan kelengkapan berkas serta meminta pemohon datang kembali pada jadwal layanan.",
          score: 1,
        },
        {
          id: "d",
          text: "Memeriksa berkas yang sudah dibawa, mencatat kekurangan secara jelas, lalu memberikan kuota antrean prioritas untuk besok.",
          score: 4,
        },
        {
          id: "e",
          text: "Menjelaskan daftar persyaratan dokumen yang masih kurang secara sopan dan menyampaikan bahwa loket segera ditutup.",
          score: 2,
        },
      ],
      correctId: "b",
      discussion:
        "Penilaian TKP Pelayanan Publik mengutamakan layanan proaktif, inklusif bagi kelompok rentan, dan tetap patuh SOP. Poin 5 (B) menuntaskan hambatan aplikasi dan salinan berkas hari itu juga sesuai layanan prioritas; Poin 4 (D) memberi kuota prioritas esok hari namun membuat lansia bolak-balik; Poin 3 (A) membantu aplikasi tetapi masih membebani lansia mencari fotokopi sendiri; Poin 2 (E) sebatas menjelaskan persyaratan tanpa pendampingan; Poin 1 (C) menunda layanan secara administratif.",
    },
  ];

  const miniApp = document.getElementById("miniCatApp");
  if (miniApp) {
    const badgeEl = document.getElementById("miniCatBadge");
    const weightEl = document.getElementById("miniCatWeight");
    const dotsEl = document.getElementById("miniCatDots");
    const stageEl = document.getElementById("miniCatStage");
    const questionEl = document.getElementById("miniCatQuestion");
    const optionsEl = document.getElementById("miniCatOptions");
    const feedbackEl = document.getElementById("miniCatFeedback");
    const feedbackTitleEl = document.getElementById("miniCatFeedbackTitle");
    const feedbackTextEl = document.getElementById("miniCatFeedbackText");
    const liveScoreEl = document.getElementById("miniCatLiveScore");
    const nextBtn = document.getElementById("miniCatNextBtn");
    const nextLabel = document.getElementById("miniCatNextLabel");
    const summaryEl = document.getElementById("miniCatSummary");
    const finalPointsEl = document.getElementById("miniCatFinalPoints");
    const summaryCopyEl = document.getElementById("miniCatSummaryCopy");
    const retryBtn = document.getElementById("miniCatRetryBtn");

    let currentIdx = 0;
    let totalPoints = 0;
    let answered = false;

    function renderMiniQuestion() {
      const q = MINI_QUESTIONS[currentIdx];
      answered = false;
      stageEl.hidden = false;
      summaryEl.hidden = true;
      feedbackEl.hidden = true;
      nextBtn.hidden = true;

      badgeEl.textContent = `Soal ${currentIdx + 1} / ${MINI_QUESTIONS.length} · ${q.badge}`;
      weightEl.textContent = q.weightLabel;
      questionEl.textContent = q.prompt;
      liveScoreEl.textContent = `Skor berjalan: ${totalPoints} / 15 poin`;

      const dotSpans = Array.from(dotsEl.querySelectorAll("span"));
      dotSpans.forEach((dot, idx) => {
        dot.classList.toggle("is-done", idx < currentIdx);
        dot.classList.toggle("is-current", idx === currentIdx);
      });

      optionsEl.innerHTML = "";
      q.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "minicat-opt";
        btn.setAttribute("data-opt-id", opt.id);
        btn.innerHTML = `<span class="minicat-opt__key">${opt.id.toUpperCase()}</span><span>${opt.text}</span>`;
        btn.addEventListener("click", () => handlePick(opt));
        optionsEl.appendChild(btn);
      });
    }

    function handlePick(picked) {
      if (answered) return;
      answered = true;
      const q = MINI_QUESTIONS[currentIdx];
      totalPoints += picked.score;
      liveScoreEl.textContent = `Skor berjalan: ${totalPoints} / 15 poin`;

      const buttons = Array.from(optionsEl.querySelectorAll("button.minicat-opt"));
      buttons.forEach((btn) => {
        btn.disabled = true;
        const oid = btn.getAttribute("data-opt-id");
        if (oid === q.correctId) {
          btn.classList.add("is-correct");
        } else if (oid === picked.id) {
          btn.classList.add(q.weighted ? "is-weighted-pick" : "is-wrong");
        }
      });

      feedbackEl.hidden = false;
      if (q.weighted) {
        feedbackTitleEl.textContent = `Pilihan ${picked.id.toUpperCase()} bernilai ${picked.score} dari 5 poin (Skor tertinggi: ${q.correctId.toUpperCase()}).`;
      } else if (picked.id === q.correctId) {
        feedbackTitleEl.textContent = "Tepat! +5 poin.";
      } else {
        feedbackTitleEl.textContent = `Belum tepat. Kunci jawaban: ${q.correctId.toUpperCase()} (0 poin).`;
      }
      feedbackTextEl.textContent = q.discussion;

      nextLabel.textContent =
        currentIdx + 1 < MINI_QUESTIONS.length ? "Soal Berikutnya" : "Lihat Skor Mini-CAT";
      nextBtn.hidden = false;
    }

    nextBtn.addEventListener("click", () => {
      if (currentIdx + 1 < MINI_QUESTIONS.length) {
        currentIdx += 1;
        renderMiniQuestion();
      } else {
        stageEl.hidden = true;
        summaryEl.hidden = false;
        const dotSpans = Array.from(dotsEl.querySelectorAll("span"));
        dotSpans.forEach((dot) => {
          dot.classList.remove("is-current");
          dot.classList.add("is-done");
        });
        const accuracyPct = Math.round((totalPoints / 15) * 100);
        badgeEl.textContent = "Selesai · 3 / 3 Soal";
        weightEl.textContent = `${accuracyPct}% akurasi poin`;
        finalPointsEl.textContent = String(totalPoints);
        summaryCopyEl.textContent =
          totalPoints >= 13
            ? "Hasil uji kilat Anda sangat kuat. Lanjutkan ke 8 Paket Tryout SKD CPNS 2026 dan Tryout Serentak Akhir Pekan dengan sinkronisasi cloud di aplikasi Karirfy iOS atau Web Workstation."
            : totalPoints >= 9
              ? "Fondasi penalaran Anda sudah solid. Latih kecepatan dan ketepatan pada 4.400+ soal HOTS lintas 42 topik beserta jadwal ulang Bank Evaluasi SRS di Karirfy."
              : "Hasil ini menjadi patokan awal yang jernih. Mulai dari 24 Modul Belajar (6 fase) dengan 24 diagram interaktif di Karirfy agar konsep dasar terbangun runtut.";
        sendLandingBeacon("mini_cat_complete", "landing_mini_cat", {
          score_points: totalPoints,
          max_points: 15,
          accuracy_pct: accuracyPct,
        });
      }
    });

    retryBtn.addEventListener("click", () => {
      currentIdx = 0;
      totalPoints = 0;
      renderMiniQuestion();
    });

    renderMiniQuestion();
  }

  // 5. Module & Track Filter
  const filterBar = document.getElementById("galleryFilters");
  const museumItems = Array.from(document.querySelectorAll("#museumGrid .museum-item"));
  if (filterBar) {
    filterBar.addEventListener("click", (event) => {
      const btn = event.target.closest("button[data-filter]");
      if (!btn) return;
      const cat = btn.getAttribute("data-filter");
      filterBar.querySelectorAll("button").forEach((button) => {
        const active = button === btn;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      museumItems.forEach((item) => {
        item.classList.toggle("is-hidden", cat !== "all" && item.getAttribute("data-cat") !== cat);
      });
    });
  }

  // 6. FAQ Accordion
  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.addEventListener("click", (event) => {
      const btn = event.target.closest(".faq-q");
      if (!btn) return;
      const open = btn.getAttribute("aria-expanded") === "false";
      faqList.querySelectorAll(".faq-q").forEach((question) => {
        const expanded = open && question === btn;
        question.setAttribute("aria-expanded", String(expanded));
        question.closest(".faq-item").classList.toggle("is-open", expanded);
        const target = document.getElementById(question.getAttribute("aria-controls"));
        if (target) target.inert = !expanded;
      });
    });
  }
})();
