
const $ = (s) => document.querySelector(s);

const products = window.REV_PRODUCTS || {};
const params = new URLSearchParams(window.location.search);
const productId = params.get("product");
const product = products[productId];

const cartDrawer = $("#cartDrawer");
const backdrop = $("#drawerBackdrop");
const toast = $("#toast");

let cart = JSON.parse(
  sessionStorage.getItem("revStudyDemoCart") || "[]"
);

let toastTimer;


/* =====================================================
   PRICE AND CART ITEM HELPERS
===================================================== */

const FREE_CHAPTER_ID = "grade7math_free_ch1";

function getProductPrice(id) {
  if (id === FREE_CHAPTER_ID) return 0;

  return Number(products[id]?.price) || 0;
}

function getCartItemName(id) {

  if (id === FREE_CHAPTER_ID) {
    return "Grade 7 Mathematics — Chapter 1: Types of Numbers and Integers (FREE BONUS)";
  }

  return products[id]?.name || "Resource";
}

function isIndividualMathChapter(id) {
  return /^grade7math_ch[2-8]$/.test(id);
}

function hasIndividualMathChapters() {
  return cart.some(id => isIndividualMathChapter(id));
}

function syncFreeChapterBonus() {

  const hasPremiumChapters = hasIndividualMathChapters();

  const bonusIndex = cart.indexOf(FREE_CHAPTER_ID);

  if (hasPremiumChapters && bonusIndex === -1) {

    cart.unshift(FREE_CHAPTER_ID);

  }

  if (!hasPremiumChapters && bonusIndex !== -1) {

    cart = cart.filter(id => id !== FREE_CHAPTER_ID);

  }

}

function formatPrice(amount) {
  return `Rs ${Number(amount).toFixed(2)}`;
}

function getCartTotal() {
  return cart.reduce((total, id) => {
    return total + getProductPrice(id);
  }, 0);
}

function saveCart() {
  sessionStorage.setItem(
    "revStudyDemoCart",
    JSON.stringify(cart)
  );
}


/* =====================================================
   TOAST MESSAGE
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
   ADD TO BAG — LAVENDER SPARKLES
===================================================== */

function startAddToBagFireworks(button = $("#detailAddButton")) {
  if (!button) return;

  if (!$("#revAddFireworksStyle")) {
    const style = document.createElement("style");
    style.id = "revAddFireworksStyle";

    style.textContent = `
      @keyframes revAddSpark {
        0% {
          transform: translate(0, 0) scale(0.3);
          opacity: 1;
        }
        100% {
          transform: translate(var(--spark-x), var(--spark-y)) scale(1);
          opacity: 0;
        }
      }

      .rev-add-spark {
        position: fixed;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 30000;
        animation: revAddSpark 850ms ease-out forwards;
      }
    `;

    document.head.appendChild(style);
  }

  const rect = button.getBoundingClientRect();

  const colours = [
    "#b68cff",
    "#d7c2ff",
    "#f5a7d7",
    "#ffffff",
    "#e9b8ff"
  ];

  for (let i = 0; i < 18; i++) {
    const spark = document.createElement("span");

    spark.className = "rev-add-spark";
    spark.style.left = `${rect.left + rect.width / 2}px`;
    spark.style.top = `${rect.top + rect.height / 2}px`;
    spark.style.background =
      colours[Math.floor(Math.random() * colours.length)];

    const angle = (Math.PI * 2 * i) / 18;
    const distance = 35 + Math.random() * 45;

    spark.style.setProperty(
      "--spark-x",
      `${Math.cos(angle) * distance}px`
    );

    spark.style.setProperty(
      "--spark-y",
      `${Math.sin(angle) * distance}px`
    );

    document.body.appendChild(spark);

    setTimeout(() => spark.remove(), 900);
  }
}


/* =====================================================
   SHOPPING BAG
===================================================== */

