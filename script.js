const PROJECT_DETAILS = {
  "sih-2025": {
    tag: "Hackathon Campaign · 2025",
    title: "Smart India Hackathon (SIH) 2025",
    image: "assets/campaign-sih.jpg",
    summary:
      "End-to-end visual campaign and event coverage for NSIIC's Smart India Hackathon 2025 cycle, guiding student teams from problem statement launch through internal screening.",
    highlights: [
      "Designed the 'Are You Ready to Be the Next Innovator?' recruitment creative highlighting top-50 team nomination.",
      "Integrated dual QR codes for problem statements and internal registration.",
      "Produced live Day 1 Internal SIH recap collages showcasing mentoring, judging panels, and student teams."
    ]
  },
  "startup-summit": {
    tag: "Summit & Startups · 2026",
    title: "Rajasthan Startup Summit Weekend 2026",
    image: "assets/campaign-summit.jpg",
    summary:
      "Co-branded ecosystem visibility and founder showcase creatives spotlighting NIMS University startups at Taj Amer, Jaipur.",
    highlights: [
      "Spotlighted Versai Tech Solutions and लतFree representing NIMS University Rajasthan.",
      "Combined main-stage photography with startup booth highlights in a clean editorial grid.",
      "Maintained institutional NIMS, Ministry of Education, and IIC partner lockups."
    ]
  },
  "roche-drishti": {
    tag: "HealthTech Challenge · 2026",
    title: "Roche Drishti HealthTech Challenge",
    image: "assets/campaign-roche.jpg",
    summary:
      "High-clarity call-for-participation poster translating retinal care & real-world evidence (RWE) problem statements into a scannable call to action.",
    highlights: [
      "Highlighted ₹35 Lakhs awards for best solution/prototype per problem statement.",
      "Structured dual problem statements clearly alongside the January 31, 2026 deadline.",
      "Added direct QR application funnel with Roche & DPIIT co-branding."
    ]
  },
  "hdfc-deeptech": {
    tag: "Deep Science & Tech · 2026",
    title: "HDFC Parivartan Startup Buildup",
    image: "assets/campaign-hdfc.jpg",
    summary:
      "Grant outreach visual inviting DPIIT-recognized Deep Science and Deep Tech startups across four core verticals.",
    highlights: [
      "Mapped Strategic Deep Tech, Semiconductors, Spacetech, and Nanotech around a central visual hub.",
      "Highlighted the January 20, 2026 deadline and DPIIT eligibility clearly.",
      "Designed for high contrast and legibility across Instagram and LinkedIn feeds."
    ]
  },
  "motivational-monday": {
    tag: "Recurring Content IP · Ongoing",
    title: "#MotivationalMonday Watercolor Series",
    image: "assets/campaign-monday.jpg",
    summary:
      "A recognizable weekly editorial format pairing textured watercolor portrait treatments with concise inventor and founder quotes.",
    highlights: [
      "Established a repeatable brand template across 7+ editions for consistent weekly feed presence.",
      "Featured James Dyson, Walt Disney, Alan Kay, Robert Collier, Arthur C. Clarke, Albert Einstein, and Jeff Bezos.",
      "Balanced institutional header bars with warm, readable typographic hierarchy."
    ]
  },
  "iic-regional": {
    tag: "Regional Recognition · 2025",
    title: "IIC Regional Meet 2025 & Top-3 Startups",
    image: "assets/campaign-iic.jpg",
    summary:
      "Milestone and award storytelling celebrating NSIIC's two startups in the Top-3 at the Yukti Innovation Exhibition 2025.",
    highlights: [
      "Designed 'Two Startups in the Top-3' celebration creative featuring Milladhya and Green Wrap.",
      "Paired gold laurel motifs with live stage certificate presentation photography.",
      "Reinforced NSIIC's incubator track record across social channels."
    ]
  },
  "science-biotech": {
    tag: "Biotech & Public Health · 2025",
    title: "Hackathon on Translating Science into Responsible Innovation",
    image: "assets/campaign-biotech.jpg",
    summary:
      "Leveraged a B.Tech Biotechnology background to craft accessible visuals for AMR, One Health, and Climate & Health Impact.",
    highlights: [
      "Co-branded across India Health Fund, Ashoka University, Swissnex, and NIMS University.",
      "Highlighted application open/close timeline and QR registration clearly.",
      "Translated multi-disciplinary life-science themes for broad student participation."
    ]
  },
  "festive-suite": {
    tag: "Festive & Cultural · NSIIF",
    title: "Happy Diwali — Sparks of Creativity",
    image: "assets/campaign-diwali.jpg",
    summary:
      "Warm, culturally resonant festive visual blending technology motifs (robotic hand holding a glowing diya) with institutional warmth.",
    highlights: [
      "United innovation imagery (gears, lightbulbs, robotics) inside a traditional mandala motif.",
      "Part of a cohesive cultural calendar covering Diwali, Holi, Makar Sankranti, Eid, Lohri, and Vasant Panchami."
    ]
  }
};

