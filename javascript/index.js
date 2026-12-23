(() => {
  "use strict";

  const nav = document.getElementById("mainNav");
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primaryNav");

  if (nav) {
    const updateNav = () => nav.classList.toggle("scrolled", window.scrollY > 20);
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
  }

  if (navToggle && primaryNav) {
    const closeMenu = () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation menu");
      primaryNav.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      primaryNav.classList.toggle("is-open", !isOpen);
    });

    primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024) closeMenu();
    });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("in"));
  }

  const photos = [
    { cat: "sunday", label: "Message session", src: "asset/IMG-20260325-WA0069.jpg", h: 280 },
    { cat: "sunday", label: "Ministers of God", src: "asset/IMG-20260325-WA0063.jpg", h: 200 },
    { cat: "community", label: "Evangelism", src: "asset/IMG-20260325-WA0096.jpg", h: 340 },
    { cat: "events", label: "Women program", src: "asset/IMG-20260325-WA0031.jpg", h: 220 },
    { cat: "community", label: "Evangelism", src: "asset/IMG-20260325-WA0094.jpg", h: 260 },
    { cat: "sunday", label: "Women Sunday", src: "asset/IMG-20260325-WA0055.jpg", h: 200 },
    { cat: "events", label: "Women program", src: "asset/IMG-20260325-WA0036.jpg", h: 210 },
    { cat: "events", label: "Women program", src: "asset/IMG-20260325-WA0055.jpg", h: 190 },
    { cat: "community", label: "Evangelism", src: "asset/IMG-20260325-WA0090.jpg", h: 260 },
    { cat: "sunday", label: "Sunday gathering", src: "asset/IMG-20260325-WA0038.jpg", h: 220 },
    { cat: "events", label: "Thanksgiving ceremony", src: "asset/IMG-20260325-WA0039.jpg", h: 300 },
    { cat: "building", label: "Chapel interior", src: "", h: 240 },
    { cat: "sunday", label: "After-church gathering", src: "asset/IMG-20260325-WA0054.jpg", h: 400 },
    { cat: "sunday", label: "Sunday prayer", src: "asset/pastor.png", h: 320 },
    { cat: "events", label: "Thanksgiving festival", src: "asset/IMG-20260325-WA0072.jpg", h: 210 },
    { cat: "events", label: "Praise night", src: "asset/IMG-20260325-WA0061.jpg", h: 280 }
  ];

  const categories = {
    sunday: { label: "Sunday service", badge: "badge-sunday", color: "#c8b6e2", icon: "✝" },
    events: { label: "Events & programs", badge: "badge-events", color: "#a8d8c2", icon: "★" },
    building: { label: "Church building", badge: "badge-building", color: "#f5d5a0", icon: "⛪" },
    community: { label: "Community outreach", badge: "badge-community", color: "#f0b8a0", icon: "❤" }
  };

  function makePlaceholder(photo) {
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = photo.h * 2;
    const context = canvas.getContext("2d");
    const category = categories[photo.cat];
    if (!context || !category) return "";
    context.fillStyle = category.color;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "rgba(255,255,255,0.35)";
    context.font = `${Math.min(canvas.height * 0.38, 140)}px serif`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(category.icon, canvas.width / 2, canvas.height / 2);
    return canvas.toDataURL("image/png");
  }

  const grid = document.getElementById("grid");
  const countLabel = document.getElementById("count-label");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lb-img");
  const lightboxCaption = document.getElementById("lb-caption");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lightboxImage.src = src;
    lightboxImage.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    const closeButton = document.getElementById("lb-close");
    if (closeButton) closeButton.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (grid) {
    photos.forEach((photo) => {
      const category = categories[photo.cat];
      if (!category) return;

      const card = document.createElement("button");
      card.type = "button";
      card.className = "photo-card";
      card.dataset.cat = photo.cat;
      card.setAttribute("aria-label", `Open photo: ${photo.label}`);

      const image = document.createElement("img");
      image.src = photo.src || makePlaceholder(photo);
      image.alt = photo.label;
      image.style.height = `${photo.h}px`;
      image.loading = "lazy";
      image.addEventListener("error", () => {
        if (image.dataset.fallbackApplied) return;
        image.dataset.fallbackApplied = "true";
        image.src = makePlaceholder(photo);
      });

      const overlay = document.createElement("span");
      overlay.className = "photo-overlay";
      const label = document.createElement("span");
      label.className = "photo-label";
      label.textContent = photo.label;
      overlay.appendChild(label);

      const badge = document.createElement("span");
      badge.className = `cat-badge ${category.badge}`;
      badge.textContent = category.label;

      card.append(image, overlay, badge);
      card.addEventListener("click", () => openLightbox(image.src, photo.label));
      grid.appendChild(card);
    });
  }

  function applyFilter(filter) {
    if (!grid) return;
    let visible = 0;
    grid.querySelectorAll(".photo-card").forEach((card) => {
      const show = filter === "all" || card.dataset.cat === filter;
      card.classList.toggle("hidden", !show);
      if (show) visible += 1;
    });
    if (countLabel) countLabel.textContent = `${visible} photo${visible === 1 ? "" : "s"}`;
  }

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      applyFilter(button.dataset.filter || "all");
    });
  });
  applyFilter("all");

  const closeButton = document.getElementById("lb-close");
  if (closeButton) closeButton.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
      if (navToggle && primaryNav) {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
      }
    }
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const submitButton = document.getElementById("submitBtn");
      const status = document.getElementById("formStatus");
      if (!submitButton) return;

      const originalText = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
      if (status) status.textContent = "";

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("The form service returned an error.");
        contactForm.reset();
        if (status) status.textContent = "Thank you. Your message has been sent successfully.";
      } catch (error) {
        if (status) status.textContent = "We couldn't send your message right now. Please try again or call the church.";
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalText || "Send Message";
      }
    });
  }
})();