function renderCart() {
  const cartItems = $("#cartItems");
  const cartTotal = $("#cartTotal");

  if (!cartItems || !cartTotal) return;

  cartItems.innerHTML = cart.length
    ? cart.map((id, i) => {

        const name = getCartItemName(id);
        const price = getProductPrice(id);
        const isFreeBonus = id === FREE_CHAPTER_ID;

        return `
          <div class="cart-item">

            <span>
              ${name}
            </span>

            <span>
              <b>
                ${isFreeBonus ? "FREE" : formatPrice(price)}
              </b>

              ${
                isFreeBonus
                  ? '<small class="cart-free-bonus-label">Included with your purchase</small>'
                  : `<button data-remove="${i}" type="button">Remove</button>`
              }
            </span>

          </div>
        `;

      }).join("")
    : '<p class="cart-empty">Your bag is empty for now.</p>';

  cartTotal.textContent = formatPrice(getCartTotal());
}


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


/* =====================================================
   ADD AN ITEM TO THE SHOPPING BAG
===================================================== */

function addItemToBag(itemId, button = null) {

  if (!products[itemId]) {
    showToast("Sorry, this chapter is not available yet.");
    return;
  }

  cart.push(itemId);

  /* AUTOMATICALLY INCLUDE FREE CHAPTER 1 */

  syncFreeChapterBonus();

  saveCart();

  renderCart();

  startAddToBagFireworks(button);

  openCart();

  if (isIndividualMathChapter(itemId)) {

    showToast(
      "Chapter added! Your free Chapter 1 bonus is included."
    );

  } else {

    showToast(
      `${getCartItemName(itemId)} added to your demo bag.`
    );

  }

}


/* =====================================================
   GRADE 7 MATHEMATICS — FREE AND PREMIUM CHAPTERS
===================================================== */

function renderMathChapters(chapters) {
  const section = $("#mathChaptersSection");
  const list = $("#mathChaptersList");
  const detailLeft = $(".detail-left");

  if (!section || !list || !Array.isArray(chapters)) {
    return;
  }

  section.hidden = false;

  if (detailLeft) {
    detailLeft.appendChild(section);
  }

  list.innerHTML = "";

  chapters.forEach((chapter, index) => {

    const chapterCard = document.createElement("div");
    chapterCard.className = "math-chapter-card";

    /* CHAPTER HEADING */

    const chapterHeading = document.createElement("div");
    chapterHeading.className = "math-chapter-heading";

    const chapterTitle = document.createElement("strong");
    chapterTitle.textContent = chapter.title;

    const accessBadge = document.createElement("span");

    const isFree = chapter.access === "free";

    accessBadge.className = isFree
      ? "chapter-access-badge free-badge"
      : "chapter-access-badge premium-badge";

    accessBadge.textContent = isFree ? "FREE" : "PREMIUM";

    chapterHeading.appendChild(chapterTitle);
    chapterHeading.appendChild(accessBadge);


    /* CHAPTER ACTION BUTTONS */

    const chapterActions = document.createElement("div");
    chapterActions.className = "math-chapter-actions";

    const readButton = document.createElement("button");

    readButton.type = "button";
    readButton.className = "math-read-link";

    const downloadButton = document.createElement("button");

    downloadButton.type = "button";
    downloadButton.className = "math-download-link";


    if (isFree) {

      /* FREE CHAPTER */

      readButton.textContent = "Read Online";
      readButton.dataset.chapterAction = "read";
      readButton.dataset.chapterIndex = index;

      downloadButton.textContent = "Download PDF";
      downloadButton.dataset.chapterAction = "download";
      downloadButton.dataset.chapterIndex = index;

      chapterActions.appendChild(readButton);
      chapterActions.appendChild(downloadButton);

    } else {

      /* PREMIUM CHAPTER */

      readButton.textContent = "🔒 Premium Access";
      readButton.dataset.chapterAction = "premium";
      readButton.dataset.chapterIndex = index;

      downloadButton.textContent = "🔒 Premium Download";
      downloadButton.dataset.chapterAction = "premium";
      downloadButton.dataset.chapterIndex = index;

      chapterActions.appendChild(readButton);
      chapterActions.appendChild(downloadButton);


      /* INDIVIDUAL CHAPTER ADD TO BAG BUTTON */

      const addChapterButton = document.createElement("button");

      addChapterButton.type = "button";
      addChapterButton.className = "math-add-to-bag";

      addChapterButton.textContent = "🛍 Add to Bag";

      addChapterButton.dataset.chapterAction = "add-to-bag";
      addChapterButton.dataset.chapterIndex = index;

      chapterActions.appendChild(addChapterButton);

    }


    chapterCard.appendChild(chapterHeading);
    chapterCard.appendChild(chapterActions);

    list.appendChild(chapterCard);

  });
}


