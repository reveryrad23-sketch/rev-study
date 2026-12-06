
/* =====================================================
   REV STUDY — MAIN WEBSITE SCRIPT
   Includes:
   - Product catalogue
   - Shopping bag
   - Remove from bag
   - Mobile navigation
   - Product search and filters
   - Education-level filtering
   - English / French language switch
   - Automatic copyright year
   - Interactive flowing lavender background
===================================================== */


/* =====================================================
   1. PRODUCT CATALOGUE
===================================================== */

const products = {
  dbms: {
    name: "Introduction to Database Systems",
    price: 0,
    category: "IT & Computing",
    level: "Beginner / NCIT",
    type: "Study notes",
    language: "English",
    code: "ITC / 001",
    symbol: "⌘",
    cover: "DATABASE<br>SYSTEMS",
    subtitle: "FOUNDATION NOTES",
    description: "A beginner-friendly introduction to database systems, designed to make essential concepts easier to understand and revise.",
    includes: [
      "What a database and DBMS are",
      "Tables, records, fields and data types",
      "Primary keys and foreign keys",
      "Basic relationships and database terminology",
      "Short examples and revision prompts"
    ]
  },

  cpp: {
    name: "C++ Programming Revision Pack",
    price: 0,
    category: "IT & Computing",
    level: "Beginner programming",
    type: "Revision sheets",
    language: "English",
    code: "ITC / 002",
    symbol: "{ }",
    cover: "C++<br>PROGRAMMING",
    subtitle: "QUICK REVISION",
    description: "A sample revision pack covering introductory C++ programming concepts and common practice areas.",
    includes: [
      "Program structure and basic input/output",
      "Variables, data types and operators",
      "Selection and repetition structures",
      "Arrays and functions",
      "Practice-style prompts for revision"
    ]
  },

  math8: {
    name: "Grade 8 Mathematics Flashcards",
    price: 0,
    category: "School",
    level: "Grade 8",
    type: "Flashcards",
    language: "English",
    code: "SCH / 008",
    symbol: "＋",
    cover: "MATHEMATICS<br>GRADE 8",
    subtitle: "CONCEPT FLASHCARDS",
    description: "A proposed flashcard set for short, focused practice of key Grade 8 mathematics concepts.",
    includes: [
      "Short question-and-answer prompts",
      "Key terms and formula reminders",
      "Quick self-check activities",
      "Space for independent practice"
    ]
  },

  bio10: {
    name: "Biology Foundations — Grade 10",
    price: 0,
    category: "Secondary",
    level: "Grade 10",
    type: "Study notes",
    language: "English",
    code: "SEC / 010",
    symbol: "✧",
    cover: "BIOLOGY<br>FOUNDATIONS",
    subtitle: "GRADE 10 NOTES",
    description: "A proposed set of organised introductory biology notes to support topic-by-topic learning.",
    includes: [
      "Clear topic summaries",
      "Important vocabulary and definitions",
      "Simple explanations of key ideas",
      "Revision questions and recap points"
    ]
  },

  mkt: {
    name: "Marketing Fundamentals Workbook",
    price: 0,
    category: "University",
    level: "Undergraduate",
    type: "Workbook",
    language: "English",
    code: "UNI / 001",
    symbol: "◈",
    cover: "MARKETING<br>FUNDAMENTALS",
    subtitle: "STUDY WORKBOOK",
    description: "A structured workbook concept for learners studying introductory marketing principles.",
    includes: [
      "Core marketing terminology",
      "Customer needs and market concepts",
      "Marketing mix overview",
      "Applied questions and reflection prompts"
    ]
  },

  excel: {
    name: "Excel Essentials Quick Guide",
    price: 0,
    category: "Professional",
    level: "Beginner skills",
    type: "Revision sheets",
    language: "English",
    code: "PRO / 001",
    symbol: "▦",
    cover: "EXCEL<br>ESSENTIALS",
    subtitle: "SKILLS GUIDE",
    description: "A practical starter guide concept for learners developing confidence with spreadsheet tools.",
    includes: [
      "Workbook and worksheet basics",
      "Cells, rows, columns and formatting",
      "Introductory formulas and functions",
      "Sorting, filtering and simple charts"
    ]
  }
};


/* =====================================================
   2. GENERAL WEBSITE VARIABLES
===================================================== */

let cart = [];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const cartDrawer = $("#cartDrawer");
const backdrop = $("#drawerBackdrop");
const toast = $("#toast");

let toastTimer;


/* =====================================================
   3. NOTIFICATION MESSAGE
===================================================== */

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}


/* =====================================================
   4. SHOPPING BAG
===================================================== */

function openCart() {
  if (!cartDrawer || !backdrop) return;

  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  backdrop.classList.add("show");
}

function closeCart() {
  if (!cartDrawer || !backdrop) return;

  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  backdrop.classList.remove("show");
}

