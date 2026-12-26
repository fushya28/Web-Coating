// ============================================================
// STORE SETTINGS — EDIT THESE VALUES TO CUSTOMIZE YOUR WEBSITE
// ============================================================
const STORE_SETTINGS = {
  STORE_NAME: "PT. Chugoku Paints Indonesia",
  TAGLINE: "Industrial & Marine Coating Solutions",
  WHATSAPP_NUMBER: "62811973067", // Format: country code + number, digits only
  DISPLAY_WHATSAPP: "+62 811-973-067",
  EMAIL: "prapti@chugoku.co.id",
  LOCATION: "Midplaza-1 Lt. 8, Jl. Jend. Sudirman Kav. 10-11, Jakarta Pusat, DKI Jakarta 10220, Indonesia"
};

// PRODUCT CATALOGUE — edit names, descriptions and categories here.
// Example image path: "images/product.jpg". Leave empty for the shared photo.
const DEFAULT_PRODUCT_IMAGE = "images/coatings.jpg";
const PRODUCT_GROUPS = [
  {
    "type": "Alkyd resin paint",
    "pack": "one-pack",
    "products": [
      {
        "name": "LZI Primer",
        "function": "primer",
        "use": "Rust-preventive primer for steel structures and plant machinery",
        "doc_no": "CPI-2100",
        "image": "images/cmp-blue-cans.jpg", "illustrative": true
      },
      {
        "name": "Evamarine-i",
        "function": "finish coat",
        "use": "Finishing coat on exterior wood and steel structures",
        "doc_no": "CPI-2460B",
        "image": "images/evamarine-i.jpg"
      }
    ]
  },
  {
    "type": "Epoxy paint",
    "pack": "two-pack",
    "products": [
      {
        "name": "Bannoh 1500",
        "function": "primer (universal)",
        "use": "Anti-corrosive paint for ship hulls, exposed decks, superstructures, ballast water tanks",
        "doc_no": "CPI-5084",
        "image": "images/cmp-stock.jpg", "illustrative": true
      },
      {
        "name": "Permax No. 3300",
        "function": "heavy-duty protective coat",
        "use": "Steel structures in splash zone, submerged area and buried area",
        "doc_no": "CPI-EXFC1-0043 (Oct 2025)",
        "image": "images/cmp-blue-drum.jpg", "illustrative": true
      },
      {
        "name": "Hi-Floor 100",
        "function": "floor coating system",
        "use": "Floors in factories, precision factories, chemical factories, warehouses, laboratories, hospitals, offices, cafeterias, parking and steps",
        "doc_no": "HI-FLOOR 100 brochure (JIS K 5970)",
        "image": "images/hi-floor-100.jpg"
      }
    ]
  },
  {
    "type": "Inorganic zinc silicate paint",
    "pack": "two-pack",
    "products": [
      {
        "name": "Galbon S-HB PZ",
        "function": "primer",
        "use": "Primer for plants, bridges, pipes, offshore and steel structures",
        "doc_no": "CPI-6252",
        "image": "images/cmp-storage.jpg", "illustrative": true
      }
    ]
  },
  {
    "type": "Polyurethane paint",
    "pack": "two-pack",
    "products": [
      {
        "name": "UNY MARINE HS",
        "function": "high-build polyurethane finish",
        "use": "Finish coat for epoxy/polyurethane systems on plants, bridges, storage tank exteriors, steel structures and floors.",
        "doc_no": "CPI-5514 (Sep 2013)",
        "image": "images/cmp-silver-lids.jpg"
      }
    ]
  },
  {
    "type": "Underwater / wet-surface repair coating",
    "pack": "not stated in brochure",
    "products": [
      {
        "name": "Permastar WE 300",
        "function": "undercoat and finish",
        "use": "Fully underwater application by divers",
        "doc_no": "",
        "image": "images/permastar-we-300.jpg"
      }
    ]
  }
];

function whatsappUrl(message) {
  return "https://wa.me/" + STORE_SETTINGS.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}
function emailUrl(subject, body = "") {
  return "mailto:" + STORE_SETTINGS.EMAIL + "?subject=" + encodeURIComponent(subject)
    + "&body=" + encodeURIComponent(body.replace(/\n/g, "\r\n"));
}

function setBranding() {
  document.title = STORE_SETTINGS.STORE_NAME + " | " + STORE_SETTINGS.TAGLINE;
  ["footer-name","footer-name-2"].forEach(id => document.getElementById(id).textContent = STORE_SETTINGS.STORE_NAME);
  document.getElementById("contact-number").textContent = STORE_SETTINGS.DISPLAY_WHATSAPP;
  document.getElementById("contact-location").textContent = STORE_SETTINGS.LOCATION;
  document.getElementById("year").textContent = new Date().getFullYear();
  const email = document.getElementById("contact-email");
  email.textContent = STORE_SETTINGS.EMAIL;
  email.href = "mailto:" + STORE_SETTINGS.EMAIL;
  document.getElementById("cta-email").href = emailUrl("Product enquiry");
  const generalMessage = "Hello, I would like to enquire about your coating products.";
  ["nav-wa","hero-wa","cta-wa","floating-wa"].forEach(id => document.getElementById(id).href = whatsappUrl(generalMessage));
}
function productMessage(productName) {
  return "Hello, I would like to enquire about " + productName + ". Please share the product information, availability and quotation.";
}
const searchBox = document.getElementById("product-search");
const productSelect = document.getElementById("customer-product");
for (const { type, products } of PRODUCT_GROUPS) {
  const group = document.createElement("optgroup");
  group.label = type;
  for (const { name } of products) {
    group.append(new Option(name, name));
  }
  productSelect.append(group);


  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter-btn";
  button.dataset.filter = type;
  button.setAttribute("aria-pressed", "false");
  button.textContent = type;
  searchBox.before(button);
}

