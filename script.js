const FALLBACK_CAR_IMAGE =
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80";

const FALLBACK_INTERIOR_IMAGE =
  "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=80";

const MERCEDES_FLEET = [
  {
    id: "s-class",
    name: "Mercedes-Benz S-Class",
    year: 2025,
    price: "$138,500",
    category: "sedan",
    edition: "Flagship Limousine",
    topSpeed: "250 km/h (electronically limited)",
    engine: "3.0L Inline-6 Turbo + 48V Mild Hybrid",
    horsepower: "442 HP",
    seats: "5 Seats",
    interior:
      "Exclusive Nappa leather upholstery, executive rear lounge seats with calf rests, Burmester 4D Surround Sound, and active ambient yacht-inspired light bands.",
    description:
      "The benchmark of sovereign executive motoring. Whisper-quiet acoustic isolation, rear-axle steering, and effortless long-distance poise make the S-Class the gold standard of luxury sedans.",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/0/09/2026_Mercedes-Benz_V223_IMG_7632.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    ]
  },
  {
    id: "maybach-s680",
    name: "Mercedes-Maybach S680",
    year: 2025,
    price: "$245,000",
    category: "maybach",
    edition: "V12 Atelier",
    topSpeed: "250 km/h (electronically limited)",
    engine: "6.0L Biturbo V12",
    horsepower: "621 HP",
    seats: "4 Seats (First-Class Executive Rear)",
    interior:
      "Hand-finished MANUFAKTUR crystal white & mahogany trim, silver-plated champagne flutes, motorized comfort doors, folding tables, and hot-stone calf massagers.",
    description:
      "A rolling private yacht salon powered by a silky handcrafted V12. Extended wheelbase proportions and bespoke two-tone paintwork elevate chauffeured travel to high art.",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBszBfjqXZ3093gcO-bZMRS1Ee2QelgPtaQFbcmiPOGpiL5cPEGHhEUHE&s=10",
    ]
  },
  {
    id: "amg-g63",
    name: "Mercedes-AMG G63",
    year: 2025,
    price: "$196,000",
    category: "amg",
    edition: "AMG Performance",
    topSpeed: "240 km/h (with AMG Driver's Package)",
    engine: "4.0L AMG Biturbo V8 + Mild Hybrid",
    horsepower: "577 HP",
    seats: "5 Seats",
    interior:
      "Diamond-quilted AMG Nappa leather, carbon-fiber cabin accents, AMG Performance steering wheel, twin 12.3-inch widescreen displays, and Burmester 3D audio.",
    description:
      "Iconic boxy silhouette meets thunderous Affalterbach V8 engineering. Unstoppable off-road locking differentials paired with commanding presence on city boulevards and alpine passes.",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVVBcP_Ii1Tu0SfJji-lN_KOWoWV7ug8LNaXvgVYiZmAF-Smdn1pyHX6Ix&s=10",
    ]
  },
  {
    id: "maybach-gls600",
    name: "Mercedes-Maybach GLS 600",
    year: 2025,
    price: "$188,000",
    category: "maybach",
    edition: "Maybach SUV",
    topSpeed: "250 km/h (electronically limited)",
    engine: "4.0L Biturbo V8 + 48V EQ Boost",
    horsepower: "550 HP",
    seats: "4 Seats (Reclining Executive Lounge)",
    interior:
      "Power-reclining ventilated rear lounge seats, center console refrigerator compartment, panoramic sliding sunroof, and acoustic laminated glass throughout.",
    description:
      "Combining grand-touring SUV authority with Maybach serenity. E-ACTIVE BODY CONTROL glides over rough terrain while surrounding occupants in serene luxury.",
    images: [
      "https://blackfoxmotors.de/wp-content/uploads/2024/05/394A8381-scaled.jpeg",
    ]
  },
  {
    id: "e-class",
    name: "Mercedes-Benz E-Class",
    year: 2025,
    price: "$74,900",
    category: "sedan",
    edition: "Executive Salon",
    topSpeed: "250 km/h (electronically limited)",
    engine: "2.0L Turbo Inline-4 Mild Hybrid",
    horsepower: "255 HP",
    seats: "5 Seats",
    interior:
      "MBUX Superscreen glass fascia, open-pore ash wood trim, active sound-visualization ambient lighting, and contoured multicontour seats.",
    description:
      "Refined executive proportions with next-generation digital intelligence. Delivers composed ride comfort, crisp responsiveness, and timeless modern elegance.",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_sYseJuSj1z7r4PUOq60O1ezrbd1tFaR7T2DZeqwEbFoXTYqKmCJt6DY&s=10",
    ]
  },
  {
    id: "c-class",
    name: "Mercedes-Benz C-Class",
    year: 2025,
    price: "$56,400",
    category: "sedan",
    edition: "Sport Luxury",
    topSpeed: "250 km/h (electronically limited)",
    engine: "2.0L Turbo Inline-4 + 48V Mild Hybrid",
    horsepower: "255 HP",
    seats: "5 Seats",
    interior:
      "Driver-angled 11.9-inch central portrait display, ARTICO & Nappa leather appointments, turbine-inspired air vents, and 64-color ambient illumination.",
    description:
      "Agile proportions inspired by the S-Class flagship. Sharp steering precision, athletic stance, and intuitive cabin technology for everyday sophistication.",
    images: [
      "https://cdn.jdpower.com/JDPA_2020%20Mercedes-AMG%20C63%20S%20Selenite%20Gray%20Front%20View.jpg",
    ]
  },
  {
    id: "amg-gt",
    name: "Mercedes-AMG GT",
    year: 2025,
    price: "$154,000",
    category: "amg",
    edition: "AMG Coupe",
    topSpeed: "315 km/h",
    engine: "4.0L Handcrafted AMG Biturbo V8",
    horsepower: "577 HP",
    seats: "2+2 Seats",
    interior:
      "AMG Performance bucket seats in DINAMICA microfibre and Nappa leather, matte carbon trim, AMG Track Pace telemetry, and flat-bottom performance wheel.",
    description:
      "A sculpted grand-touring coupe forged on the racetrack. Sweeping fastback lines, AMG ACTIVE RIDE CONTROL suspension, and exhilarating V8 thrust.",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL5YsuX16vXT5CfKCUx8f5IEBOuw1pqxgyfkR6ltY9ikXRtc5CCN07rUAc&s=10",
    ]
  },
  {
    id: "eqs",
    name: "Mercedes-Benz EQS",
    year: 2025,
    price: "$114,500",
    category: "sedan",
    edition: "Electric Flagship",
    topSpeed: "210 km/h (electronically limited)",
    engine: "Dual-Motor 4MATIC All-Electric (108.4 kWh)",
    horsepower: "536 HP",
    seats: "5 Seats",
    interior:
      "MBUX Hyperscreen spanning pillar to pillar, sustainable luxury upholstery, HEPA cabin air filtration, and near-silent aerodynamic acoustic engineering.",
    description:
      "Progressive electric luxury with a class-leading aerodynamic silhouette. Instant torque, serene cabin isolation, and futuristic digital artistry.",
    images: [
      "https://images.guideautoweb.com/content/photos/61/48/614814-la-mercedes-benz-eqs-2025-s-endimanche-pour-mieux-charmer.jpeg",
    ]
  },
  {
    id: "gle-coupe",
    name: "Mercedes-Benz GLE Coupe",
    year: 2025,
    price: "$92,800",
    category: "suv",
    edition: "Coupe SUV",
    topSpeed: "250 km/h (electronically limited)",
    engine: "3.0L Turbo Inline-6 Mild Hybrid",
    horsepower: "429 HP",
    seats: "5 Seats",
    interior:
      "Sporty leather cabin with contrast stitching, panoramic glass roof, heated/ventilated front seats, and dual widescreen cockpit displays.",
    description:
      "Dynamic coupe roofline merged with confident SUV capability. Balanced for effortless highway cruising, all-weather security, and refined daily versatility.",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_AN21nambXc1hojN2g1EJ4Y3veDfCEnJ7z-R_0i8C-g&s=10",
    ]
  },
  {
    id: "amg-sl63",
    name: "Mercedes-AMG SL 63",
    year: 2025,
    price: "$189,500",
    category: "amg",
    edition: "Open-Top Roadster",
    topSpeed: "315 km/h",
    engine: "4.0L Handcrafted AMG Biturbo V8",
    horsepower: "577 HP",
    seats: "2+2 Seats",
    interior:
      "AIRSCARF neck-level heating, electrically adjustable tilting central display, Nappa leather sport seats, and yacht-inspired brushed aluminum & leather accents.",
    description:
      "A timeless roadster icon reborn with AMG Performance 4MATIC+ all-wheel drive and an insulated fabric soft top that opens in roughly 15 seconds.",
    images: [
      "https://vehicle-images.carscommerce.inc/6c9a-110013615/W1KVK8BB2SF024772/cb9ba71601b57be0570b7960200574fa.jpg",
    ]
  }
];