/* =====================================================
   CHAPTER BUTTON ACTIONS
===================================================== */

const mathChaptersList = $("#mathChaptersList");

if (mathChaptersList) {

  mathChaptersList.addEventListener("click", e => {

    const button = e.target.closest("[data-chapter-action]");

    if (!button) return;

    const action = button.dataset.chapterAction;
    const index = Number(button.dataset.chapterIndex);
    const chapter = product?.chapters?.[index];

    if (!chapter) return;


    /* FREE CHAPTER ACTIONS */

    if (chapter.access === "free") {

      if (action === "read") {

        window.open(
          chapter.file,
          "_blank",
          "noopener"
        );

      }

      if (action === "download") {

        const link = document.createElement("a");

        link.href = chapter.file;
        link.download = "";

        document.body.appendChild(link);

        link.click();
        link.remove();

      }

      return;

    }


    /* PREMIUM CHAPTER ACTIONS */

    if (action === "premium") {

      showToast(
        "🔒 This chapter is Premium. Please purchase it to access the full notes."
      );

      return;

    }


    /* ADD INDIVIDUAL PREMIUM CHAPTER TO BAG */

    if (action === "add-to-bag") {

      const chapterNumber =
        Number(chapter.chapterNumber) || index + 1;

      const chapterProductId =
        `${productId}_ch${chapterNumber}`;

      addItemToBag(chapterProductId, button);

    }

  });

}


/* =====================================================
   LOAD PRODUCT DETAILS
===================================================== */

if (product) {

  $("#productDetail").hidden = false;

  document.title = `${product.name} | REV STUDY`;

  $("#breadcrumbName").textContent = product.name;

  $("#detailCode").textContent = product.code;
  $("#detailSymbol").textContent = product.symbol;
  $("#detailCoverTitle").innerHTML = product.cover;
  $("#detailSubtitle").textContent = product.subtitle;

  $("#detailCategory").textContent =
    product.category.toUpperCase();

  $("#detailLanguage").textContent =
    product.language.toUpperCase();

  $("#detailTitle").textContent = product.name;
  $("#detailDescription").textContent = product.description;

  $("#detailFacts").innerHTML = [
    product.level,
    product.type,
    product.language
  ].map(x => `<span>${x}</span>`).join("");

  $("#detailIncludes").innerHTML =
    product.includes.map(x => `<li>${x}</li>`).join("");


  /* DISPLAY ACTUAL PRODUCT PRICE */

  $("#detailPrice").textContent =
    formatPrice(product.price);


  /* PRODUCT COVER COLOURS */

  const cover = $("#detailCover");

  const coverClasses = {
    dbms: "cover-purple",
    cpp: "cover-ink",
    math8: "cover-peach",
    bio10: "cover-blue",
    mkt: "cover-green",
    excel: "cover-lilac",
    grade7math: "cover-lilac"
  };

  if (cover) {
    cover.classList.add(
      coverClasses[productId] || "cover-purple"
    );
  }


  /* =====================================================
     REAL PDF RESOURCE PRODUCT
  ===================================================== */

  if (product.chapters && product.chapters.length > 0) {

    const preview = $(".preview-placeholder");
    const pdfPreview = $("#resourcePdfPreview");
    const previewFrame = $("#resourcePreviewFrame");

    /* HIDE THE OLD PLACEHOLDER */

    if (preview) {
      preview.hidden = true;
    }

    /* SHOW THE ACTUAL FREE SAMPLE PDF */

    if (
      productId === "grade7math" &&
      product.chapters[0]?.file &&
      pdfPreview &&
      previewFrame
    ) {

      previewFrame.src = product.chapters[0].file;
      pdfPreview.hidden = false;

    }

    const priceRow = $(".detail-price-row");
    const purchaseNote = $(".detail-note");

    if (priceRow) {
      priceRow.hidden = true;
    }

    if (purchaseNote) {
      purchaseNote.hidden = true;
    }

    renderMathChapters(product.chapters);

  }


  /* =====================================================
     ADD MAIN PRODUCT TO SHOPPING BAG
  ===================================================== */

  const addButton = $("#detailAddButton");

  if (addButton) {

    addButton.addEventListener("click", () => {

      addItemToBag(productId, addButton);

    });

  }

} else {

  $("#notFound").hidden = false;

}