function renderCart() {
  if ($("#cartCount")) {
    $("#cartCount").textContent = cart.length;
  }

  const items = $("#cartItems");

  if (!items) return;

  if (!cart.length) {
    items.innerHTML =
      '<p class="cart-empty">Your bag is empty for now.</p>';
  } else {
    items.innerHTML = cart.map((id, index) => `
      <div class="cart-item">
        <span>${products[id].name}</span>
        <span>
          <b>Rs 0.00</b>
          <button data-remove="${index}">Remove</button>
        </span>
      </div>
    `).join("");
  }

  if ($("#cartTotal")) {
    $("#cartTotal").textContent = "Rs 0.00";
  }
}


/* ADD TO BAG */

$$("[data-add]").forEach(button => {
  button.addEventListener("click", () => {
    const productId = button.dataset.add;

    if (!products[productId]) return;

    cart.push(productId);
    renderCart();
    showToast("Added to your demo bag.");
  });
});


/* REMOVE FROM BAG */

if ($("#cartItems")) {
  $("#cartItems").addEventListener("click", event => {
    const button = event.target.closest("[data-remove]");

    if (button) {
      cart.splice(Number(button.dataset.remove), 1);
      renderCart();
    }
  });
}


/* BAG CONTROLS */

if ($("#cartToggle")) {
  $("#cartToggle").addEventListener("click", openCart);
}

if ($("#cartClose")) {
  $("#cartClose").addEventListener("click", closeCart);
}

if (backdrop) {
  backdrop.addEventListener("click", closeCart);
}

if ($("#demoCheckout")) {
  $("#demoCheckout").addEventListener("click", () => {
    showToast("Checkout is not active in this first version.");
  });
}


/* =====================================================
   5. MOBILE NAVIGATION
===================================================== */

if ($("#menuToggle")) {
  $("#menuToggle").addEventListener("click", () => {
    $("#mainNav")?.classList.toggle("open");
  });
}

$$(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    $("#mainNav")?.classList.remove("open");
  });
});


/* =====================================================
   6. PRODUCT SEARCH AND FILTERS
===================================================== */

function filterProducts() {

  const searchInput = $("#searchInput");
  const categoryFilter = $("#categoryFilter");
  const levelFilter = $("#levelFilter");
  const typeFilter = $("#typeFilter");

  if (!searchInput || !categoryFilter || !typeFilter) return;

  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const level = levelFilter ? levelFilter.value : "";
  const type = typeFilter.value;

  let visible = 0;

  $$(".product-card").forEach(card => {

    const heading = card.querySelector("h3");

    const matchesTerm = (
      (card.dataset.search || "") + " " +
      (heading?.textContent || "")
    ).toLowerCase().includes(term);

    const matchesCategory =
      !category || card.dataset.category === category;

    const matchesLevel =
      !level || card.dataset.level === level;

    const matchesType =
      !type || card.dataset.type === type;

    const show =
      matchesTerm &&
      matchesCategory &&
      matchesLevel &&
      matchesType;

    card.hidden = !show;

    if (show) visible++;
  });

  if ($("#resultsCount")) {
    $("#resultsCount").textContent =
      `${visible} resource${visible === 1 ? "" : "s"}`;
  }

  if ($("#emptyState")) {
    $("#emptyState").hidden = visible !== 0;
  }
}


/* SEARCH INPUT */

if ($("#searchInput")) {
  $("#searchInput").addEventListener("input", filterProducts);
}


/* CATEGORY FILTER */

if ($("#categoryFilter")) {
  $("#categoryFilter").addEventListener("change", filterProducts);
}


/* EDUCATION-LEVEL FILTER */

if ($("#levelFilter")) {
  $("#levelFilter").addEventListener("change", filterProducts);
}


/* RESOURCE-TYPE FILTER */

if ($("#typeFilter")) {
  $("#typeFilter").addEventListener("change", filterProducts);
}


/* HOMEPAGE CATEGORY LINKS */

$$("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {

    if ($("#categoryFilter")) {
      $("#categoryFilter").value = link.dataset.categoryLink;
      filterProducts();
    }

  });
});


/* =====================================================
   7. LANGUAGE SWITCH
===================================================== */

let language = "en";

if ($("#languageToggle")) {
  $("#languageToggle").addEventListener("click", () => {

    language = language === "en" ? "fr" : "en";

    document.documentElement.lang = language;

    $$("[data-en][data-fr]").forEach(element => {
      element.innerHTML = element.dataset[language];
    });

    $("#languageToggle").textContent =
      language === "en" ? "FR" : "EN";

    if ($("#searchInput")) {
      $("#searchInput").placeholder =
        language === "en"
          ? "Search subjects or resources..."
          : "Rechercher des matières ou des ressources...";
    }

    showToast(
      language === "fr"
        ? "Langue française activée."
        : "English language selected."
    );

  });
}


/* =====================================================
   8. AUTOMATIC COPYRIGHT YEAR
===================================================== */

if ($("#year")) {
  $("#year").textContent = new Date().getFullYear();
}


/* =====================================================
   9. INITIAL SHOPPING BAG AND FILTERS
===================================================== */

renderCart();
filterProducts();


