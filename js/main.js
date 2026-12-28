// Centralised editable configuration (swap logoSrc & images when deploying)
const defaultProjectGalleryImages = Array.from({ length: 29 }, (_, index) =>
  `assets/Image_${String(index + 1).padStart(3, "0")}.jpeg`
);

const BONARC_CONFIG = {
  logoSrc: "assets/BON-ARC Company Profile_Logo_Main.png",
  establishedYear: 2012,
  heroSlides: [
    {
      title: "Benmore Gardens Townhouse Development",
      desc: "Two-storey architectural design featuring courtyard pool and 2-bedroom apartment blocks with structured parking and clubhouse.",
      image: "assets/Image_019.jpeg"
    },
    {
      title: "Passenger Train Conversion",
      desc: "Restaurant, 10-guestrooms, and 20-bedroom apartment blocks with structured lodge and bar.",
      image: "assets/Image_020.jpeg"
    },
    {
      title: "Smart City Masterplan",
      desc: "Sustainable housing masterplan with green roofs, louvers, and wellness pavilions.",
      image: "assets/Image_011.jpeg"
    },
    {
      title: "Afri Foods Supermarket",
      desc: "Integrated urban development spanning commerce, heritage, education, and tourism.",
      image: "assets/Image_001.jpeg"
    }
  ],
  // Edit each project's galleryImages array to set its carousel images and order.
  projects: [
    {
      title: "Benmore Gardens Townhouse Dev.",
      category: "residential",
      label: "Residential • Ext 3",
      image: "assets/Image_019.jpeg",
      galleryImages: ["assets/Image_015.jpeg", "assets/Image_019.jpeg", "assets/Image_018.jpeg", "assets/Image_017.jpeg"],
      summary: "Two-storey architectural design featuring courtyard pool and 2-bedroom apartment blocks with structured parking and clubhouse."
    },
    {
      title: "Passenger Train Conversion",
      category: "boutique hotel",
      label: "Residential • Boutique Hotel",
      image: "assets/Image_020.jpeg",
      galleryImages: ["assets/Image_020.jpeg", "assets/Image_021.jpeg"],
      summary: "Restaurant, 10-guestrooms, and 20-bedroom apartment blocks with structured lodge and bar."
    },
    {
      title: "Afri Foods Supermarket",
      category: "Supermarket Store",
      label: "SuperStore • Gauteng",
      image: "assets/Image_001.jpeg",
      galleryImages: ["assets/Image_001.jpeg", "assets/Image_002.jpeg", "assets/Image_003.jpeg"],
      summary: "Supermarket facility designed for community access."
    },
    {
      title: "Nqamakwe Plaza",
      category: "hospitality",
      label: "Hospitality • Hyde Park",
      image: "assets/Image_026.jpeg",
      galleryImages: ["assets/Image_026.jpeg", "assets/Image_023.jpeg", "assets/Image_024.jpeg", "assets/Image_025.jpeg", "assets/Image_027.jpeg"],
      summary: "Hospitality, Shopping & Filling Station for convenience."
    },
    {
      title: "Mars City Theme Park",
      category: "hospitality",
      label: "Leisure • Witbank",
      image: "assets/Image_022.jpeg",
      galleryImages: ["assets/Image_022.jpeg"],
      summary: "Regional water and adventure park masterplan near Doornpoort Dam."
    },
    {
      title: "Ziyanda Logostics Centre",
      category: "Distribution & Logistics",
      label: "Industrial • Midrand",
      image: "assets/Image_014.jpeg",
      galleryImages: ["assets/Image_014.jpeg"],
      summary: "Large-span 6,616 m² warehouse and manufacturing facility with dedicated logistics yards."
    }
  ]
};

// Apply editable logo source
const brandLink = document.getElementById("brandLink");
const headerLogo = document.getElementById("headerLogo");
const footerLogo = document.getElementById("footerLogo");
const customLogo = brandLink.dataset.logoSrc || BONARC_CONFIG.logoSrc;

