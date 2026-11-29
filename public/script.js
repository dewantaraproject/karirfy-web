/* ==========================================================================
   KARIRFY WEB - Hero Parallax, Floating Nav, Launch Promo, Mini-CAT & FAQ
   ========================================================================== */

(function () {
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  // 2. Scroll Reveal Observer
  const reveals = document.querySelectorAll(".reveal");
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 3. Auto-Expiring Launch Open Week Promo Strip (ends 2026-12-05T23:59:59+07:00)
  const promoStrip = document.getElementById("launchPromoStrip");
  const promoCountdown = document.getElementById("launchPromoCountdown");
  const LAUNCH_START_MS = Date.parse("2026-11-28T00:00:00+07:00");
  const LAUNCH_END_MS = Date.parse("2026-12-05T23:59:59+07:00");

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

  // 4. Interactive Mini-CAT 3 Contoh Soal (TWK, TIU, TKP 1-5)
  const MINI_QUESTIONS = [
    {
      badge: "TWK · Penalaran Konstitusi",
      weightLabel: "Benar = 5 poin",
      weighted: false,
      prompt:
        "Sebuah pemerintah daerah menerbitkan peraturan yang membatasi akses layanan kesehatan dasar hanya bagi warga ber-KTP daerah tersebut, meski layanan didanai program jaminan nasional. Berdasarkan UUD NRI Tahun 1945, prinsip konstitusional yang paling utama dilanggar adalah:",
      options: [
        { id: "a", text: "Asas desentralisasi fiskal dan kemandirian pendapatan asli daerah.", score: 0 },
        { id: "b", text: "Persamaan hak warga negara atas pelayanan kesehatan dan larangan perlakuan diskriminatif (Pasal 28H dan 28I).", score: 5 },
        { id: "c", text: "Kewenangan pemerintah pusat dalam menentukan tarif layanan rumah sakit swasta.", score: 0 },
        { id: "d", text: "Kewajiban setiap warga negara mengikuti sistem pertahanan semesta.", score: 0 },
        { id: "e", text: "Prinsip kebebasan berserikat dan menyampaikan pendapat di muka umum.", score: 0 },
      ],
      correctId: "b",
      discussion:
        "Pasal 28H ayat (1) UUD 1945 menjamin hak setiap orang memperoleh pelayanan kesehatan, sedangkan Pasal 28I ayat (2) melarang perlakuan diskriminatif atas dasar apa pun. Kebijakan daerah tidak boleh bertentangan dengan jaminan hak konstitusional warga negara.",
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
        { id: "c", text: "4 jam", score: 5 },
        { id: "d", text: "4 jam 30 menit", score: 0 },
        { id: "e", text: "5 jam", score: 0 },
      ],
      correctId: "c",
      discussion:
        "Laju 1 orang = 540 / (6 x 3) = 30 berkas/jam. Sisa tim = 6 - 2 = 4 orang, sehingga laju gabungan = 4 x 30 = 120 berkas/jam. Untuk 480 berkas dibutuhkan 480 / 120 = 4 jam.",
    },
    {
      badge: "TKP · Pelayanan Publik (Skor 1-5)",
      weightLabel: "Skala bobot 1-5 poin",
      weighted: true,
      prompt:
        "Menjelang penutupan loket layanan publik pukul 15.00 WIB, seorang warga lanjut usia datang membawa dokumen yang kurang satu lembar fotokopi dan tampak kebingungan menggunakan aplikasi antrean daring. Sikap paling tepat Anda sebagai petugas adalah:",
      options: [
        { id: "a", text: "Meminta warga pulang dan kembali besok pagi setelah seluruh berkas lengkap.", score: 1 },
        { id: "b", text: "Menjelaskan persyaratan yang kurang secara singkat lalu menutup loket tepat waktu.", score: 2 },
        { id: "c", text: "Mengarahkan warga mencari tempat fotokopi di luar kantor tanpa penjelasan lanjutan.", score: 3 },
        { id: "d", text: "Membantu mengecek kelengkapan berkas dan memberi nomor prioritas untuk kunjungan berikutnya.", score: 4 },
        { id: "e", text: "Membantu warga mengoperasikan aplikasi dengan sabar, memverifikasi berkas yang sudah ada, serta memfasilitasi pemenuhan kekurangan sesuai prosedur layanan prioritas lansia.", score: 5 },
      ],
      correctId: "e",
      discussion:
        "Penilaian TKP Pelayanan Publik mengutamakan sikap proaktif dan ramah kepada kelompok rentan atau lansia sambil tetap mengikuti prosedur. Opsi E meraih skor penuh 5 poin karena memberi bantuan langsung tanpa melanggar ketentuan verifikasi.",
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
        badgeEl.textContent = "Selesai · 3 / 3 Soal";
        weightEl.textContent = `${Math.round((totalPoints / 15) * 100)}% akurasi poin`;
        finalPointsEl.textContent = String(totalPoints);
        summaryCopyEl.textContent =
          totalPoints >= 13
            ? "Hasil latihan singkat Anda sangat baik. Lanjutkan ke 47+ paket simulasi CAT dan Tryout Akhir Pekan di aplikasi Karirfy iOS atau Web Workstation."
            : totalPoints >= 9
              ? "Dasar pemahaman Anda sudah cukup kuat. Anda dapat melatih kecepatan dan ketepatan pada 3.260+ soal lintas 39 topik beserta Bank Evaluasi SRS di Karirfy."
              : "Hasil ini bisa jadi patokan awal untuk melihat topik yang perlu dipelajari lebih dulu. Mulai dari Kurikulum 4 Fase di Karirfy agar urutan belajarnya lebih jelas.";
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