/* =====================================================
   SHOPPING BAG EVENTS
===================================================== */

const cartItemsElement = $("#cartItems");

if (cartItemsElement) {

  cartItemsElement.addEventListener("click", e => {

    const button = e.target.closest("[data-remove]");

    if (button) {

      cart.splice(Number(button.dataset.remove), 1);

      /* REMOVE FREE BONUS IF NO PREMIUM CHAPTERS REMAIN */

      syncFreeChapterBonus();

      saveCart();

      renderCart();

    }

  });

}


const cartCloseButton = $("#cartClose");

if (cartCloseButton) {
  cartCloseButton.addEventListener("click", closeCart);
}

if (backdrop) {
  backdrop.addEventListener("click", closeCart);
}


/* =====================================================
   REV STUDY — DEMO CHECKOUT
===================================================== */

let pendingPayment = null;


/* ORDER SUMMARY WITH ACTUAL PRICES */

function getOrderSummary() {

  return cart.map(id => {

    const name = getCartItemName(id);
    const price = getProductPrice(id);
    const isFreeBonus = id === FREE_CHAPTER_ID;

    return `
      <li>
        ${name} — ${isFreeBonus ? "FREE" : formatPrice(price)}
      </li>
    `;

  }).join("");

}


function showCheckoutModal(modal) {

  $("#checkoutModal").hidden = true;
  $("#paymentConfirmModal").hidden = true;
  $("#purchaseSuccessModal").hidden = true;

  modal.hidden = false;

}


function closeCheckoutModals() {

  $("#checkoutModal").hidden = true;
  $("#paymentConfirmModal").hidden = true;
  $("#purchaseSuccessModal").hidden = true;

}


/* OPEN CHECKOUT */

function startCheckout() {

  if (cart.length === 0) {

    showToast("Your bag is empty.");

    return;

  }

  closeCart();

  $("#checkoutOrderSummary").innerHTML =
    `<ul>${getOrderSummary()}</ul>
     <p><strong>Total: ${formatPrice(getCartTotal())}</strong></p>`;

  $("#checkoutForm").reset();

  pendingPayment = null;

  showCheckoutModal($("#checkoutModal"));

}


const checkoutButton = $("#demoCheckout");

if (checkoutButton) {
  checkoutButton.addEventListener("click", startCheckout);
}


/* CLOSE CHECKOUT */

const checkoutCloseButton = $("#checkoutClose");

if (checkoutCloseButton) {

  checkoutCloseButton.addEventListener("click", () => {
    closeCheckoutModals();
  });

}


/* =====================================================
   SUBMIT DEMO PAYMENT
===================================================== */

const checkoutForm = $("#checkoutForm");

