/**
 * ==========================================================================
 * WRAPPED CLAY — AUTOMATED RETAIL ENGINE & SPATIAL CONTROLLER
 * ==========================================================================
 */

// Define your real product names and image configurations here
const LUXURY_DATABASE = {
  flatRateCost: 10.0,
  activeCart: [],
  catalogItems: [
    {
      id: 1,
      title: "Death Grin Case",
      heroThumb: "pictues/pic1_1.jpg",
    },
    {
      id: 2,
      title: "Carl",
      heroThumb: "images/clay2_pos1.jpg",
    },
    {
      id: 3,
      title: "Molly Case",
      heroThumb: "images/clay3_pos1.jpg",
    },
    {
      id: 4,
      title: "Back From Dead Case",
      heroThumb: "images/clay4_pos1.jpg",
    },
    {
      id: 5,
      title: "Ugly SpongeBob Case",
      heroThumb: "images/clay5_pos1.jpg",
    },
    {
      id: 6,
      title: "Poison Kiss Case",
      heroThumb: "images/clay6_pos1.jpg",
    },
    {
      id: 7,
      title: "Nerd Case",
      heroThumb: "images/clay7_pos1.jpg",
    },
    {
      id: 8,
      title: "Tweaked Out Case",
      heroThumb: "images/clay8_pos1.jpg",
    },
    {
      id: 9,
      title: "Lighter McQueen Case",
      heroThumb: "images/clay9_pos1.jpg",
    },
    {
      id: 10,
      title: "Stalker Case",
      heroThumb: "images/clay10_pos1.jpg",
    },
    {
      id: 11,
      title: "pimp Case",
      heroThumb: "images/clay11_pos1.jpg",
    },
  ],
};

document.addEventListener("DOMContentLoaded", () => {
  initializeLocalState();
});

/* ==========================================================================
   1. MULTI-ANGLE VISUAL SLIDER (SPATIAL VIEWER)
   ========================================================================== */
function moveSlide(element, directionalStep) {
  const productCard = element.closest(".luxury-product-card");
  const imageRail = productCard.querySelector(".spatial-image-rail");
  const dotIndicators = productCard.querySelectorAll(".dot-indicator");

  let currentPosition =
    parseInt(productCard.getAttribute("data-current-pos")) || 0;
  currentPosition += directionalStep;

  if (currentPosition < 0) {
    currentPosition = 2;
  } else if (currentPosition > 2) {
    currentPosition = 0;
  }

  productCard.setAttribute("data-current-pos", currentPosition);

  const transformTranslationPercentage = currentPosition * -33.3333;
  imageRail.style.transform = `translateX(${transformTranslationPercentage}%)`;

  dotIndicators.forEach((dot, index) => {
    if (index === currentPosition) {
      dot.classList.add("active-view");
    } else {
      dot.classList.remove("active-view");
    }
  });
}

/* ==========================================================================
   2. LUXURY DRAWER MECHANICS (OPEN/CLOSE NAVIGATION)
   ========================================================================== */
function toggleLuxuryCart(shouldOpen) {
  const cartDrawerNode = document.getElementById("luxury-cart");
  const blurOverlayNode = document.getElementById("global-blur-overlay");

  if (shouldOpen) {
    cartDrawerNode.classList.add("active-drawer");
    blurOverlayNode.classList.add("active-blur");
    document.body.style.overflow = "hidden";
  } else {
    cartDrawerNode.classList.remove("active-drawer");
    blurOverlayNode.classList.remove("active-blur");
    document.body.style.overflow = "";
  }
}

/* ==========================================================================
   3. REACTIVE LUXURY CART ENGINE
   ========================================================================== */
function appendItemToGlobalCart(artifactId) {
  const targetCatalogObject = LUXURY_DATABASE.catalogItems.find(
    (item) => item.id === artifactId,
  );

  if (!targetCatalogObject) return;

  const existingNodeReference = LUXURY_DATABASE.activeCart.find(
    (node) => node.id === artifactId,
  );

  if (existingNodeReference) {
    existingNodeReference.quantity += 1;
  } else {
    LUXURY_DATABASE.activeCart.push({
      id: targetCatalogObject.id,
      title: targetCatalogObject.title,
      cost: LUXURY_DATABASE.flatRateCost,
      thumb: targetCatalogObject.heroThumb,
      quantity: 1,
    });
  }

  commitCartSynchronizerPipeline();
  toggleLuxuryCart(true);
}

function removeNodeFromGlobalCart(artifactId) {
  LUXURY_DATABASE.activeCart = LUXURY_DATABASE.activeCart.filter(
    (node) => node.id !== artifactId,
  );
  commitCartSynchronizerPipeline();
}

function commitCartSynchronizerPipeline() {
  localStorage.setItem(
    "wrapped_clay_cart",
    JSON.stringify(LUXURY_DATABASE.activeCart),
  );
  renderCartInterfaceNodes();
}

