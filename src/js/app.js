(() => {
  const data = window.PortfolioData || {};
  const projects = data.projects || [];
  const profile = data.profile || {};
  const educationItems = data.educationItems || [];
  const experienceItems = data.experienceItems || [];
  const skillGroups = data.skillGroups || [];
  const translations = data.translations || { en: {}, ar: {} };

  const preferenceKey = "yousef-portfolio-preferences";
  const palettes = ["#4c8dff", "#8a65e8", "#32b99a", "#ec812a", "#d84d83"];
  const fontChoices = ["Cairo", "Noto Sans Arabic", "Tajawal", "DM Sans"];
  const initialPreferences = { theme: "dark", color: "#32b99a", font: "DM Sans", language: "en" };
  let preferences = readPreferences();
  let t = (key) => translations[preferences.language]?.[key] ?? translations.en[key] ?? key;

  function readPreferences() {
    try {
      const saved = JSON.parse(localStorage.getItem(preferenceKey) || "{}");
      const params = new URLSearchParams(window.location.search);
      const paramTheme = params.get("theme");
      const paramLang = params.get("lang");
      const theme = paramTheme === "light" || paramTheme === "dark" ? paramTheme : saved.theme;
      const language = paramLang === "ar" || paramLang === "en" ? paramLang : saved.language;
      return {
        theme: theme === "light" ? "light" : "dark",
        color: palettes.includes(saved.color) ? saved.color : initialPreferences.color,
        font: fontChoices.includes(saved.font) ? saved.font : initialPreferences.font,
        language: language === "ar" ? "ar" : "en",
      };
    } catch {
      return { ...initialPreferences };
    }
  }

  function savePreferences() {
    try {
      localStorage.setItem(preferenceKey, JSON.stringify(preferences));
    } catch {
      /* Preferences still apply for this visit. */
    }
  }

  function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
  }

  function escapeAttribute(value = "") {
    return escapeHtml(value);
  }

  function socialIcon(label) {
    const icons = {
      GitHub:
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>',
      LinkedIn:
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>',
      WhatsApp:
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.49L4 20l1.11-4.32A8.5 8.5 0 1 1 21 11.5Z"/></svg>',
    };
    return icons[label] || "";
  }

  const externalLink = (url, label, className = "", icon = "") => {
    if (!url) return "";
    return `<a${className ? ` class="${className}"` : ""} href="${escapeAttribute(url)}" target="_blank" rel="noopener noreferrer">${icon}${escapeHtml(label)} <span class="link-arrow" aria-hidden="true">↗</span></a>`;
  };

  const contactAction = (url, label, className = "button button-quiet") => {
    if (!url) return "";
    return `<a class="${className}" href="${escapeAttribute(url)}">${escapeHtml(label)}</a>`;
  };

  function renderEducation() {
    const isArabic = preferences.language === "ar";
    document.querySelector("#education-timeline").innerHTML = educationItems
      .map(
        (item) => `
      <article class="timeline-item">
        <span class="timeline-node" aria-hidden="true"></span>
        <div class="timeline-card">
          <div class="timeline-meta">
            <span class="timeline-type">${escapeHtml(isArabic ? item.typeAr : item.type)}</span>
            <span class="timeline-status">${escapeHtml(isArabic ? item.statusAr : item.status)}</span>
          </div>
          <h3>${escapeHtml(isArabic ? item.institutionAr : item.institution)} — ${escapeHtml(isArabic ? item.programAr : item.program)}</h3>
          <p>${escapeHtml(isArabic ? item.summaryAr : item.summary)}</p>
        </div>
      </article>`
      )
      .join("");
  }

  function renderExperience() {
    const isArabic = preferences.language === "ar";
    document.querySelector("#experience-grid").innerHTML = experienceItems
      .map((item) => {
        const highlights = (isArabic ? item.highlightsAr : item.highlights) ?? [];
        return `
        <article class="experience-card">
          <span class="experience-context">${escapeHtml(isArabic ? item.contextAr : item.context)}</span>
          <h3>${escapeHtml(isArabic ? item.roleAr : item.role)}</h3>
          <p class="experience-summary">${escapeHtml(isArabic ? item.summaryAr : item.summary)}</p>
          ${highlights.length ? `<ul class="experience-list">${highlights.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>` : ""}
        </article>`;
      })
      .join("");
  }

  function renderSkills() {
    const isArabic = preferences.language === "ar";
    document.querySelector("#skills-grid").innerHTML = skillGroups
      .map(
        (group) => `
      <article class="skill-group">
        <div class="skill-group-head">
          <span class="skill-symbol" aria-hidden="true">${escapeHtml(group.symbol || "•")}</span>
          <div>
            <h3>${escapeHtml(isArabic ? group.titleAr : group.title)}</h3>
            <p>${escapeHtml(isArabic ? group.descriptionAr : group.description)}</p>
          </div>
        </div>
        <div class="skill-list">
          ${group.skills
            .map((skill) => {
              const name = isArabic ? skill.nameAr : skill.name;
              const note = isArabic ? skill.noteAr : skill.note;
              return `<span class="skill-chip${note ? " is-noted" : ""}"><span>${escapeHtml(name)}</span>${note ? `<small>${escapeHtml(note)}</small>` : ""}</span>`;
            })
            .join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderProjectCard(project) {
    const isArabic = preferences.language === "ar";
    const technologies = (project.technologies ?? []).filter(Boolean);
    const features = ((isArabic ? project.featuresAr : project.features) ?? []).filter(Boolean);
    const links = [
      project.liveUrl ? externalLink(project.liveUrl, t("liveDemo"), "project-link-primary") : "",
      project.githubUrl ? externalLink(project.githubUrl, t("github")) : "",
    ]
      .filter(Boolean)
      .join("");
    const fallbackLinks = links;
    const imageAlt = isArabic ? project.imageAltAr || project.imageAlt : project.imageAlt;
    const imgStyle = project.imagePosition ? ` style="object-position: ${escapeAttribute(project.imagePosition)}"` : "";
    const hasImage = Boolean(project.image);
    const imageBlock = hasImage
      ? `<div class="project-image"><img src="${escapeAttribute(project.image)}" alt="${escapeAttribute(imageAlt || `${project.title} project screenshot`)}" loading="lazy" decoding="async"${imgStyle} /></div>`
      : "";

    const category = isArabic ? project.categoryAr || project.category : project.category;
    const description = isArabic ? project.descriptionAr || project.description : project.description;

    const cardClasses = [
      "project-card",
      project.featured ? "project-card-featured" : "",
      !hasImage ? "project-card-textonly" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return `
    <article class="${cardClasses}">
      ${imageBlock}
      <div class="project-card-body">
        <div class="project-meta">
          <span>${escapeHtml(category || t("project"))}</span>
          ${project.featured ? `<span class="featured-label">${escapeHtml(t("featured"))}</span>` : ""}
        </div>
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-description">${escapeHtml(description || t("project"))}</p>
        ${features.length ? `<ul class="project-features" aria-label="${escapeAttribute(t("featuresLabel"))}">${features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>` : ""}
        ${technologies.length ? `<div class="project-tags" aria-label="${escapeAttribute(t("technologies"))}">${technologies.map((technology) => `<span>${escapeHtml(technology)}</span>`).join("")}</div>` : ""}
        <div class="project-links">${fallbackLinks}</div>
      </div>
    </article>`;
  }

  function renderProjects() {
    const container = document.querySelector("#project-grid");
    const featured = projects.filter((project) => project.featured);
    const visualRegular = projects.filter((project) => !project.featured && project.image);
    const textRegular = projects.filter((project) => !project.featured && !project.image);

    const featuredMarkup = featured.length
      ? `<div class="project-featured-row">${featured.map(renderProjectCard).join("")}</div>`
      : "";
    const visualMarkup = visualRegular.length
      ? `<div class="project-grid">${visualRegular.map(renderProjectCard).join("")}</div>`
      : "";
    const textMarkup = textRegular.length
      ? `<div class="project-grid project-grid-compact${textRegular.length === 1 ? " is-single" : ""}">${textRegular.map(renderProjectCard).join("")}</div>`
      : "";

    container.innerHTML = `${featuredMarkup}${visualMarkup}${textMarkup}`;
  }

  function renderSocialLinks() {
    const socialLinks = profile.socialLinks ?? [];
    const labelKeys = {
      GitHub: "socialGithub",
      LinkedIn: "socialLinkedIn",
    };
    const heroLinks = socialLinks
      .map(({ label, url }) => externalLink(url, t(labelKeys[label] || label), "social-pill", socialIcon(label)))
      .filter(Boolean)
      .join("");
    document.querySelector("#hero-social").innerHTML = heroLinks;

    const actions = [
      contactAction(profile.email ? `mailto:${profile.email}` : "", t("contactEmail"), "button button-primary"),
      contactAction(profile.phoneHref ? `tel:${profile.phoneHref}` : "", t("contactPhone")),
      externalLink(profile.linkedin, t("socialLinkedIn"), "button button-quiet", socialIcon("LinkedIn")),
      externalLink(profile.github, t("socialGithub"), "button button-quiet", socialIcon("GitHub")),
      externalLink(profile.whatsapp, t("messageWhatsApp"), "button button-quiet", socialIcon("WhatsApp")),
    ]
      .filter(Boolean)
      .join("");
    document.querySelector("#contact-actions").innerHTML = actions;
  }

  function applyPalette(color) {
    const normalized = color.replace("#", "");
    const rgb = [0, 2, 4].map((offset) => parseInt(normalized.slice(offset, offset + 2), 16)).join(",");
    document.documentElement.style.setProperty("--cyan", color);
    document.documentElement.style.setProperty("--accent-rgb", rgb);
    document.querySelectorAll(".color-option").forEach((button) => {
      button.style.setProperty("--swatch", button.dataset.color);
      const selected = button.dataset.color.toLowerCase() === color.toLowerCase();
      button.setAttribute("aria-pressed", String(selected));
      const label = t(button.dataset.colorName);
      button.setAttribute("aria-label", label);
      button.title = label;
    });
  }

  function applyFont(font) {
    const safeFont = fontChoices.includes(font) ? font : initialPreferences.font;
    const fontStack = `"${safeFont}", sans-serif`;
    document.documentElement.style.setProperty("--font-body", fontStack);
    document.documentElement.style.setProperty("--font-display", safeFont === "DM Sans" ? '"Manrope", "DM Sans", sans-serif' : fontStack);
    document.documentElement.style.setProperty("--font-arabic", safeFont === "DM Sans" ? '"Cairo", "Noto Sans Arabic", sans-serif' : fontStack);
    document.querySelector(".font-select").value = safeFont;
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll("[data-theme-choice]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
    });
    document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f4f6fa" : "#0b1018";
  }

  function applyLanguage(language) {
    preferences.language = language === "ar" ? "ar" : "en";
    t = (key) => translations[preferences.language]?.[key] ?? translations.en[key] ?? key;
    const isArabic = preferences.language === "ar";
    document.documentElement.lang = preferences.language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      element.innerHTML = t(element.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      element.setAttribute("alt", t(element.dataset.i18nAlt));
    });
    document.querySelectorAll("[data-language-choice]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.languageChoice === preferences.language));
    });

    document.title = isArabic ? "يوسف أحمد — مطور ويب متكامل مبتدئ" : "Yousef Ahmed — Junior Full-Stack Developer";
    const description = isArabic
      ? "يوسف أحمد مطور ويب متكامل مبتدئ متخصص في PHP وLaravel."
      : "Yousef Ahmed is a junior full-stack developer specializing in PHP and Laravel.";
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[property="og:locale"]').content = isArabic ? "ar_EG" : "en_US";

    renderEducation();
    renderExperience();
    renderSkills();
    renderProjects();
    renderSocialLinks();
  }

  function setupSettings() {
    const dialog = document.querySelector(".settings-dialog");
    const opener = document.querySelector(".settings-trigger");
    const closeButton = document.querySelector(".settings-close");
    opener.addEventListener("click", () => {
      dialog.showModal();
      closeButton.focus();
    });
    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
          dialog.close();
        }
      }
    });
    dialog.addEventListener("close", () => opener.focus());
    document.querySelectorAll("[data-theme-choice]").forEach((button) =>
      button.addEventListener("click", () => {
        preferences.theme = button.dataset.themeChoice;
        applyTheme(preferences.theme);
        savePreferences();
      })
    );
    document.querySelectorAll(".color-option").forEach((button) =>
      button.addEventListener("click", () => {
        preferences.color = button.dataset.color;
        applyPalette(preferences.color);
        savePreferences();
      })
    );
    document.querySelector(".font-select").addEventListener("change", (event) => {
      preferences.font = event.target.value;
      applyFont(preferences.font);
      savePreferences();
    });
    document.querySelectorAll("[data-language-choice]").forEach((button) =>
      button.addEventListener("click", () => {
        applyLanguage(button.dataset.languageChoice);
        savePreferences();
      })
    );
  }

  function setupNavigation() {
    const header = document.querySelector(".site-header");
    const menu = document.querySelector(".menu-toggle");
    const links = document.querySelector(".nav-links");
    const navAnchors = [...links.querySelectorAll('a[href^="#"]')];
    const closeMenu = () => {
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", t("openMenu"));
      links.classList.remove("is-open");
    };

    menu.addEventListener("click", () => {
      const expanded = menu.getAttribute("aria-expanded") === "true";
      menu.setAttribute("aria-expanded", String(!expanded));
      menu.setAttribute("aria-label", expanded ? t("openMenu") : t("closeMenu"));
      links.classList.toggle("is-open", !expanded);
    });
    navAnchors.forEach((anchor) => anchor.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    const sections = navAnchors.map((anchor) => document.querySelector(anchor.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navAnchors.forEach((anchor) => {
              if (anchor.getAttribute("href") === `#${entry.target.id}`) anchor.setAttribute("aria-current", "location");
              else anchor.removeAttribute("aria-current");
            });
          });
        },
        { rootMargin: "-25% 0px -65% 0px" }
      );
      sections.forEach((section) => observer.observe(section));
    }

    const progress = document.querySelector(".scroll-progress");
    let ticking = false;
    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", updateScroll);
    updateScroll();
  }

  applyPalette(preferences.color);
  applyFont(preferences.font);
  applyTheme(preferences.theme);
  applyLanguage(preferences.language);
  setupSettings();
  setupNavigation();
})();