if (checkoutForm) {

  checkoutForm.addEventListener("submit", e => {

    e.preventDefault();

    const method = $("#paymentMethod").value;
    const reference = $("#demoReference").value.trim();

    if (!method || !reference) {

      showToast("Please complete all fields.");

      return;

    }

    pendingPayment = {
      method,
      reference
    };

    const total = getCartTotal();

    $("#confirmationSummary").innerHTML = `
      <p>
        <strong>Payment method:</strong> ${method}
      </p>

      <p>
        <strong>Demo reference:</strong> ${reference}
      </p>

      <p><strong>Order:</strong></p>

      <ul>${getOrderSummary()}</ul>

      <p>
        <strong>Total: ${formatPrice(total)}</strong>
      </p>
    `;

    showCheckoutModal($("#paymentConfirmModal"));

  });

}


/* =====================================================
   GO BACK TO CHECKOUT
===================================================== */

const backToCheckoutButton = $("#backToCheckout");

if (backToCheckoutButton) {

  backToCheckoutButton.addEventListener("click", () => {
    showCheckoutModal($("#checkoutModal"));
  });

}


/* =====================================================
   PURCHASE CONFIRMATION
===================================================== */

const confirmPaymentButton = $("#confirmPayment");

if (confirmPaymentButton) {

  confirmPaymentButton.addEventListener("click", () => {

    if (!pendingPayment || cart.length === 0) {

      showToast("Unable to confirm this order.");

      return;

    }

    cart = [];

    saveCart();

    renderCart();

    pendingPayment = null;

    showCheckoutModal($("#purchaseSuccessModal"));

    startPurchaseFireworks();

  });

}


/* =====================================================
   PURCHASE FIREWORKS
===================================================== */

function startPurchaseFireworks() {

  const container = $("#purchaseFireworks");

  if (!container) return;

  container.innerHTML = "";

  if (!$("#revFireworksStyle")) {

    const style = document.createElement("style");

    style.id = "revFireworksStyle";

    style.textContent = `
      @keyframes revFirework {
        0% {
          transform: translate(0, 0) scale(0);
          opacity: 1;
        }
        100% {
          transform: translate(var(--move-x), var(--move-y)) scale(1);
          opacity: 0;
        }
      }

      #purchaseFireworks {
        position: absolute;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
      }

      #purchaseFireworks span {
        position: absolute;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        animation: revFirework 1.6s ease-out forwards;
      }
    `;

    document.head.appendChild(style);

  }

  const colours = [
    "#b68cff",
    "#f5a7d7",
    "#d7c2ff",
    "#ffffff",
    "#e9b8ff",
    "#a7d8ff"
  ];

  for (let i = 0; i < 45; i++) {

    const spark = document.createElement("span");

    spark.style.left = `${Math.random() * 100}%`;
    spark.style.top = `${Math.random() * 100}%`;

    spark.style.background = colours[
      Math.floor(Math.random() * colours.length)
    ];

    spark.style.setProperty(
      "--move-x",
      `${(Math.random() - 0.5) * 180}px`
    );

    spark.style.setProperty(
      "--move-y",
      `${(Math.random() - 0.5) * 180}px`
    );

    spark.style.animationDelay = `${Math.random() * 0.5}s`;

    container.appendChild(spark);

  }

}


/* =====================================================
   CLOSE SUCCESS MESSAGE
===================================================== */

const successCloseButton = $("#successClose");

if (successCloseButton) {

  successCloseButton.addEventListener("click", () => {

    closeCheckoutModals();

    window.location.href = "index.html#shop";

  });

}


/* =====================================================
   KEYBOARD EVENTS
===================================================== */

document.addEventListener("keydown", e => {

  if (e.key === "Escape") {

    closeCart();

    closeCheckoutModals();

  }

});


/* =====================================================
   FOOTER AND INITIAL SETUP
===================================================== */

/* KEEP THE FREE BONUS RULE CONSISTENT ON PAGE LOAD */

syncFreeChapterBonus();

saveCart();

const yearElement = $("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

renderCart();