function searchKey(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const catalogue = PRODUCT_GROUPS.flatMap(({ type, pack, products }) =>
  products.map(product => ({ ...product, type, pack }))
);
const grid = document.getElementById("product-grid");
const panel = document.getElementById("product-detail");
const cardTemplate = document.getElementById("product-template");

function showProduct(product) {
  panel.querySelector("img").src = product.image || DEFAULT_PRODUCT_IMAGE;
  panel.querySelector(".image-note").hidden = !product.illustrative;
  panel.querySelector("h3").textContent = product.name;
  panel.querySelector(".product-type").textContent = product.type;
  panel.querySelector(".product-function").textContent = product.function;
  panel.querySelector(".product-pack").textContent =
    product.pack === "not stated in brochure" ? "Pack not specified" : product.pack;
  panel.querySelector("p").textContent = product.use;
  const message = productMessage(product.name);
  panel.querySelector(".btn").href = whatsappUrl(message);
  panel.querySelector(".text-link").href = emailUrl("Product enquiry - " + product.name, message);
  panel.showModal();
}

function renderProducts(filter = "All", searchTerm = "") {
  const query = searchKey(searchTerm);
  const list = document.createDocumentFragment();
  catalogue.forEach(product => {
    if (filter !== "All" && product.type !== filter) return;
    const fields = [product.name, product.type, product.function, product.use, product.doc_no, product.pack];
    if (searchTerm.trim() && (!query || !fields.some(field => searchKey(field).includes(query)))) return;
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    card.querySelector("img").src = product.image || DEFAULT_PRODUCT_IMAGE;
    card.querySelector(".card-name").textContent = product.name;
    card.querySelector(".card-function").textContent = product.function;
    card.addEventListener("click", () => showProduct(product));
    list.append(card);
  });
  if (!list.childElementCount) {
    grid.innerHTML = '<p class="empty">No products found. Try another search.</p>';
    return;
  }
  grid.replaceChildren(list);
}

panel.addEventListener("click", event => {
  if (event.target === panel) panel.close();
});

function useFallbackImage(event) {
  const img = event.target;
  if (img.tagName === "IMG" && img.getAttribute("src") !== DEFAULT_PRODUCT_IMAGE) {
    img.src = DEFAULT_PRODUCT_IMAGE;
  }
}
grid.addEventListener("error", useFallbackImage, true);
panel.addEventListener("error", useFallbackImage, true);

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

const stage = document.querySelector(".hero-stage");
const slides = [...stage.querySelectorAll(".hero-photos img")];
const controls = stage.querySelector(".photo-controls");
let photoIndex = 0;
let inView = true;
let swipeStart;

const choices = slides.map((slide, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = slide.dataset.label;
  button.addEventListener("click", () => selectPhoto(index));
  controls.append(button);
  return button;
});

function selectPhoto(index) {
  photoIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const selected = i === photoIndex;
    slide.classList.toggle("current", selected);
    slide.setAttribute("aria-hidden", String(!selected));
    choices[i].setAttribute("aria-pressed", String(selected));
  });
}

// The progress line is the slideshow clock. Reduced motion leaves it static.
controls.addEventListener("animationend", event => {
  if (event.animationName === "slide-progress" && event.target === choices[photoIndex]) {
    selectPhoto(photoIndex + 1);
  }
});
function syncPlayback() {
  stage.classList.toggle("paused", !inView || document.hidden || Boolean(swipeStart));
}
stage.addEventListener("touchstart", event => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
  syncPlayback();
}, { passive: true });
function finishSwipe(event) {
  if (swipeStart && event.type === "touchend") {
    const end = event.changedTouches[0];
    const dx = end.clientX - swipeStart.clientX;
    const dy = end.clientY - swipeStart.clientY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      selectPhoto(photoIndex + (dx < 0 ? 1 : -1));
    }
  }
  swipeStart = null;
  syncPlayback();
}
stage.addEventListener("touchend", finishSwipe);
stage.addEventListener("touchcancel", finishSwipe);
document.addEventListener("visibilitychange", syncPlayback);
selectPhoto(0);
syncPlayback();
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }).observe(stage);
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
  if (e.submitter?.value === "email") {
    window.location.href = emailUrl("Product enquiry - " + product, text);
    return;
  }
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
