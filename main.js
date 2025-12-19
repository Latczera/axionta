import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_BASE = "https://wa.me/5515998400457";
const WHATSAPP_DEFAULT_MESSAGE =
  "Olá, vim pelo site da Axionta e gostaria de mais informações.";

const I18N = {
  pt: {
    "nav.experience": "Experiência",
    "nav.structure": "Estrutura",
    "nav.evolution": "Evolução",
    "nav.contact": "Falar com Axionta",
    "hero.eyebrow": "Site como vitrine. Experiência como prova.",
    "hero.subtitle":
      "A Axionta desenha, desenvolve e orquestra experiências digitais que unem estética, performance e estratégia para marcas que não aceitam o óbvio — e precisam de um site tão sério quanto o trabalho que fazem.",
    "section.experience": "Experiência Axionta",
    "section.structure": "Estrutura digital",
    "section.services": "Formas de trabalhar",
    "section.evolution": "Site vivo",
    "section.investment": "Investimento",
    "contact.title":
      "Quer um site que defenda o seu nível?",
    "contact.subtitle":
      "Conte em poucas linhas o cenário atual da sua marca e para onde você quer levar sua presença digital. A partir disso, respondemos com possibilidades claras de estrutura, prazos e investimento.",
    "contact.sendScenario": "Enviar cenário para a Axionta",
    "structure.cta": "Explorar possibilidades para sua marca",
  },
  en: {
    "nav.experience": "Experience",
    "nav.structure": "Structure",
    "nav.evolution": "Evolution",
    "nav.contact": "Talk to Axionta",
    "hero.eyebrow": "Website as a showroom. Experience as proof.",
    "hero.subtitle":
      "Axionta designs, develops and orchestrates digital experiences that connect aesthetics, performance and strategy for brands that do not accept the obvious — and need a website as serious as the work they do.",
    "section.experience": "Axionta Experience",
    "section.structure": "Digital Structure",
    "section.services": "Ways of working",
    "section.evolution": "Living site",
    "section.investment": "Investment",
    "contact.title":
      "Want a website that defends your level?",
    "contact.subtitle":
      "In a few lines, share your current context and where you want to take your digital presence. From there, we reply with clear options for structure, timing and investment.",
    "contact.sendScenario": "Send scenario to Axionta",
    "structure.cta": "Explore possibilities for your brand",
  },
};

// Smooth-ish scroll enhancements are kept light for mobile.

/* Scroll-to buttons */

document.querySelectorAll(".js-scroll-to").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-target");
    const el = id && document.querySelector(id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offset = window.scrollY + rect.top - 80; // header offset
    window.scrollTo({ top: offset, behavior: "smooth" });
  });
});

/* Reveal animations via IntersectionObserver */

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        io.unobserve(entry.target);
      }
    });
  },
  {
    rootMargin: "0px 0px -20% 0px",
    threshold: 0.2,
  }
);

document.querySelectorAll(".reveal-line, .reveal-block").forEach((el) => io.observe(el));

/* GSAP: hero underline + general section entrance */

const heroUnderline = document.querySelector(".hero-underline");
if (heroUnderline) {
  gsap.to(heroUnderline, {
    scaleX: 1,
    duration: 0.8,
    ease: "power3.out",
    delay: 0.4,
  });
}

/* Parallax elements */

function setupParallax() {
  document.querySelectorAll("[data-parallax]").forEach((el) => {
    const speed = parseFloat(el.getAttribute("data-speed") || "0.5");
    gsap.fromTo(
      el,
      { yPercent: speed * 10 },
      {
        yPercent: -speed * 10,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });
}

/* Horizontal story track linked to scroll */

function setupStoryTrack() {
  const track = document.querySelector("[data-horizontal-track]");
  const progressBar = document.querySelector("[data-story-progress]");
  if (!track) return;

  const cards = track.querySelectorAll(".story-card");
  if (!cards.length) return;

  const totalWidth = [...cards].reduce(
    (acc, card) => acc + card.getBoundingClientRect().width,
    0
  );

  const maxTranslate = totalWidth - track.clientWidth;
  if (maxTranslate <= 0) return;

  gsap.to(track, {
    x: () => -maxTranslate,
    ease: "none",
    scrollTrigger: {
      trigger: track,
      start: "top center",
      end: "bottom center",
      scrub: true,
      onUpdate: (self) => {
        if (progressBar) {
          progressBar.style.transform = `scaleX(${0.25 + self.progress * 0.75})`;
        }
      },
    },
  });
}

/* Tabs for Estrutura (Agora / Evolução) */

function setupStructureTabs() {
  const container = document.querySelector(".structure-panel");
  if (!container) return;

  const tabs = container.querySelectorAll(".switch-tab");
  const indicator = container.querySelector(".switch-indicator");
  const panels = container.querySelectorAll("[data-mode-panel]");

  if (!tabs.length || !indicator) return;

  function activate(mode) {
    tabs.forEach((t, idx) => {
      const active = t.dataset.mode === mode;
      t.classList.toggle("is-active", active);
      if (active) {
        indicator.style.transform = `translateX(${idx * 100}%)`;
      }
    });

    panels.forEach((p) => {
      p.classList.toggle("is-active", p.dataset.modePanel === mode);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activate(tab.dataset.mode);
    });
  });

  // Initial position
  requestAnimationFrame(() => activate("now"));
}

/* Services focus toggle (olhar de decisor / time interno) */

function setupServiceFocus() {
  const tags = document.querySelectorAll(".services-tag");
  const lists = document.querySelectorAll(".service-points li");

  if (!tags.length || !lists.length) return;

  function applyFocus(focus) {
    tags.forEach((tag) => {
      tag.classList.toggle("is-active", tag.dataset.serviceFocus === focus);
    });
    lists.forEach((item) => {
      const target = item.getAttribute("data-focus");
      item.style.opacity = !target || target === focus ? "1" : "0.45";
    });
  }

  tags.forEach((tag) => {
    tag.addEventListener("click", () => {
      const focus = tag.getAttribute("data-service-focus") || "decisor";
      applyFocus(focus);
    });
  });

  applyFocus("decisor");
}

/* Simple tilt effect for cards on desktop */

function setupTiltCards() {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  document.querySelectorAll("[data-tilt]").forEach((card) => {
    const strength = 8;
    card.style.transformStyle = "preserve-3d";

    const handleMove = (ev) => {
      const rect = card.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const rx = ((y - rect.height / 2) / rect.height) * -strength;
      const ry = ((x - rect.width / 2) / rect.width) * strength;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    };

    const reset = () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)";
    };

    card.addEventListener("mousemove", handleMove);
    card.addEventListener("mouseleave", reset);
  });
}

