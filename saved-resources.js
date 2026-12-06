/* =====================================================
   REV STUDY — SAVED RESOURCES
   Separate from the shopping bag.

   Features:
   - Save and unsave learning resources
   - Separate Saved Resources drawer
   - Independent saved item counter
   - Saves resources in localStorage
   - Works between index.html and product.html
   - Draggable floating Saved button
   - Remembers the button's position
===================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "revStudySavedResources";
  const POSITION_KEY = "revSavedButtonPosition";

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

  let saved = readSaved();
  let suppressNextClick = false;


  /* =====================================================
     1. READ AND SAVE RESOURCES
  ===================================================== */

  function readSaved() {
    try {
      const value = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      return Array.isArray(value)
        ? value.filter(item => item && item.id)
        : [];

    } catch (error) {
      return [];
    }
  }

  function persist() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(saved)
    );
  }


  /* =====================================================
     2. READ AND SAVE BUTTON POSITION
  ===================================================== */

  function readButtonPosition() {
    try {
      const value = JSON.parse(
        localStorage.getItem(POSITION_KEY) || "null"
      );

      if (
        value &&
        Number.isFinite(value.left) &&
        Number.isFinite(value.top)
      ) {
        return value;
      }

    } catch (error) {
      // Use the default button position.
    }

    return null;
  }

  function saveButtonPosition(left, top) {
    localStorage.setItem(
      POSITION_KEY,
      JSON.stringify({ left, top })
    );
  }

  function applySavedButtonPosition(button) {
    const position = readButtonPosition();

    if (!position) return;

    const maxLeft = Math.max(
      0,
      window.innerWidth - button.offsetWidth
    );

    const maxTop = Math.max(
      0,
      window.innerHeight - button.offsetHeight
    );

    const left = Math.min(
      Math.max(0, position.left),
      maxLeft
    );

    const top = Math.min(
      Math.max(0, position.top),
      maxTop
    );

    button.classList.add("is-positioned");
    button.style.left = left + "px";
    button.style.top = top + "px";
  }


  /* =====================================================
     3. HELPER FUNCTIONS
  ===================================================== */

  function escapeHTML(value) {
    return String(value ?? "").replace(
      /[&<>"']/g,
      character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[character]
    );
  }

  function showNotice(message) {
    const toast = $("#toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showNotice.timer);

    showNotice.timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2300);
  }


  /* =====================================================
     4. GET CURRENT DETAIL PAGE RESOURCE
  ===================================================== */

  function currentPageProduct() {
    const params = new URLSearchParams(location.search);
    const id = params.get("product");

    const product =
      window.REV_PRODUCTS &&
      window.REV_PRODUCTS[id];

    if (!product) return null;

    return {
      id,
      name: product.name,
      category: product.category,
      url: `product.html?product=${encodeURIComponent(id)}`
    };
  }


  /* =====================================================
     5. ADD SAVE BUTTONS TO RESOURCE CARDS
  ===================================================== */

  function addSaveButtonsToCards() {
    $$(".product-card").forEach(card => {
      const addButton = $("[data-add]", card);
      const title = $("h3", card);
      const actions = $(".product-actions", card);

      if (
        !addButton ||
        !title ||
        !actions ||
        $(".save-resource-button", actions)
      ) {
        return;
      }

      const id = addButton.dataset.add;
      const category =
        card.dataset.category || "Learning resource";

      const button = document.createElement("button");

      button.type = "button";
      button.className = "save-resource-button";
      button.dataset.saveResource = id;

      button.innerHTML = `
        <span class="save-heart" aria-hidden="true">♡</span>
        <span>Save</span>
      `;

      button.setAttribute(
        "aria-label",
        `Save ${title.textContent.trim()}`
      );

      button.dataset.resourceName =
        title.textContent.trim();

      button.dataset.resourceCategory = category;

      button.dataset.resourceUrl =
        `product.html?product=${encodeURIComponent(id)}`;

      actions.insertBefore(button, addButton);
    });
  }


  /* =====================================================
     6. ADD SAVE BUTTON TO RESOURCE DETAIL PAGE
  ===================================================== */

  function addDetailSaveButton() {
    const product = currentPageProduct();
    const priceRow = $(".detail-price-row");

    if (
      !product ||
      !priceRow ||
      $(".detail-save-button", priceRow)
    ) {
      return;
    }

    const button = document.createElement("button");

    button.type = "button";
    button.className =
      "save-resource-button detail-save-button";

    button.dataset.saveResource = product.id;
    button.dataset.resourceName = product.name;
    button.dataset.resourceCategory =
      product.category || "Learning resource";

    button.dataset.resourceUrl = product.url;

    button.innerHTML = `
      <span class="save-heart" aria-hidden="true">♡</span>
      <span>Save resource</span>
    `;

    priceRow.appendChild(button);
  }


  /* =====================================================
     7. UPDATE SAVED RESOURCE COUNTER
  ===================================================== */

  function renderCount() {
    const count = $("#savedResourceCount");

    if (count) {
      count.textContent = saved.length;
    }

    const button = $("#savedResourceToggle");

    if (button) {
      button.setAttribute(
        "aria-label",
        `Open saved resources, ${saved.length} saved`
      );
    }
  }


  /* =====================================================
     8. DISPLAY SAVED RESOURCES
  ===================================================== */

  function renderSaved() {
    const container = $("#savedResourceItems");

    if (!container) return;

    if (!saved.length) {
      container.innerHTML = `
        <div class="saved-empty">
          <span>♡</span>
          <strong>No saved resources yet.</strong>
          <br>
          Use the Save button on a resource to keep it here.
        </div>
      `;

    } else {
      container.innerHTML = saved.map(item => `
        <article class="saved-item">

          <div class="saved-item-copy">
            <strong>${escapeHTML(item.name)}</strong>
            <small>
              ${escapeHTML(item.category || "Learning resource")}
            </small>
          </div>

          <div class="saved-item-actions">
            <a href="${escapeHTML(item.url || "#shop")}">
              View
            </a>

            <button
              type="button"
              data-unsave="${escapeHTML(item.id)}"
              aria-label="Remove ${escapeHTML(item.name)} from saved resources">
              Remove
            </button>
          </div>

        </article>
      `).join("");
    }

    renderCount();
  }


  /* =====================================================
     9. UPDATE SAVE BUTTON APPEARANCE
  ===================================================== */

  function setSavedButtonState(button) {
    const isSaved = saved.some(
      item => item.id === button.dataset.saveResource
    );

    button.classList.toggle("is-saved", isSaved);

    button.setAttribute(
      "aria-pressed",
      String(isSaved)
    );

    const heart = $(".save-heart", button);
    const label = $("span:last-child", button);

    if (heart) {
      heart.textContent = isSaved ? "♥" : "♡";
    }

    if (label) {
      label.textContent =
        button.classList.contains("detail-save-button")
          ? (isSaved ? "Saved" : "Save resource")
          : (isSaved ? "Saved" : "Save");
    }
  }

  function refreshSaveButtons() {
    $$("[data-save-resource]").forEach(
      setSavedButtonState
    );
  }


  /* =====================================================
     10. OPEN AND CLOSE SAVED DRAWER
  ===================================================== */

  function openSaved() {
    const drawer = $("#savedResourceDrawer");
    const backdrop = $("#savedResourceBackdrop");
    const toggle = $("#savedResourceToggle");

    drawer?.classList.add("open");
    drawer?.setAttribute("aria-hidden", "false");

    backdrop?.classList.add("show");

    toggle?.setAttribute("aria-expanded", "true");
  }

  function closeSaved() {
    const drawer = $("#savedResourceDrawer");
    const backdrop = $("#savedResourceBackdrop");
    const toggle = $("#savedResourceToggle");

    drawer?.classList.remove("open");
    drawer?.setAttribute("aria-hidden", "true");

    backdrop?.classList.remove("show");

    toggle?.setAttribute("aria-expanded", "false");
  }


  /* =====================================================
     11. CREATE SAVED RESOURCES INTERFACE
  ===================================================== */

  function addInterface() {
    if ($("#savedResourceToggle")) return;

    const toggle = document.createElement("button");

    toggle.type = "button";
    toggle.id = "savedResourceToggle";
    toggle.className = "saved-resource-button";

    toggle.setAttribute(
      "aria-controls",
      "savedResourceDrawer"
    );

    toggle.setAttribute("aria-expanded", "false");

    toggle.innerHTML = `
      <span class="saved-resource-icon" aria-hidden="true">♡</span>
      <span>Saved</span>
      <span class="saved-resource-count" id="savedResourceCount">0</span>
    `;

    const backdrop = document.createElement("div");

    backdrop.id = "savedResourceBackdrop";
    backdrop.className = "saved-backdrop";

    const drawer = document.createElement("aside");

    drawer.id = "savedResourceDrawer";
    drawer.className = "saved-drawer";

    drawer.setAttribute(
      "aria-label",
      "Saved resources"
    );

    drawer.setAttribute("aria-hidden", "true");

    drawer.innerHTML = `
      <div class="saved-drawer-head">

        <div>
          <span class="eyebrow">YOUR LIBRARY</span>
          <h2>Saved resources</h2>
          <p>
            Your bookmarked learning resources,
            all in one place.
          </p>
        </div>

        <button
          type="button"
          id="savedResourceClose"
          aria-label="Close saved resources">
          ×
        </button>

      </div>

      <div class="saved-items" id="savedResourceItems"></div>

      <div class="saved-drawer-foot">
        Saved resources stay in this browser, even when
        you move between the shop and resource detail pages.
      </div>
    `;

    document.body.append(
      backdrop,
      drawer,
      toggle
    );

    applySavedButtonPosition(toggle);
    makeSavedButtonDraggable(toggle);
  }


  /* =====================================================
     12. MAKE SAVED BUTTON DRAGGABLE
  ===================================================== */

function makeSavedButtonDraggable(button) {
  let pointerStartX = 0;
  let pointerStartY = 0;

  let buttonStartX = 0;
  let buttonStartY = 0;

  let dragging = false;
  let moved = false;

  button.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;

    const rect = button.getBoundingClientRect();

    pointerStartX = event.clientX;
    pointerStartY = event.clientY;

    buttonStartX = rect.left;
    buttonStartY = rect.top;

    dragging = true;
    moved = false;

    button.style.setProperty(
      "position",
      "fixed",
      "important"
    );

    button.style.setProperty(
      "left",
      rect.left + "px",
      "important"
    );

    button.style.setProperty(
      "top",
      rect.top + "px",
      "important"
    );

    button.style.setProperty(
      "right",
      "auto",
      "important"
    );

    button.style.setProperty(
      "bottom",
      "auto",
      "important"
    );

    button.style.setProperty(
      "transform",
      "none",
      "important"
    );

    button.classList.add("is-positioned");

    button.setPointerCapture(event.pointerId);
  });

  button.addEventListener("pointermove", event => {
    if (!dragging) return;

    const differenceX =
      event.clientX - pointerStartX;

    const differenceY =
      event.clientY - pointerStartY;

    if (
      Math.abs(differenceX) > 5 ||
      Math.abs(differenceY) > 5
    ) {
      moved = true;
    }

    if (!moved) return;

    button.classList.add("is-dragging");

    const maxLeft =
      window.innerWidth - button.offsetWidth;

    const maxTop =
      window.innerHeight - button.offsetHeight;

    const newLeft = Math.max(
      0,
      Math.min(
        maxLeft,
        buttonStartX + differenceX
      )
    );

    const newTop = Math.max(
      0,
      Math.min(
        maxTop,
        buttonStartY + differenceY
      )
    );

    button.style.setProperty(
      "left",
      newLeft + "px",
      "important"
    );

    button.style.setProperty(
      "top",
      newTop + "px",
      "important"
    );
  });

  function finishDragging() {
    if (!dragging) return;

    dragging = false;

    button.classList.remove("is-dragging");

    if (moved) {
      const rect = button.getBoundingClientRect();

      saveButtonPosition(
        rect.left,
        rect.top
      );

      suppressNextClick = true;

      setTimeout(() => {
        suppressNextClick = false;
      }, 300);
    }
  }

  button.addEventListener("pointerup", finishDragging);
  button.addEventListener("pointercancel", finishDragging);
}


  /* =====================================================
     13. HANDLE BUTTON CLICKS
  ===================================================== */

  document.addEventListener("click", event => {

    if (suppressNextClick) {
      event.preventDefault();
      event.stopPropagation();
      suppressNextClick = false;
      return;
    }

    const saveButton =
      event.target.closest("[data-save-resource]");

    if (saveButton) {
      const id = saveButton.dataset.saveResource;

      const exists = saved.some(
        item => item.id === id
      );

      if (exists) {
        saved = saved.filter(
          item => item.id !== id
        );

        showNotice("Removed from saved resources.");

      } else {
        saved.push({
          id,
          name:
            saveButton.dataset.resourceName || id,

          category:
            saveButton.dataset.resourceCategory ||
            "Learning resource",

          url:
            saveButton.dataset.resourceUrl ||
            `product.html?product=${encodeURIComponent(id)}`
        });

        showNotice("Saved to your resources.");
      }

      persist();
      renderSaved();
      refreshSaveButtons();

      return;
    }


    if (
      event.target.closest("#savedResourceToggle")
    ) {
      openSaved();
      return;
    }


    if (
      event.target.closest("#savedResourceClose") ||
      event.target.id === "savedResourceBackdrop"
    ) {
      closeSaved();
      return;
    }


    const removeButton =
      event.target.closest("[data-unsave]");

    if (removeButton) {
      saved = saved.filter(
        item => item.id !== removeButton.dataset.unsave
      );

      persist();
      renderSaved();
      refreshSaveButtons();

      showNotice(
        "Resource removed from your saved list."
      );
    }

  });


  /* =====================================================
     14. CLOSE WITH ESCAPE
  ===================================================== */

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeSaved();
    }
  });


  /* =====================================================
     15. KEEP BUTTON INSIDE THE SCREEN ON RESIZE
  ===================================================== */

  window.addEventListener("resize", () => {
    const button = $("#savedResourceToggle");

    if (!button || !button.classList.contains("is-positioned")) {
      return;
    }

    const rect = button.getBoundingClientRect();

    const maxLeft = Math.max(
      0,
      window.innerWidth - button.offsetWidth
    );

    const maxTop = Math.max(
      0,
      window.innerHeight - button.offsetHeight
    );

    const left = Math.min(rect.left, maxLeft);
    const top = Math.min(rect.top, maxTop);

    button.style.left = left + "px";
    button.style.top = top + "px";

    saveButtonPosition(left, top);
  });


  /* =====================================================
     16. START SAVED RESOURCES
  ===================================================== */

  addInterface();
  addSaveButtonsToCards();
  addDetailSaveButton();

  renderSaved();
  refreshSaveButtons();

})();