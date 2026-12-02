(function () {
  "use strict";

  const ICONS = {
    tv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><polyline points="17 2 12 7 7 2"/></svg>`,
    antenna: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12 7 2"/><path d="m7 12 5-10"/><path d="m12 12 5-10"/><path d="m17 12 5-10"/><path d="M4.5 7h15"/><path d="M12 16v6"/><path d="M8 22h8"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><polygon points="10 9 16 12 10 15 10 9"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    android: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7Z"/><path d="M8 10V8a4 4 0 0 1 8 0v2"/><line x1="9" y1="3" x2="10.5" y2="5.2"/><line x1="15" y1="3" x2="13.5" y2="5.2"/><line x1="2" y1="12" x2="2" y2="16"/><line x1="22" y1="12" x2="22" y2="16"/></svg>`,
    wrench: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    gamepad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/></svg>`,
    waveform: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h2M6 8v8M10 5v14M14 9v6M18 7v10M22 12h-2"/></svg>`,
    film: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 12h20M2 8h5M2 16h5M17 8h5M17 16h5"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 16 12 10 15 10 9"/></svg>`,
    clapperboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>`,
    music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    radio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>`,
    mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`
  };

  const state = {
    filter: "all",
    query: "",
    itemMap: new Map(),
    toastTimer: null
  };

  function getIcon(name) {
    return ICONS[name] || ICONS.sparkles;
  }

  function hydrateStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const iconName = el.getAttribute("data-icon");
      el.innerHTML = getIcon(iconName);
    });
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  function renderProfileAndHero() {
    const { profile } = window.PORTAL_DATA;
    document.getElementById("brand-name").textContent = profile.brandName;
    document.getElementById("hero-tagline").textContent = profile.tagline;
    document.getElementById("profile-name").textContent = profile.ownerName;
    document.getElementById("profile-role").textContent = profile.role;
    document.getElementById("profile-bio").textContent = profile.bio;

    const statsEl = document.getElementById("hero-stats");
    statsEl.innerHTML = profile.stats
      .map(
        (s) => `
      <div class="stat-cell">
        <span class="stat-val">${s.value}</span>
        <span class="stat-unit mono">${s.unit}</span>
        <span class="stat-label">${s.label}</span>
      </div>`
      )
      .join("");

    const skillsEl = document.getElementById("profile-skills");
    skillsEl.innerHTML = profile.skills
      .map((skill) => `<span class="skill-chip">${skill}</span>`)
      .join("");

    const contactsEl = document.getElementById("profile-contacts");
    contactsEl.innerHTML = profile.contacts
      .map((c) => {
        const href = c.url === "#current" ? "#about" : c.url;
        const target = c.url.startsWith("http") ? `target="_blank" rel="noopener noreferrer"` : "";
        return `
          <a href="${href}" ${target} class="contact-item">
            <span class="icon-slot" data-icon="${c.icon}">${getIcon(c.icon)}</span>
            <div>
              <strong>${c.label}</strong>
              <span class="sub">${c.value}</span>
            </div>
          </a>`;
      })
      .join("");
  }

  function renderCategories() {
    const container = document.getElementById("categories-container");
    const { categories } = window.PORTAL_DATA;
    state.itemMap.clear();

    container.innerHTML = categories
      .map((cat) => {
        const cardsHtml = cat.items
          .map((item) => {
            state.itemMap.set(item.id, { ...item, categoryTitle: cat.title, accent: cat.accent });
            const statusClass = item.statusType === "live" ? "badge-emerald" : "badge-amber";

            return `
              <article class="demo-card hud-frame gsap-card" data-item-id="${item.id}" data-category="${cat.id}" tabindex="0">
                <div class="card-top">
                  <div class="section-heading">
                    <span class="icon-badge accent-${cat.accent}">${getIcon(item.icon)}</span>
                    <div>
                      <h3 class="card-title">${item.name}</h3>
                      <span class="card-tag">${item.tag}</span>
                    </div>
                  </div>
                  <span class="badge-chip ${statusClass} mono">${item.status}</span>
                </div>

                <p class="card-summary">${item.summary}</p>

                <div class="card-meta-row">
                  <span class="card-platform mono">${item.platform}</span>
                </div>

                <div class="card-actions">
                  <button type="button" class="btn btn-primary btn-sm" data-open-detail="${item.id}">
                    <span>${item.actionText}</span>
                  </button>
                </div>
              </article>`;
          })
          .join("");

        return `
          <section id="${cat.id}" class="category-section container" data-category="${cat.id}">
            <div class="section-header">
              <div class="section-heading">
                <span class="icon-badge accent-${cat.accent}">${getIcon(cat.icon)}</span>
                <div>
                  <span class="mono section-kicker">${cat.subtitle}</span>
                  <h2 class="section-title">${cat.title}</h2>
                </div>
              </div>
              <p class="section-desc">${cat.description}</p>
            </div>
            <div class="cards-grid">${cardsHtml}</div>
          </section>`;
      })
      .join("");
  }

  function applyFilterAndSearch() {
    const q = state.query.trim().toLowerCase();
    const sections = document.querySelectorAll(".category-section");
    let visibleCount = 0;

    sections.forEach((sec) => {
      const catId = sec.getAttribute("data-category");
      const matchesCat = state.filter === "all" || state.filter === catId;

      if (catId === "about") {
        const showAbout = matchesCat && (!q || "關於我 introduction 聯絡 技術棧".includes(q));
        sec.classList.toggle("hidden", !showAbout);
        if (showAbout) visibleCount++;
        return;
      }

      if (!matchesCat) {
        sec.classList.add("hidden");
        return;
      }

      const cards = sec.querySelectorAll(".demo-card");
      let sectionVisibleCards = 0;
      cards.forEach((card) => {
        const item = state.itemMap.get(card.getAttribute("data-item-id"));
        const haystack = [
          item.name,
          item.tag,
          item.platform,
          item.summary,
          ...(item.highlights || [])
        ]
          .join(" ")
          .toLowerCase();

        const showCard = !q || haystack.includes(q);
        card.classList.toggle("hidden", !showCard);
        if (showCard) sectionVisibleCards++;
      });

      sec.classList.toggle("hidden", sectionVisibleCards === 0);
      if (sectionVisibleCards > 0) visibleCount += sectionVisibleCards;
    });

    document.getElementById("empty-state").classList.toggle("hidden", visibleCount > 0);

    if (window.gsap) {
      const visibleCards = document.querySelectorAll(".category-section:not(.hidden) .demo-card:not(.hidden)");
      if (visibleCards.length) {
        window.gsap.fromTo(
          visibleCards,
          { y: 14, opacity: 0.25 },
          { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
    }
  }

  function openModal(item) {


    if (item.directOpen) {
        const targetUrl = item.url || "";
        if (targetUrl) {
          window.open(targetUrl, "_blank");
        } else {
          showToast("此資源沒有可用的外部連結。");
        }
        return; // Bypass modal
    }   

    const modal = document.getElementById("detail-modal");
    const dialog = modal.querySelector(".modal-dialog");
    const iconEl = document.getElementById("modal-icon");
    iconEl.className = `icon-badge accent-${item.accent || "cyan"}`;
    iconEl.innerHTML = getIcon(item.icon || "sparkles");

    document.getElementById("modal-kicker").textContent = `${item.categoryTitle} // ${item.platform}`;
    document.getElementById("modal-title").textContent = item.name;
    document.getElementById("modal-summary").textContent = item.summary;

    const highlightsEl = document.getElementById("modal-highlights");
    highlightsEl.innerHTML = (item.highlights || []).map((h) => `<li>${h}</li>`).join("");

    var targetUrl = item.url || window.location.href;

    const launchBtn = document.getElementById("modal-launch-btn");
    const launchText = document.getElementById("modal-launch-text");
    launchText.textContent = item.actionText || "前往開啟";
    if (targetUrl.startsWith("#")) {
      if (targetUrl.includes("|")) {
        const linkUrl = targetUrl.split("|");
        launchBtn.removeAttribute("target");
        launchBtn.setAttribute("href", linkUrl[0]);
        targetUrl = linkUrl[1];
      } else {
        launchBtn.removeAttribute("target");
        launchBtn.setAttribute("href", targetUrl);
      }
    } else {
      launchBtn.setAttribute("target", "_blank");
      launchBtn.setAttribute("href", targetUrl);
    }

    const copyBtn = document.getElementById("modal-copy-btn");
    copyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(targetUrl);
        showToast("已複製連結：" + targetUrl);
      } catch {
        showToast("連結：" + targetUrl);
      }
    };

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    if (window.gsap) {
      window.gsap.fromTo(
        dialog,
        { scale: 0.94, y: 16, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.28, ease: "power3.out", clearProps: "transform,opacity" }
      );
    }
  }

  function closeModal() {
    const modal = document.getElementById("detail-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function bindEvents() {
    // Filter tabs
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".filter-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        state.filter = tab.getAttribute("data-filter");
        applyFilterAndSearch();
      });
    });

    // Search
    const searchInput = document.getElementById("portal-search");
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      applyFilterAndSearch();
    });

    // Reset filter
    document.getElementById("reset-filter-btn").addEventListener("click", () => {
      state.filter = "all";
      state.query = "";
      searchInput.value = "";
      document.querySelectorAll(".filter-tab").forEach((t) => {
        const isAll = t.getAttribute("data-filter") === "all";
        t.classList.toggle("active", isAll);
        t.setAttribute("aria-selected", String(isAll));
      });
      applyFilterAndSearch();
    });

    // Quick access pills
    document.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-jump");
        const item = state.itemMap.get(id);
        if (item) openModal(item);
      });
    });

    // Card clicks & keyboard activation
    document.getElementById("categories-container").addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-detail], .demo-card");
      if (!trigger) return;
      const id = trigger.getAttribute("data-open-detail") || trigger.getAttribute("data-item-id");
      const item = state.itemMap.get(id);
      if (item) openModal(item);
    });

    document.getElementById("categories-container").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".demo-card");
        if (!card) return;
        e.preventDefault();
        const item = state.itemMap.get(card.getAttribute("data-item-id"));
        if (item) openModal(item);
      }
    });

    // Modal close handlers
    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("detail-modal").addEventListener("click", (e) => {
      if (e.target.id === "detail-modal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
    document.getElementById("modal-launch-btn").addEventListener("click", (e) => {
      const href = e.currentTarget.getAttribute("href");
      if (href && href.startsWith("#")) {
        closeModal();
      }
    });
  }

  function startClock() {
    const clockEl = document.getElementById("hud-clock");
    const update = () => {
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString("zh-TW", { hour12: false });
    };
    update();
    setInterval(update, 1000);
    document.getElementById("footer-year").textContent = String(new Date().getFullYear());
  }

  function initGsapAnimations() {
    if (!window.gsap) return;
    const { gsap } = window;

    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Hero entrance
    gsap.from(".hero-anim", {
      y: 22,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    // Ambient floating orbs
    gsap.to(".orb-cyan", {
      x: 40,
      y: 28,
      duration: 9,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    gsap.to(".orb-violet", {
      x: -36,
      y: -30,
      duration: 11,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Scroll reveals for sections & cards
    if (window.ScrollTrigger) {
      document.querySelectorAll(".category-section").forEach((section) => {
        const cards = section.querySelectorAll(".gsap-card, .gsap-reveal");
        if (!cards.length) return;
        gsap.from(cards, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 95%",
            once: true
          }
        });
      });
      window.ScrollTrigger.refresh();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateStaticIcons();
    renderProfileAndHero();
    renderCategories();
    bindEvents();
    startClock();
    initGsapAnimations();
  });
})();