/* Pin behaviour for selected columns */

function setupPinnedBlocks() {
  const pinned = document.querySelectorAll("[data-pin]");
  if (!pinned.length) return;

  pinned.forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: "top top+=120",
      end: "bottom bottom-=120",
      pin: true,
      pinSpacing: false,
    });
  });
}

/* Custom cursor ring (desktop only) */

function setupCursorRing() {
  const ring = document.querySelector(".cursor-ring");
  if (!ring) return;
  if (window.matchMedia("(pointer: coarse)").matches) {
    ring.style.display = "none";
    return;
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  const render = () => {
    const lerpFactor = 0.18;
    ringX += (mouseX - ringX) * lerpFactor;
    ringY += (mouseY - ringY) * lerpFactor;
    ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
    requestAnimationFrame(render);
  };
  render();

  window.addEventListener("mousemove", (ev) => {
    mouseX = ev.clientX;
    mouseY = ev.clientY;
    ring.style.opacity = "1";
  });

  document.querySelectorAll("button, a, input, textarea").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("cursor-ring--active"));
    el.addEventListener("mouseleave", () => ring.classList.remove("cursor-ring--active"));
  });
}

/* Contact form: prevent default + micro-feedback */

function setupFormFeedback() {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = (form.querySelector("#nome")?.value || "").trim();
    const empresa = (form.querySelector("#empresa")?.value || "").trim();
    const email = (form.querySelector("#email")?.value || "").trim();
    const contexto = (form.querySelector("#contexto")?.value || "").trim();

    const message = [
      `Olá, me chamo ${nome || "[Nome não informado]"}.`,
      `Empresa: ${empresa || "[Empresa não informada]"}.`,
      `E-mail: ${email || "[E-mail não informado]"}.`,
      `Contexto: ${contexto || "[Contexto não informado]"}.`,
      "Vim pelo site da Axionta."
    ].join("\n");

    const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;

    const btn = form.querySelector("button[type='submit']");
    if (btn) {
      btn.disabled = true;
    }

    window.location.href = url;
  });
}

/* Plan contact shortcuts (valores / planos) -> WhatsApp */

function setupPlanMail() {
  const triggers = document.querySelectorAll(".js-plan-mail");
  if (!triggers.length) return;

  triggers.forEach((el) => {
    el.addEventListener("click", () => {
      const plan = el.getAttribute("data-plan") || "Essencial";
      const text = `Olá, vim pelo site da Axionta e gostaria de mais informações.%0A%0APlano de interesse: ${encodeURIComponent(
        plan
      )}`;
      const url = `${WHATSAPP_BASE}?text=${text}`;
      window.location.href = url;
    });
  });
}

/* WhatsApp CTAs (generic contact buttons) */

function setupWhatsAppCTAs() {
  const triggers = document.querySelectorAll(".js-whatsapp-cta");
  if (!triggers.length) return;

  const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MESSAGE
  )}`;

  triggers.forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = url;
    });
  });
}

/* Language switcher */

function applyLanguage(lang) {
  const dict = I18N[lang];
  if (!dict) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = dict[key];
    if (!value) return;

    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.setAttribute("placeholder", value);
    } else {
      el.textContent = value;
    }
  });
}

function setupLanguageSwitcher() {
  const buttons = document.querySelectorAll(".lang-btn");
  if (!buttons.length) return;

  const stored = localStorage.getItem("axionta-lang") || "pt";
  let currentLang = stored in I18N ? stored : "pt";

  const setLang = (lang) => {
    currentLang = lang;
    localStorage.setItem("axionta-lang", lang);
    applyLanguage(lang);
    buttons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang || "pt";
      if (lang === currentLang) return;
      setLang(lang);
    });
  });

  setLang(currentLang);
}

/* Theme switcher */

function setupThemeSwitcher() {
  const toggle = document.querySelector(".theme-toggle");
  if (!toggle) return;

  const themes = ["dark", "warm", "ink"];
  const stored = localStorage.getItem("axionta-theme");
  let current = themes.includes(stored) ? stored : "dark";

  const applyTheme = (theme) => {
    current = theme;
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "" : theme);
    if (theme === "dark") {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem("axionta-theme", theme);
  };

  toggle.addEventListener("click", () => {
    const idx = themes.indexOf(current);
    const next = themes[(idx + 1) % themes.length];
    applyTheme(next);
  });

  applyTheme(current);
}

/* Init */

window.addEventListener("load", () => {
  setupParallax();
  setupStoryTrack();
  setupStructureTabs();
  setupServiceFocus();
  setupTiltCards();
  setupPinnedBlocks();
  setupCursorRing();
  setupFormFeedback();
  setupPlanMail();
  setupWhatsAppCTAs();
  setupLanguageSwitcher();
  setupThemeSwitcher();
});

