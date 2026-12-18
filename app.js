// ============================================================
// STORE SETTINGS — EDIT THESE VALUES TO CUSTOMIZE YOUR WEBSITE
// ============================================================
const STORE_SETTINGS = {
  STORE_NAME: "PT. Chugoku Paints Indonesia",
  TAGLINE: "Industrial & Marine Coating Solutions",
  WHATSAPP_NUMBER: "62811973067", // Format: country code + number, digits only
  DISPLAY_WHATSAPP: "+62 811-973-067",
  EMAIL: "",       // Example: "sales@example.com"
  LOCATION: "Midplaza-1 Lt. 8, Jl. Jend. Sudirman Kav. 10-11, Jakarta Pusat, DKI Jakarta 10220, Indonesia"
};

// PRODUCT CATALOGUE — edit names, descriptions and categories here.
// Example image path: "images/product.jpg". Leave empty for the shared photo.
const DEFAULT_PRODUCT_IMAGE = "images/coatings.jpg";
const PRODUCTS = [
  {
    name: "GALBON S-HB PZ",
    category: "Anti-corrosion",
    type: "Inorganic zinc silicate primer",
    description: "High-build zinc silicate coating designed for corrosion protection of steel structures, plants, bridges, pipes and offshore structures.",
    highlights: ["Zinc-rich protective primer", "For steel structures", "Seawater and weather exposure resistance"],
    image: "",
    tds: "TDS 2013"
  },
  {
    name: "EVAMARINE-i",
    category: "Finish",
    type: "Alkyd resin finish paint",
    description: "Finish paint for exterior wood and steel structures, with adhesion, gloss retention, colour retention and weathering resistance.",
    highlights: ["Exterior finish coat", "Gloss and colour retention", "One-pack product"],
    image: "",
    tds: "TDS 2013"
  },
  {
    name: "LZI PRIMER",
    category: "Anti-corrosion",
    type: "Zinc phosphate alkyd primer",
    description: "Alkyd resin primer pigmented with zinc phosphate for steel structures and plant machinery.",
    highlights: ["Corrosion-protective primer", "Good adhesion", "Available in selected colours"],
    image: "",
    tds: "TDS 2013"
  },
  {
    name: "HI-FLOOR",
    category: "Floor Coating",
    type: "Solvent-free epoxy floor coating",
    description: "Epoxy floor coating for factory floors, warehouses, laboratories, hospitals, offices and parking areas.",
    highlights: ["Solvent-free epoxy", "Chemical and oil resistance", "Several standard colour options"],
    image: "images/hi-floor.jpg",
    tds: "Technical data sheet supplied"
  },
  {
    name: "PERMAX No.3300",
    category: "Marine",
    type: "Epoxy glass flake mastic",
    description: "Epoxy/polyamine glass flake mastic coating for splash zones, submerged and buried areas, and steel structures.",
    highlights: ["Glass flake mastic coating", "Abrasion and chemical resistance", "For demanding exposure zones"],
    image: "",
    tds: "TDS October 2025"
  },
  {
    name: "UNY MARINE HS",
    category: "Finish",
    type: "High-build polyurethane finish",
    description: "Polyurethane finish paint for coating systems on plants, bridges, outside storage tanks, steel structures and floor coating.",
    highlights: ["Durable finish coat", "Gloss and weathering resistance", "Impact and abrasion resistance"],
    image: "images/uny-marine.jpg",
    tds: "TDS 2013"
  },
  {
    name: "BANNOH 1500",
    category: "Marine",
    type: "High-solid epoxy primer",
    description: "Multi-purpose epoxy primer for ship hulls, exposed decks, superstructures and ballast water tanks.",
    highlights: ["High-solid epoxy primer", "Seawater resistance", "Suitable for many ship areas"],
    image: "",
    tds: "TDS 2014"
  }
];

function whatsappUrl(message) {
  return "https://wa.me/" + STORE_SETTINGS.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}