let activeOrderModel = "Mercedes-Benz S-Class";


document.addEventListener("DOMContentLoaded", () => {
  renderCars(MERCEDES_FLEET);
  initFilters();
  initNavbarScroll();
  initMobileMenu();
  initParallax();
  initScrollReveal();
  initOrderForm();
  initModalBackdropClose();
});

/* ==========================================================================
   RENDER 10 MERCEDES-BENZ MODELS
   ========================================================================== */
function renderCars(cars) {
  const grid = document.getElementById("carsGrid");
  if (!grid) return;

  grid.innerHTML = cars
    .map(
      (car, idx) => `
      <article class="car-card" style="animation-delay: ${(idx % 3) * 90}ms;">
        <div class="car-media">
          <img
            src="${car.images[0]}"
            alt="${car.name} (${car.year})"
            loading="lazy"
            onerror="this.onerror=null; this.src='${FALLBACK_CAR_IMAGE}';"
          />
          <div class="car-media-gradient"></div>
          <span class="car-year-badge">${car.year}</span>
          <span class="car-edition-badge">${car.edition}</span>
        </div>

        <div class="car-body">
          <div class="car-header-row">
            <h3 class="car-name">${car.name}</h3>
            <span class="car-price">${car.price}</span>
          </div>

          <p class="car-tagline">${car.engine} • ${car.seats}</p>

          <div class="car-specs-mini">
            <div class="spec-mini-item">
              <span class="spec-mini-label">HORSEPOWER</span>
              <span class="spec-mini-val">${car.horsepower}</span>
            </div>
            <div class="spec-mini-item">
              <span class="spec-mini-label">TOP SPEED</span>
              <span class="spec-mini-val">${car.topSpeed.split(" (")[0]}</span>
            </div>
            <div class="spec-mini-item">
              <span class="spec-mini-label">SEATING</span>
              <span class="spec-mini-val">${car.seats.split(" (")[0]}</span>
            </div>
          </div>

          <div class="car-actions">
            <button class="btn-details" onclick="openDetailsModal('${car.id}')">VIEW DETAILS</button>
            <button class="btn-order" onclick="openOrderModal('${escapeQuotes(car.name)}')">ORDER NOW</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function escapeQuotes(str) {
  return str.replace(/'/g, "\\'");
}



function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      if (filter === "all") {
        renderCars(MERCEDES_FLEET);
      } else {
        const filtered = MERCEDES_FLEET.filter((car) => car.category === filter);
        renderCars(filtered);
      }
    });
  });
}


function openDetailsModal(carId) {
  const car = MERCEDES_FLEET.find((item) => item.id === carId);
  if (!car) return;

  const modal = document.getElementById("detailsModal");
  const content = document.getElementById("detailsContent");

  content.innerHTML = `
    <div class="details-gallery">
      <div class="gallery-main">
        <img
          id="mainGalleryImg"
          src="${car.images[0]}"
          alt="${car.name} view 1"
          onerror="this.onerror=null; this.src='${FALLBACK_CAR_IMAGE}';"
        />
      </div>
      <div class="gallery-thumbs">
        ${car.images
          .map(
            (imgUrl, index) => `
          <button
            type="button"
            class="gallery-thumb ${index === 0 ? "active" : ""}"
            onclick="switchGalleryImage('${imgUrl}', this, '${escapeQuotes(car.name)}', ${index + 1})"
            aria-label="View image ${index + 1} of ${car.name}"
          >
            <img
              src="${imgUrl}"
              alt="${car.name} thumbnail ${index + 1}"
              onerror="this.onerror=null; this.src='${index === 1 ? FALLBACK_INTERIOR_IMAGE : FALLBACK_CAR_IMAGE}';"
            />
          </button>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="details-info">
      <span class="details-model-year">MODEL YEAR ${car.year} • ${car.edition}</span>
      <h2 class="details-model-title">${car.name}</h2>
      <div class="details-model-price">${car.price}</div>
      <p class="details-desc">${car.description}</p>

      <div class="specs-grid">
        <div class="spec-box">
          <span class="spec-box-label">ENGINE</span>
          <span class="spec-box-value">${car.engine}</span>
        </div>
        <div class="spec-box">
          <span class="spec-box-label">HORSEPOWER</span>
          <span class="spec-box-value">${car.horsepower}</span>
        </div>
        <div class="spec-box">
          <span class="spec-box-label">TOP SPEED</span>
          <span class="spec-box-value">${car.topSpeed}</span>
        </div>
        <div class="spec-box">
          <span class="spec-box-label">SEATING CAPACITY</span>
          <span class="spec-box-value">${car.seats}</span>
        </div>
      </div>

      <div class="interior-box">
        <div class="interior-box-title">INTERIOR & BESPOKE FEATURES</div>
        <p>${car.interior}</p>
      </div>

      <button
        class="btn-primary btn-full"
        onclick="closeDetailsModal(); setTimeout(() => openOrderModal('${escapeQuotes(car.name)}'), 180);"
      >
        <span>ORDER NOW — ${car.name}</span>
      </button>
    </div>
  `;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function switchGalleryImage(url, thumbEl, carName, index) {
  const mainImg = document.getElementById("mainGalleryImg");
  if (!mainImg) return;

  mainImg.style.opacity = "0.35";
  setTimeout(() => {
    mainImg.src = url;
    mainImg.alt = `${carName} view ${index}`;
    mainImg.style.opacity = "1";
  }, 140);

  document.querySelectorAll(".gallery-thumb").forEach((el) => el.classList.remove("active"));
  if (thumbEl) thumbEl.classList.add("active");
}

function closeDetailsModal() {
  const modal = document.getElementById("detailsModal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  if (!document.getElementById("orderModal").classList.contains("active")) {
    document.body.style.overflow = "";
  }
}


function openOrderModal(carName) {
  activeOrderModel = carName || "Mercedes-Benz S-Class";
  const modal = document.getElementById("orderModal");
  const carLabel = document.getElementById("orderCarName");
  const formContainer = document.getElementById("orderFormContainer");
  const successContainer = document.getElementById("orderSuccessContainer");
  const form = document.getElementById("orderForm");

  if (carLabel) carLabel.textContent = activeOrderModel;
  if (form) form.reset();
  if (formContainer) formContainer.style.display = "block";
  if (successContainer) successContainer.style.display = "none";

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeOrderModal() {
  const modal = document.getElementById("orderModal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  if (!document.getElementById("detailsModal").classList.contains("active")) {
    document.body.style.overflow = "";
  }
}

function initOrderForm() {
  const form = document.getElementById("orderForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("clientName");
    const phoneInput = document.getElementById("clientPhone");

    const clientName = nameInput.value.trim();
    const clientPhone = phoneInput.value.trim();

    if (!clientName || !clientPhone) return;

    document.getElementById("confirmedCar").textContent = activeOrderModel;
    document.getElementById("confirmedName").textContent = clientName;
    document.getElementById("confirmedPhone").textContent = clientPhone;

    document.getElementById("orderFormContainer").style.display = "none";
    document.getElementById("orderSuccessContainer").style.display = "block";
  });
}

function initModalBackdropClose() {
  ["detailsModal", "orderModal"].forEach((id) => {
    const backdrop = document.getElementById(id);
    if (!backdrop) return;
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        if (id === "detailsModal") closeDetailsModal();
        if (id === "orderModal") closeOrderModal();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDetailsModal();
      closeOrderModal();
    }
  });
}


function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

function initParallax() {
  const conciergeBg = document.getElementById("conciergeBg");
  if (!conciergeBg) return;

  window.addEventListener(
    "scroll",
    () => {
      const rect = conciergeBg.parentElement.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (rect.top - window.innerHeight / 2) * 0.12;
        conciergeBg.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
    },
    { passive: true }
  );
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}