function initCarouselAndFilters() {
  const track = document.getElementById("campaign-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const filterBtns = document.querySelectorAll(".pill-btn");
  const cards = document.querySelectorAll("#campaign-track .moxie-card");
  const status = document.getElementById("filter-status");
  if (!track || !cards.length) return;

  const scrollStep = () => Math.max(280, Math.round(track.clientWidth * 0.72));

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -scrollStep(), behavior: "auto" });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: scrollStep(), behavior: "auto" });
    });
  }

  filterBtns.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      filterBtns.forEach((btn) =>
        btn.setAttribute("aria-pressed", String(btn === button))
      );

      let count = 0;
      cards.forEach((card) => {
        const match = category === "all" || card.dataset.category === category;
        card.hidden = !match;
        if (match) count += 1;
      });

      track.scrollTo({ left: 0, behavior: "auto" });
      if (status) {
        status.textContent = `Showing ${count} campaign ${count === 1 ? "creative" : "creatives"}`;
      }
    });
  });

  // WAAPI scroll fallback for browsers without view(inline) support
  if (
    !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    const animations = new Map();
    cards.forEach((card) => {
      const anim = card.animate(
        { scale: ["0.94", "1", "0.94"] },
        { duration: 1, fill: "both" }
      );
      anim.pause();
      animations.set(card, anim);
    });

    const tick = () => {
      const scrollerRect = track.getBoundingClientRect();
      if (!scrollerRect.width) return;
      cards.forEach((card) => {
        if (card.hidden) return;
        const anim = animations.get(card);
        if (!anim) return;
        const rect = card.getBoundingClientRect();
        const rawProgress =
          (rect.left + rect.width / 2 - scrollerRect.left) / scrollerRect.width;
        anim.currentTime = Math.max(0, Math.min(1, rawProgress));
      });
    };

    track.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick, { passive: true });
    tick();
  }
}

function attachLightDismiss(dialog) {
  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
  });

  if ("closedBy" in HTMLDialogElement.prototype) return;

  const isOutside = (event) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  let pressedOutside = false;
  dialog.addEventListener("pointerdown", (event) => {
    pressedOutside = isOutside(event);
  });
  dialog.addEventListener("pointerup", (event) => {
    if (pressedOutside && isOutside(event)) {
      dialog.close("backdrop");
    }
  });
}

function initProjectDialog() {
  const dialog = document.getElementById("project-dialog");
  const titleEl = document.getElementById("dialog-title");
  const tagEl = document.getElementById("dialog-tag");
  const summaryEl = document.getElementById("dialog-summary");
  const posterEl = document.getElementById("dialog-poster");
  const highlightsEl = document.getElementById("dialog-highlights");
  const closeIconBtn = document.getElementById("dialog-close");
  if (!dialog || !titleEl || !tagEl || !summaryEl || !highlightsEl) return;

  document.querySelectorAll(".card-cta").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const data = PROJECT_DETAILS[trigger.dataset.project];
      if (!data) return;

      tagEl.textContent = data.tag;
      titleEl.textContent = data.title;
      summaryEl.textContent = data.summary;
      if (posterEl && data.image) {
        posterEl.src = data.image;
        posterEl.alt = `${data.title} campaign creative`;
      }
      highlightsEl.replaceChildren(
        ...data.highlights.map((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          return li;
        })
      );

      dialog.showModal();
    });
  });

  if (closeIconBtn) {
    closeIconBtn.addEventListener("click", () => dialog.close("close-button"));
  }

  attachLightDismiss(dialog);
}