function setBranding() {
  document.title = STORE_SETTINGS.STORE_NAME + " | " + STORE_SETTINGS.TAGLINE;
  ["footer-name","footer-name-2"].forEach(id => document.getElementById(id).textContent = STORE_SETTINGS.STORE_NAME);
  document.getElementById("contact-number").textContent = STORE_SETTINGS.DISPLAY_WHATSAPP;
  document.getElementById("contact-location").textContent = STORE_SETTINGS.LOCATION;
  document.getElementById("year").textContent = new Date().getFullYear();
  const generalMessage = "Hello, I would like to enquire about your coating products.";
  ["nav-wa","hero-wa","cta-wa","floating-wa"].forEach(id => document.getElementById(id).href = whatsappUrl(generalMessage));
}
function productMessage(productName) {
  return "Hello, I would like to enquire about " + productName + ". Please share the product information, availability and quotation.";
}
function renderProducts(filter = "All", searchTerm = "") {
  const grid = document.getElementById("product-grid");
  const filtered = PRODUCTS.filter(p =>
    (filter === "All" || p.category === filter) &&
    (p.name + " " + p.category + " " + p.type + " " + p.description).toLowerCase().includes(searchTerm.toLowerCase())
  );
  if (!filtered.length) {
    grid.innerHTML = '<p class="empty">No products found. Try another search.</p>';
    return;
  }
  grid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-art">
        <img src="${encodeURI(p.image || DEFAULT_PRODUCT_IMAGE)}" alt="" loading="lazy">
      </div>
      <div class="product-content d-flex flex-column">
        <div class="category-label">${p.category}</div>
        <h3>${p.name}</h3>
        <span>${p.type}</span>
      </div>
      <p>${p.description}</p>
        <a class="text-link" aria-label="Ask about ${p.name}" target="_blank" rel="noopener" href="${whatsappUrl(productMessage(p.name))}">Ask about product <svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></svg></a>
      </div>
    </article>`).join("");
}
document.getElementById("product-grid").addEventListener("error", event => {
  const img = event.target;
  if (img.tagName === "IMG" && img.getAttribute("src") !== DEFAULT_PRODUCT_IMAGE) {
    img.src = DEFAULT_PRODUCT_IMAGE;
  }
}, true);

let activeFilter = "All";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let filterAnimation;
document.getElementById("filters").addEventListener("click", e => {
  if (!e.target.matches(".filter-btn") || e.target.dataset.filter === activeFilter) return;
  document.querySelectorAll(".filter-btn").forEach(b => {
    b.classList.remove("active");
    b.setAttribute("aria-pressed", "false");
  });
  e.target.classList.add("active");
  e.target.setAttribute("aria-pressed", "true");
  activeFilter = e.target.dataset.filter;
  renderProducts(activeFilter, document.getElementById("product-search").value);
  filterAnimation?.cancel();
  if (!reducedMotion.matches) {
    filterAnimation = document.getElementById("product-grid").animate(
      [{ opacity: .6, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }],
      { duration: 200, easing: "ease" }
    );
  }
});
document.getElementById("product-search").addEventListener("input", e => {
  filterAnimation?.cancel();
  renderProducts(activeFilter, e.target.value);
});

const photos = document.querySelector(".hero-photos");
const slides = [...photos.querySelectorAll("img")];
const play = document.getElementById("photo-play");
const next = document.getElementById("photo-next");
let photoIndex = 0;
let paused = reducedMotion.matches;
let inView = true;
let photoTimer;

function advancePhoto() {
  slides[photoIndex].classList.remove("current");
  slides[photoIndex].setAttribute("aria-hidden", "true");
  photoIndex = (photoIndex + 1) % slides.length;
  slides[photoIndex].classList.add("current");
  slides[photoIndex].removeAttribute("aria-hidden");
  schedulePhoto();
}

function schedulePhoto() {
  clearTimeout(photoTimer);
  const stopped = paused || !inView || document.hidden;
  photos.classList.toggle("paused", stopped);
  if (!stopped) photoTimer = setTimeout(advancePhoto, 5600);
  play.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
  play.querySelector("path").setAttribute("d", paused ? "M7 4l12 8-12 8Z" : "M8 5v14M16 5v14");
}

document.querySelector(".photo-controls").hidden = false;
play.addEventListener("click", () => {
  paused = !paused;
  schedulePhoto();
});
next.addEventListener("click", advancePhoto);
document.addEventListener("visibilitychange", schedulePhoto);
reducedMotion.addEventListener("change", () => {
  if (reducedMotion.matches) paused = true;
  schedulePhoto();
});
schedulePhoto();
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedulePhoto();
  }).observe(photos);
}

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const rules = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.replace("waiting", "revealed");
      rules.unobserve(entry.target);
    }
  });
  document.querySelectorAll(".eyebrow").forEach(label => {
    label.classList.add("waiting");
    rules.observe(label);
  });
  const sections = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("section-arrived");
      sections.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -4% 0px" });
  document.querySelectorAll(".intro-grid, .section-head, .benefit-grid, .cta, .contact-grid")
    .forEach(group => sections.observe(group));
}
reducedMotion.addEventListener("change", () => filterAnimation?.cancel());
document.getElementById("enquiry-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("customer-name").value.trim();
  const product = document.getElementById("customer-product").value.trim() || "General product enquiry";
  const message = document.getElementById("customer-message").value.trim();
  const text = `Hello, my name is ${name}.\nProduct: ${product}\nEnquiry: ${message}\nPlease contact me with further information.`;
  window.open(whatsappUrl(text), "_blank", "noopener");
});
const toggle = document.getElementById("menu-toggle");
const links = document.getElementById("nav-links");
function setMenu(open) {
  links.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});
setBranding();
renderProducts();
