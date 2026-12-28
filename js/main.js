document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    document.querySelectorAll(
      ".services-section .split-grid > *, .service-card, .projects-section .split-grid > *, .project-card, .about-grid > *, .pillar-item, .cta-banner > *"
    ).forEach((element) => {
      element.classList.add("scroll-reveal");
      revealObserver.observe(element);
    });
  }

  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    const updateBackToTopVisibility = () => {
      backToTop.classList.toggle("visible", window.scrollY > 400);
    };

    window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
    updateBackToTopVisibility();
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  // Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navMenu.classList.remove("open"));
    });
  }

  // Portfolio Category Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const isVisible = filter === "all" || category === filter;
        card.style.display = isVisible ? "block" : "none";
        card.setAttribute("aria-hidden", String(!isVisible));
        card.tabIndex = isVisible ? 0 : -1;
      });
    });
  });

  // Project Image Carousel
  const projectModal = document.getElementById("projectModal");
  const projectModalClose = document.getElementById("projectModalClose");
  const projectModalTitle = document.getElementById("projectModalTitle");
  const projectModalCategory = document.getElementById("projectModalCategory");
  const projectModalLocation = document.getElementById("projectModalLocation");
  const projectModalImage = document.getElementById("projectModalImage");
  const projectPrevious = document.getElementById("projectPrevious");
  const projectNext = document.getElementById("projectNext");
  const projectCarouselPosition = document.getElementById("projectCarouselPosition");
  let activeProjectCard = null;
  let activeProjectImages = [];
  let carouselPosition = 0;

  const showProjectSlide = () => {
    const title = activeProjectCard.querySelector(".project-meta h3");
    const location = activeProjectCard.querySelector(".project-meta div span");
    const image = activeProjectImages[carouselPosition];
    const category = activeProjectCard.dataset.category;

    projectModalTitle.textContent = title.textContent;
    projectModalLocation.textContent = location.textContent;
    projectModalCategory.textContent = category.replace(/-/g, " ");
    projectModalImage.src = image.src;
    projectModalImage.alt = image.alt;
    projectCarouselPosition.textContent = `${carouselPosition + 1} of ${activeProjectImages.length}`;
    projectPrevious.disabled = activeProjectImages.length < 2;
    projectNext.disabled = activeProjectImages.length < 2;
  };

  const closeProjectModal = () => {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    if (activeProjectCard) activeProjectCard.focus();
  };

  const openProjectCarousel = (card) => {
    activeProjectCard = card;
    const thumbnail = card.querySelector("img");
    const gallery = card.dataset.gallery
      ? card.dataset.gallery.split("|").map((src) => ({ src, alt: thumbnail.alt }))
      : [{ src: thumbnail.src, alt: thumbnail.alt }];
    activeProjectImages = gallery;
    carouselPosition = 0;
    showProjectSlide();
    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    projectModalClose.focus();
  };

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openProjectCarousel(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProjectCarousel(card);
      }
    });
  });

  const moveCarousel = (direction) => {
    carouselPosition = (carouselPosition + direction + activeProjectImages.length) % activeProjectImages.length;
    showProjectSlide();
  };

  projectPrevious.addEventListener("click", () => moveCarousel(-1));
  projectNext.addEventListener("click", () => moveCarousel(1));

  if (projectModalClose) {
    projectModalClose.addEventListener("click", closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener("click", (event) => {
      if (event.target === projectModal) closeProjectModal();
    });
  }

  // Consultation Modal
  const modal = document.getElementById("consultationModal");
  const openBtns = document.querySelectorAll("[data-open-modal='consultation']");
  const closeBtn = document.getElementById("modalClose");
  const consultForm = document.getElementById("consultationForm");

  openBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      modal.classList.add("open");
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  if (consultForm) {
    consultForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const projectType = document.getElementById("projectType").value;
      const details = document.getElementById("details").value.trim();
      const subject = encodeURIComponent(`Project inquiry: ${projectType}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nProject typology: ${projectType}\n\nProject brief:\n${details}`
      );

      window.location.href = `mailto:archie@bon-arc.co.za?subject=${subject}&body=${body}`;
    });
  }

  // Newsletter Form
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for subscribing to BON-ARC studio updates.");
      newsletterForm.reset();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (projectModal.classList.contains("open")) {
      if (event.key === "Escape") closeProjectModal();
      if (event.key === "ArrowLeft") moveCarousel(-1);
      if (event.key === "ArrowRight") moveCarousel(1);
    } else if (event.key === "Escape") {
      if (modal) modal.classList.remove("open");
    }
  });
});