function initScrollRevealFallback() {
  if (
    CSS.supports("(animation-timeline: view()) and (animation-range: entry)") ||
    !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    return;
  }

  const targets = document.querySelectorAll(".video-card, .skill-dark-item, .cred-card");
  if (!targets.length || !("IntersectionObserver" in window)) return;

  targets.forEach((el) => {
    el.style.opacity = "0";
    el.style.translate = "0 16px";
    el.style.transition = "opacity 0.45s ease-out, translate 0.45s ease-out";
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.translate = "0 0";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

const TOPIC_TEMPLATES = {
  "Social Media Management":
    "I'm looking for support with multi-channel social media planning, content calendars, and audience growth.",
  "Brand Strategy & Creatives":
    "I'd love to collaborate on brand positioning, campaign posters, and short-form reels.",
  "Science / Startup Storytelling":
    "I'm reaching out about translating technical, biotech, or startup stories into clear, engaging content.",
  "General Collaboration":
    "I saw your portfolio and would love to discuss working together."
};

function initConnectDialog() {
  const dialog = document.getElementById("connect-dialog");
  const openBtn = document.getElementById("connect-open-btn");
  const closeBtn = document.getElementById("connect-close");
  const form = document.getElementById("connect-form");
  const nameInput = document.getElementById("sender-name");
  const emailInput = document.getElementById("sender-email");
  const messageInput = document.getElementById("generated-message");
  const resetBtn = document.getElementById("regenerate-draft-btn");
  const statusEl = document.getElementById("connect-status");
  const fallbackLink = document.getElementById("direct-mailto-fallback");
  if (!dialog || !openBtn || !form || !nameInput || !emailInput || !messageInput) {
    return;
  }

  let hasCustomMessage = false;

  const getSelectedTopic = () => {
    const checked = form.querySelector('input[name="topic"]:checked');
    return checked ? checked.value : "General Collaboration";
  };

  const buildDraft = () => {
    const sender = nameInput.value.trim() || "[Your Name]";
    const topic = getSelectedTopic();
    const bodyLine = TOPIC_TEMPLATES[topic] || TOPIC_TEMPLATES["General Collaboration"];
    return `Hi Simran,\n\n${bodyLine}\n\nBest regards,\n${sender}`;
  };

  const buildMailtoHref = () => {
    const topic = getSelectedTopic();
    const sender = nameInput.value.trim();
    const replyEmail = emailInput.value.trim();
    const subject = `${topic} — ${sender || "Portfolio Inquiry"}`;
    const bodyParts = [messageInput.value.trim()];
    if (replyEmail) {
      bodyParts.push(`Reply-to: ${replyEmail}`);
    }
    const params = new URLSearchParams({
      subject,
      body: bodyParts.join("\n\n")
    });
    return `mailto:ssimranmathur@gmail.com?${params.toString().replace(/\+/g, "%20")}`;
  };

  const syncDraftAndLink = () => {
    if (!hasCustomMessage) {
      messageInput.value = buildDraft();
    }
    if (fallbackLink) {
      fallbackLink.href = buildMailtoHref();
    }
  };

  openBtn.addEventListener("click", () => {
    syncDraftAndLink();
    if (statusEl) statusEl.textContent = "";
    dialog.showModal();
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => dialog.close("close-button"));
  }

  nameInput.addEventListener("input", syncDraftAndLink);
  emailInput.addEventListener("input", syncDraftAndLink);
  form.querySelectorAll('input[name="topic"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      hasCustomMessage = false;
      syncDraftAndLink();
    });
  });

  messageInput.addEventListener("input", () => {
    hasCustomMessage = true;
    if (fallbackLink) {
      fallbackLink.href = buildMailtoHref();
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      hasCustomMessage = false;
      syncDraftAndLink();
      messageInput.focus();
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const mailtoUrl = buildMailtoHref();
    if (fallbackLink) {
      fallbackLink.href = mailtoUrl;
    }
    if (statusEl) {
      statusEl.textContent =
        "Draft ready — opening your email app (or click 'Open Blank Mail' below).";
    }
    window.location.href = mailtoUrl;
  });

  attachLightDismiss(dialog);
}

initCarouselAndFilters();
initProjectDialog();
initScrollRevealFallback();
initConnectDialog();