function renderCartInterfaceNodes() {
  const cartStackContainer = document.getElementById("luxury-cart-stack");
  const globalCountIndicator = document.getElementById("global-cart-counter");
  const footerCountString = document.getElementById("cart-item-count-string");
  const globalSubtotalIndicator = document.getElementById(
    "subtotal-display-value",
  );

  cartStackContainer.innerHTML = "";

  let runningAccumulatedCostTotal = 0;
  let runningAccumulatedItemsTotal = 0;

  LUXURY_DATABASE.activeCart.forEach((cartNode) => {
    const structuralRowCost = cartNode.cost * cartNode.quantity;
    runningAccumulatedCostTotal += structuralRowCost;
    runningAccumulatedItemsTotal += cartNode.quantity;

    // Fixed image processing pipeline matching Screenshot 2026-06-18 162114.png layout
    const individualMarkupTemplate = `
            <div class="cart-item-node">
                <div class="cart-node-image-frame">
                    <img src="${cartNode.thumb}" alt="${cartNode.title}" onerror="this.src='https://via.placeholder.com/70x70?text=Clay'">
                </div>
                <div class="node-details">
                    <h4>${cartNode.title}</h4>
                    <p>${cartNode.quantity} × $${cartNode.cost.toFixed(2)}</p>
                </div>
                <button class="btn-remove-node" onclick="removeNodeFromGlobalCart(${cartNode.id})" title="Excise Node">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `;
    cartStackContainer.insertAdjacentHTML(
      "beforeend",
      individualMarkupTemplate,
    );
  });

  if (LUXURY_DATABASE.activeCart.length === 0) {
    cartStackContainer.innerHTML = `
            <div style="text-align: center; padding: 4rem 0; color: #A0A0A0; font-weight: 300; font-size: 0.9rem; letter-spacing: 0.05em;">
                <p>Your curation stack is empty.</p>
            </div>
        `;
  }

  globalCountIndicator.innerText = runningAccumulatedItemsTotal;
  footerCountString.innerText = `${runningAccumulatedItemsTotal} item${runningAccumulatedItemsTotal === 1 ? "" : "s"}`;
  globalSubtotalIndicator.innerText = `$${runningAccumulatedCostTotal.toFixed(2)}`;
}

function initializeLocalState() {
  const historicalCacheString = localStorage.getItem("wrapped_clay_cart");
  if (historicalCacheString) {
    try {
      LUXURY_DATABASE.activeCart = JSON.parse(historicalCacheString);
    } catch (error) {
      LUXURY_DATABASE.activeCart = [];
    }
  }
  renderCartInterfaceNodes();
}

/* ==========================================================================
   4. WHATSAPP COMMERCIAL TRANSFERS
   ========================================================================== */
function executeWhatsAppCheckout() {
  if (LUXURY_DATABASE.activeCart.length === 0) {
    alert(
      "Your trade catalog compilation is empty. Please select artifacts to construct an order layout.",
    );
    return;
  }

  const studioPhoneLine = "96176697215";
  let dynamicTextReceiptBuffer = `🏢 *COMMERCIAL PURCHASE ORDER — WRAPPED CLAY*\n`;
  dynamicTextReceiptBuffer += `--------------------------------------------------------\n\n`;
  dynamicTextReceiptBuffer += `• *Order Routing Date:* 2026 Procurement Cycle\n\n`;
  dynamicTextReceiptBuffer += `*REQUESTED SPECIFICATIONS:*\n`;
  dynamicTextReceiptBuffer += `============================\n\n`;

  let compiledPricingAggregationMetric = 0;

  LUXURY_DATABASE.activeCart.forEach((node, index) => {
    const itemLineCostTotal = node.cost * node.quantity;
    compiledPricingAggregationMetric += itemLineCostTotal;
    dynamicTextReceiptBuffer += `*Item SKU [0${index + 1}]:* ${node.title}\n`;
    dynamicTextReceiptBuffer += `  - Units Requested: ${node.quantity}\n`;
    dynamicTextReceiptBuffer += `  - Trade Assessment: $${itemLineCostTotal.toFixed(2)}\n\n`;
  });

  dynamicTextReceiptBuffer += `--------------------------------------------------------\n`;
  dynamicTextReceiptBuffer += `*Subtotal Commercial Valuation:* $${compiledPricingAggregationMetric.toFixed(2)}\n`;
  dynamicTextReceiptBuffer += `*Freight Packing & Commercial Crating:* COMPLIMENTARY\n\n`;

  const safelyEncodedMessageStream = encodeURIComponent(
    dynamicTextReceiptBuffer,
  );
  const universalAPIEndpointURI = `https://api.whatsapp.com/send?phone=${studioPhoneLine}&text=${safelyEncodedMessageStream}`;

  window.open(universalAPIEndpointURI, "_blank");
}