[headerLogo, footerLogo].filter(Boolean).forEach((img) => {
  img.src = customLogo;
  img.addEventListener("error", () => {
    if (img === headerLogo) brandLink.classList.add("is-fallback");
    img.style.opacity = "0.4";
  });
});

// Dynamic years calculation
const currentYear = new Date().getFullYear();
const yearsEl = document.getElementById("yearsNumber");
if (yearsEl) yearsEl.textContent = Math.max(1, currentYear - BONARC_CONFIG.establishedYear);

// Hero Slider
let slideIndex = 0;
const heroBg = document.getElementById("heroBg");
const heroTitle = document.getElementById("heroTitle");
const heroDesc = document.getElementById("heroDesc");
const slideCounter = document.getElementById("slideCounter");

function renderSlide(idx) {
  const slides = BONARC_CONFIG.heroSlides;
  slideIndex = (idx + slides.length) % slides.length;
  const current = slides[slideIndex];
  heroBg.style.backgroundImage = `url('${current.image}')`;
  heroTitle.textContent = current.title;
  heroDesc.textContent = current.desc;
  slideCounter.innerHTML = `${String(slideIndex + 1).padStart(2, "0")}<span>/ ${String(slides.length).padStart(2, "0")}</span>`;
}

document.getElementById("prevSlide").addEventListener("click", () => renderSlide(slideIndex - 1));
document.getElementById("nextSlide").addEventListener("click", () => renderSlide(slideIndex + 1));
renderSlide(0);

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("section-transitions");
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll("main > section").forEach((section) => {
    section.classList.add("section-reveal");
    sectionObserver.observe(section);
  });
}

// Projects Filtering & Modal
const projectsGrid = document.getElementById("projectsGrid");
const modal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const galleryCounter = document.getElementById("galleryCounter");
let galleryImages = [];
let galleryIndex = 0;

function renderGalleryImage(index, title) {
  galleryIndex = (index + galleryImages.length) % galleryImages.length;
  modalImage.src = galleryImages[galleryIndex];
  modalImage.alt = `${title} gallery image ${galleryIndex + 1}`;
  galleryCounter.textContent = `${String(galleryIndex + 1).padStart(2, "0")} / ${String(galleryImages.length).padStart(2, "0")}`;
}

function renderProjects(filter = "all") {
  const list = filter === "all"
    ? BONARC_CONFIG.projects
    : BONARC_CONFIG.projects.filter((p) => p.category === filter);

  projectsGrid.innerHTML = list.map((p, i) => `
    <article class="project-card" data-index="${i}">
      <img src="${p.image}" alt="${p.title}" loading="lazy" />
      <div class="project-overlay">
        <div class="project-title">${p.title}</div>
        <div class="project-meta">${p.label}</div>
      </div>
    </article>
  `).join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const item = list[Number(card.dataset.index)];
      galleryImages = item.galleryImages;
      renderGalleryImage(0, item.title);
      document.getElementById("modalTitle").textContent = item.title;
      document.getElementById("modalCategory").textContent = item.label;
      document.getElementById("modalSummary").textContent = item.summary;
      modal.classList.add("open");
    });
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});
renderProjects("all");

document.getElementById("galleryPrev").addEventListener("click", () => {
  renderGalleryImage(galleryIndex - 1, document.getElementById("modalTitle").textContent);
});
document.getElementById("galleryNext").addEventListener("click", () => {
  renderGalleryImage(galleryIndex + 1, document.getElementById("modalTitle").textContent);
});
document.getElementById("closeModal").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = (data.get("name") || "").toString().trim();
  const email = (data.get("email") || "").toString().trim();
  const message = (data.get("message") || "").toString().trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please complete Name, Email, and Project scope.";
    return;
  }
  formStatus.textContent = `Thank you, ${name}. Inquiry prepared for archie@bon-arc.co.za — connect your backend/Formspree endpoint to send live.`;
  contactForm.reset();
});