/* =====================================================
   10. REV STUDY — INTERACTIVE FLOWING BACKGROUND

   - Fine, flowing lavender curves
   - Gentle movement
   - Subtle mouse interaction
   - No hexagons or heavy glow
   - Lightweight animation
===================================================== */

(function initRevFlow() {

  // Prevent duplicate background canvases
  if (document.querySelector(".rev-flow-canvas")) return;

  const canvas = document.createElement("canvas");
  canvas.className = "rev-flow-canvas";
  canvas.setAttribute("aria-hidden", "true");

  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    canvas.remove();
    return;
  }

  let width = 0;
  let height = 0;
  let animationFrame = null;

  const mouse = {
    x: -10000,
    y: -10000,
    active: false
  };

  const settings = {
    lineCount: 17,
    pointCount: 90,
    mouseRadius: 360,
    mouseStrength: 22,
    speed: 0.00022,
    opacity: 0.12
  };

  let lines = [];


  /* RESIZE CANVAS */

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createLines();
  }


  /* CREATE FLOWING LINES */

  function createLines() {
    lines = [];

    for (let i = 0; i < settings.lineCount; i++) {
      const progress = i / (settings.lineCount - 1);

      lines.push({
        baseY: height * (0.12 + progress * 0.78),
        amplitude: 9 + Math.sin(i * 0.7) * 7,
        frequency: 0.006 + (i % 4) * 0.0007,
        phase: i * 0.68,
        speed: settings.speed * (0.7 + (i % 5) * 0.15),
        opacity: settings.opacity * (0.65 + (i % 4) * 0.13)
      });
    }
  }


  /* MOUSE INFLUENCE */

  function getMouseInfluence(x, y) {
    if (!mouse.active) return 0;

    const distance = Math.hypot(
      mouse.x - x,
      mouse.y - y
    );

    if (distance >= settings.mouseRadius) return 0;

    const falloff = 1 - distance / settings.mouseRadius;

    return Math.pow(falloff, 2);
  }


  /* DRAW ONE FLOWING LINE */

  function drawFlowLine(line, time) {
    ctx.beginPath();

    for (let point = 0; point <= settings.pointCount; point++) {
      const progress = point / settings.pointCount;
      const x = progress * width;

      const waveOne = Math.sin(
        x * line.frequency + time * line.speed + line.phase
      ) * line.amplitude;

      const waveTwo = Math.sin(
        x * 0.0025 - time * line.speed * 0.8 + line.phase
      ) * 8;

      const originalY = line.baseY + waveOne + waveTwo;

      const influence = getMouseInfluence(x, originalY);

      const direction = originalY < mouse.y ? -1 : 1;

      const mouseBend =
        influence * settings.mouseStrength * direction;

      const y = originalY + mouseBend;

      if (point === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.strokeStyle = `rgba(137, 116, 180, ${line.opacity})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }


  /* SUBTLE ATMOSPHERIC WAVE */

  function drawAtmosphere(time) {
    const gradient = ctx.createLinearGradient(
      0,
      0,
      width,
      height
    );

    gradient.addColorStop(0, "rgba(231, 222, 246, 0.08)");
    gradient.addColorStop(0.5, "rgba(255, 255, 255, 0)");
    gradient.addColorStop(1, "rgba(222, 214, 241, 0.07)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    if (!mouse.active) return;

    const pointerGlow = ctx.createRadialGradient(
      mouse.x,
      mouse.y,
      0,
      mouse.x,
      mouse.y,
      260
    );

    pointerGlow.addColorStop(0, "rgba(196, 181, 224, 0.055)");
    pointerGlow.addColorStop(1, "rgba(196, 181, 224, 0)");

    ctx.fillStyle = pointerGlow;
    ctx.fillRect(
      mouse.x - 260,
      mouse.y - 260,
      520,
      520
    );
  }


  /* ANIMATION */

  function draw(time) {
    ctx.clearRect(0, 0, width, height);

    drawAtmosphere(time);

    lines.forEach(line => {
      drawFlowLine(line, time);
    });

    animationFrame = requestAnimationFrame(draw);
  }


  /* POINTER MOVEMENT */

  window.addEventListener("pointermove", event => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    mouse.active = true;
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    mouse.active = false;
    mouse.x = -10000;
    mouse.y = -10000;
  });


  /* RESIZE */

  window.addEventListener("resize", resize, { passive: true });


  /* ACCESSIBILITY: REDUCED MOTION */

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function handleMotionPreference() {
    if (animationFrame !== null) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }

    ctx.clearRect(0, 0, width, height);

    if (!reducedMotion.matches) {
      animationFrame = requestAnimationFrame(draw);
    }
  }

  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener("change", handleMotionPreference);
  } else if (reducedMotion.addListener) {
    reducedMotion.addListener(handleMotionPreference);
  }


  /* START */

  resize();

  if (!reducedMotion.matches) {
    animationFrame = requestAnimationFrame(draw);
  }

  console.log("REV STUDY: Interactive flowing background active.");

})();
