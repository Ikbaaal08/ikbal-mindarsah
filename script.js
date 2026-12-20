(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const langLabel = document.getElementById("lang-label");
  const langAlt = document.getElementById("lang-alt");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const copyBtn = document.getElementById("copy-email");
  const copyLabel = document.getElementById("copy-label");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Tema (default dark agar selaras dengan palet banner)
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  // Kamus terjemahan ID / EN
  const i18n = {
    id: {
      "nav.skills": "Keahlian",
      "nav.projects": "Pengalaman & Proyek",
      "nav.history": "Pendidikan & Magang",
      "nav.contact": "Kontak",
      "hero.status": "Tersedia untuk freelance & kolaborasi",
      "hero.value":
        "Menyatukan AI, WhatsApp Business API, aplikasi web, dan infrastruktur server produksi menjadi satu sistem otomatis yang cepat, terukur, dan minim human error.",
      "hero.ctaPrimary": "Hubungi Saya",
      "hero.ctaSecondary": "Lihat Proyek",
      "facts.focusLabel": "Fokus Utama",
      "facts.stackLabel": "Stack Produksi",
      "facts.locationLabel": "Domisili",
      "portrait.role": "AI Automation & System Integrator",
      "skills.kicker": "Keahlian",
      "skills.title": "Kompetensi Teknis",
      "skills.s1Llm": "Integrasi LLM API (Gemini, Groq / Llama)",
      "projects.kicker": "Pengalaman & Karya",
      "projects.title": "Proyek Terpilih",
      "projects.shot1": "Portal Web & Lacak Aduan",
      "projects.shot2": "Alur WhatsApp (LokaBot)",
      "projects.galleryCount": "2 gambar",
      "projects.demoBtn": "Kunjungi Demo",
      "projects.problemLabel": "Masalah",
      "projects.archLabel": "Arsitektur",
      "projects.resultLabel": "Hasil",
      "projects.p1Type": "Sistem Produksi • Layanan Publik",
      "projects.p1Title":
        "Sistem Pengaduan Kesejahteraan Sosial (Jangkau Samawa / LokaBot)",
      "projects.p1Problem":
        "Laporan warga masuk secara manual sehingga proses triase dan respons awal lambat.",
      "projects.p1Arch":
        "Integrasi WhatsApp Cloud API, orkestrasi n8n, LLM (Gemini & Groq), serta dashboard Laravel & MySQL.",
      "projects.p1Result":
        "Triase pengaduan dan respons awal berjalan otomatis 24/7 untuk Dinas Sosial Kab. Sumbawa.",
      "projects.p2Type": "Inovasi Daerah • 2026",
      "projects.p2Title": "Prototipe Inovasi Daerah Kabupaten Sumbawa Besar (2026)",
      "projects.p2Problem":
        "Alur layanan publik daerah masih terpecah di berbagai kanal tanpa integrasi terpusat.",
      "projects.p2Arch":
        "Arsitektur layanan publik terintegrasi WhatsApp dan otomasi workflow lintas instansi.",
      "projects.p2Result":
        "Dipresentasikan pada Lomba Inovasi Daerah Pemerintah Daerah Kabupaten Sumbawa Besar.",
      "projects.p3Type": "Jaringan & IoT",
      "projects.p3Title": "Simulasi Jaringan Enterprise & Monitoring IoT ESP32",
      "projects.p3Problem":
        "Kebutuhan segmentasi jaringan yang aman sekaligus pemantauan sensor lingkungan secara real-time.",
      "projects.p3Arch":
        "Topologi enterprise tiga lapis ber-firewall di Cisco Packet Tracer & ESP32 (DHT22, LDR, LCD1602, relay, buzzer) di Wokwi.",
      "projects.p3Result":
        "Simulasi lalu lintas jaringan terisolasi serta kendali aktuator otomatis berbasis pembacaan sensor.",
      "history.kicker": "Latar Belakang",
      "history.title": "Pendidikan & Magang",
      "history.eduTitle": "Riwayat Pendidikan",
      "history.utsDesc": "Mahasiswa • 2023 – Sekarang",
      "history.smaDesc": "Sekolah Menengah Atas • 2020 – 2023",
      "history.internTitle": "Pengalaman Magang",
      "history.internMeta": "PT Digital Intelegensi Nusantara • Oktober 2025 – Januari 2026",
      "history.intern1": "Pengujian fungsional dan pelacakan bug sebelum rilis",
      "history.intern2": "Perbaikan error ringan dan kolaborasi kode via GitLab",
      "history.intern3": "Konfigurasi dasar server untuk lingkungan staging dan operasional",
      "history.intern4": "Sosialisasi dan pendampingan teknis sistem di berbagai desa",
      "contact.kicker": "Kontak",
      "contact.title": "Terbuka untuk Diskusi & Kolaborasi",
      "contact.desc":
        "Butuh integrasi AI, otomasi WhatsApp & workflow, atau penyiapan server produksi? Mari diskusikan kebutuhan sistem Anda.",
      "contact.waBtn": "Chat via WhatsApp",
      "contact.copyBtn": "Salin Email",
      "contact.copied": "Email Tersalin",
      "footer.rights": "Hak cipta dilindungi.",
      "footer.top": "Kembali ke atas ↑"
    },
    en: {
      "nav.skills": "Skills",
      "nav.projects": "Experience & Projects",
      "nav.history": "Education & Internship",
      "nav.contact": "Contact",
      "hero.status": "Available for freelance & collaboration",
      "hero.value":
        "Connecting AI, WhatsApp Business API, web applications, and production server infrastructure into one automated system that is fast, measurable, and minimizes human error.",
      "hero.ctaPrimary": "Contact Me",
      "hero.ctaSecondary": "View Projects",
      "facts.focusLabel": "Core Focus",
      "facts.stackLabel": "Production Stack",
      "facts.locationLabel": "Location",
      "portrait.role": "AI Automation & System Integrator",
      "skills.kicker": "Skills",
      "skills.title": "Technical Competencies",
      "skills.s1Llm": "LLM API Integration (Gemini, Groq / Llama)",
      "projects.kicker": "Experience & Work",
      "projects.title": "Selected Projects",
      "projects.shot1": "Web Portal & Ticket Tracking",
      "projects.shot2": "WhatsApp Flow (LokaBot)",
      "projects.galleryCount": "2 images",
      "projects.demoBtn": "Visit Demo",
      "projects.problemLabel": "Problem",
      "projects.archLabel": "Architecture",
      "projects.resultLabel": "Outcome",
      "projects.p1Type": "Production System • Public Service",
      "projects.p1Title":
        "Social Welfare Complaint System (Jangkau Samawa / LokaBot)",
      "projects.p1Problem":
        "Citizen reports arrived manually, causing slow triage and delayed initial responses.",
      "projects.p1Arch":
        "WhatsApp Cloud API integration, n8n orchestration, LLMs (Gemini & Groq), and a Laravel + MySQL dashboard.",
      "projects.p1Result":
        "Automated 24/7 complaint triage and initial responses for Dinas Sosial Kabupaten Sumbawa.",
      "projects.p2Type": "Regional Innovation • 2026",
      "projects.p2Title": "Sumbawa Besar Regional Innovation Prototype (2026)",
      "projects.p2Problem":
        "Public service workflows were fragmented across disconnected channels without central integration.",
      "projects.p2Arch":
        "WhatsApp-integrated public service architecture with cross-agency workflow automation.",
      "projects.p2Result":
        "Presented at the Sumbawa Besar Regional Government Innovation Competition.",
      "projects.p3Type": "Networking & IoT",
      "projects.p3Title": "Enterprise Network Simulation & ESP32 IoT Monitoring",
      "projects.p3Problem":
        "Needed secure network segmentation alongside real-time environmental sensor monitoring.",
      "projects.p3Arch":
        "Three-tier enterprise topology with layered firewalls in Cisco Packet Tracer & ESP32 (DHT22, LDR, LCD1602, relay, buzzer) in Wokwi.",
      "projects.p3Result":
        "Isolated network traffic simulation with automated actuator control driven by sensor readings.",
      "history.kicker": "Background",
      "history.title": "Education & Internship",
      "history.eduTitle": "Education",
      "history.utsDesc": "Undergraduate Student • 2023 – Present",
      "history.smaDesc": "Senior High School • 2020 – 2023",
      "history.internTitle": "Internship Experience",
      "history.internMeta": "PT Digital Intelegensi Nusantara • October 2025 – January 2026",
      "history.intern1": "Functional testing and pre-release bug tracking",
      "history.intern2": "Minor bug fixes and repository collaboration via GitLab",
      "history.intern3": "Basic server setup for staging and production operations",
      "history.intern4": "System outreach and technical onboarding across local villages",
      "contact.kicker": "Contact",
      "contact.title": "Open for Discussion & Collaboration",
      "contact.desc":
        "Need AI integration, WhatsApp & workflow automation, or production server provisioning? Let's discuss your system needs.",
      "contact.waBtn": "Chat via WhatsApp",
      "contact.copyBtn": "Copy Email",
      "contact.copied": "Email Copied",
      "footer.rights": "All rights reserved.",
      "footer.top": "Back to top ↑"
    }
  };

  let currentLang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "id";

  function applyLanguage(lang) {
    currentLang = lang;
    root.setAttribute("lang", lang);
    const dict = i18n[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    if (langLabel && langAlt) {
      langLabel.textContent = lang === "id" ? "ID" : "EN";
      langAlt.textContent = lang === "id" ? "EN" : "ID";
    }
  }

  applyLanguage(currentLang);

  langToggle?.addEventListener("click", () => {
    const nextLang = currentLang === "id" ? "en" : "id";
    localStorage.setItem("portfolio-lang", nextLang);
    applyLanguage(nextLang);
  });

  // Menu mobile
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks?.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Salin email ke clipboard
  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-email");
    if (!email || !copyLabel) return;

    try {
      await navigator.clipboard.writeText(email);
      copyLabel.textContent = i18n[currentLang]["contact.copied"];
    } catch {
      copyLabel.textContent = "Error";
    }

    setTimeout(() => {
      copyLabel.textContent = i18n[currentLang]["contact.copyBtn"];
    }, 1800);
  });

  // Galeri lightbox proyek
  const galleryItems = [
    {
      src: "assets/jks.png",
      alt: "Tampilan Portal Web Jangkau Samawa Dinas Sosial Kabupaten Sumbawa",
      captionKey: "projects.shot1"
    },
    {
      src: "assets/jks2.png",
      alt: "Alur 3 Langkah Lapor via WhatsApp LokaBot Dinsos Sumbawa",
      captionKey: "projects.shot2"
    }
  ];

  const lightbox = document.getElementById("project-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxThumbs = document.getElementById("lightbox-thumbs");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let activeIndex = 0;

  function renderLightbox(index) {
    if (!lightbox || !lightboxImg || !lightboxCaption || !lightboxCounter) return;
    activeIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = i18n[currentLang][item.captionKey] || "";
    lightboxCounter.textContent = `${activeIndex + 1} / ${galleryItems.length}`;

    lightboxThumbs?.querySelectorAll(".lightbox-thumb").forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === activeIndex);
    });
  }

  function openLightbox(startIndex = 0) {
    if (!lightbox) return;
    if (lightboxThumbs && lightboxThumbs.children.length === 0) {
      galleryItems.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lightbox-thumb";
        btn.setAttribute("aria-label", `Gambar ${idx + 1}`);
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt;
        btn.appendChild(img);
        btn.addEventListener("click", () => renderLightbox(idx));
        lightboxThumbs.appendChild(btn);
      });
    }
    renderLightbox(startIndex);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-gallery-open]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const idx = Number(trigger.getAttribute("data-gallery-open")) || 0;
      openLightbox(idx);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });
  lightboxPrev?.addEventListener("click", () => renderLightbox(activeIndex - 1));
  lightboxNext?.addEventListener("click", () => renderLightbox(activeIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightbox(activeIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(activeIndex + 1);
  });

  // Animasi muncul saat scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
