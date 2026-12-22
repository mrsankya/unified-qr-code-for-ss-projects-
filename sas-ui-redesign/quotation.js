/* =========================================================
   SAS PROJECTS & TECH SOLUTIONS — INTERACTIVE QUOTATION BUILDER
   Categorized Service Checklist & Executive Multi-Page PDF Proposal
   ========================================================= */

const quotationState = {
  quoteId: "",
  selectedTierId: "standard", // Default to recommended Standard tier; tap to deselect for à la carte
  selectedServiceIds: [],
  serviceQuantities: {
    "additional-webpages": 1
  },
  maintenanceId: "none",
  hostingId: "none",
  includeDomain: false,
  includeExternalApis: false,
  customItems: [] // { id, name, price }
};

function generateQuoteId() {
  const now = new Date();
  const y = now.getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SAS-${y}-Q-${rand}`;
}

function formatINR(num, usePdfPrefix = false) {
  const formatted = Number(num || 0).toLocaleString("en-IN");
  return usePdfPrefix ? `Rs. ${formatted}` : `₹${formatted}`;
}

function formatRange(minVal, maxVal, suffix = "", usePdfPrefix = false) {
  if (minVal === 0 && maxVal === 0) {
    return usePdfPrefix ? "Rs. 0" : "₹0";
  }
  const dash = usePdfPrefix ? " - " : "–";
  if (minVal === maxVal) {
    return `${formatINR(minVal, usePdfPrefix)}${suffix}`;
  }
  return `${formatINR(minVal, usePdfPrefix)}${dash}${formatINR(maxVal, usePdfPrefix)}${suffix}`;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getAllCatalogServices() {
  const list = [];
  if (!QUOTATION_CATALOG || !Array.isArray(QUOTATION_CATALOG.serviceCategories)) {
    return list;
  }
  QUOTATION_CATALOG.serviceCategories.forEach(cat => {
    cat.items.forEach(item => {
      list.push({
        ...item,
        categoryId: cat.id,
        categoryTitle: cat.title
      });
    });
  });
  return list;
}

function getServiceQty(serviceId) {
  const raw = quotationState.serviceQuantities[serviceId];
  const parsed = parseInt(raw, 10);
  if (isNaN(parsed) || parsed < 1) return 1;
  return parsed;
}

// ---------------------------------------------------------
// Modal Open / Close / Reset
// ---------------------------------------------------------
function openQuotationModal() {
  if (!quotationState.quoteId) {
    quotationState.quoteId = generateQuoteId();
  }
  renderQuotationBuilder();
  if (typeof openSheet === "function") {
    openSheet("quotation-modal");
  } else {
    const el = document.getElementById("quotation-modal");
    if (el) {
      el.classList.remove("hidden-sheet");
      document.body.style.overflow = "hidden";
    }
  }
  if (window.lucide) window.lucide.createIcons();
}

function closeQuotationModal() {
  if (typeof closeSheet === "function") {
    closeSheet("quotation-modal");
  } else {
    const el = document.getElementById("quotation-modal");
    if (el) {
      el.classList.add("hidden-sheet");
      document.body.style.overflow = "";
    }
  }
}

function resetQuotationBuilder() {
  quotationState.quoteId = generateQuoteId();
  quotationState.selectedTierId = "standard";
  quotationState.selectedServiceIds = [];
  quotationState.serviceQuantities = { "additional-webpages": 1 };
  quotationState.maintenanceId = "none";
  quotationState.hostingId = "none";
  quotationState.includeDomain = false;
  quotationState.includeExternalApis = false;
  quotationState.customItems = [];

  [
    "quote-client-name",
    "quote-client-company",
    "quote-client-phone",
    "quote-client-email",
    "quote-project-title",
    "custom-item-name",
    "custom-item-price"
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });

  renderQuotationBuilder();
  if (typeof showPortalToast === "function") {
    showPortalToast("Quotation reset to default.");
  }
}

// ---------------------------------------------------------
// Selection Handlers
// ---------------------------------------------------------
function selectQuoteTier(tierId) {
  quotationState.selectedTierId = quotationState.selectedTierId === tierId ? null : tierId;
  renderQuotationBuilder();
}

function toggleQuoteService(serviceId) {
  const idx = quotationState.selectedServiceIds.indexOf(serviceId);
  if (idx > -1) {
    quotationState.selectedServiceIds.splice(idx, 1);
  } else {
    quotationState.selectedServiceIds.push(serviceId);
    if (!quotationState.serviceQuantities[serviceId]) {
      quotationState.serviceQuantities[serviceId] = 1;
    }
  }
  renderQuotationBuilder();
}

function adjustServiceQty(serviceId, delta, event) {
  if (event && typeof event.stopPropagation === "function") {
    event.stopPropagation();
  }
  const svc = getAllCatalogServices().find(s => s.id === serviceId);
  const minQty = (svc && svc.minQty) || 1;
  const maxQty = (svc && svc.maxQty) || 20;
  const current = getServiceQty(serviceId);
  const next = Math.max(minQty, Math.min(maxQty, current + delta));
  quotationState.serviceQuantities[serviceId] = next;

  // Auto-select the service if the user taps + to add pages
  if (!quotationState.selectedServiceIds.includes(serviceId) && delta > 0) {
    quotationState.selectedServiceIds.push(serviceId);
  }
  renderQuotationBuilder();
}

function selectMaintenancePlan(planId) {
  quotationState.maintenanceId = planId;
  renderQuotationBuilder();
}

function selectHostingPlan(planId) {
  quotationState.hostingId = planId;
  renderQuotationBuilder();
}

function toggleDomainAddon() {
  quotationState.includeDomain = !quotationState.includeDomain;
  renderQuotationBuilder();
}

function toggleExternalApisAddon() {
  quotationState.includeExternalApis = !quotationState.includeExternalApis;
  renderQuotationBuilder();
}

function addCustomQuoteItem() {
  const nameInput = document.getElementById("custom-item-name");
  const priceInput = document.getElementById("custom-item-price");
  if (!nameInput) return;

  const name = nameInput.value.trim();
  if (!name) {
    if (typeof showPortalToast === "function") {
      showPortalToast("Enter a requirement description first.");
    }
    nameInput.focus();
    return;
  }

  const rawPrice = priceInput ? parseFloat(priceInput.value) : 0;
  const price = !isNaN(rawPrice) && rawPrice > 0 ? Math.round(rawPrice) : 0;

  quotationState.customItems.push({
    id: `custom-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name,
    price
  });

  nameInput.value = "";
  if (priceInput) priceInput.value = "";
  renderQuotationBuilder();
}

function removeCustomQuoteItem(itemId) {
  quotationState.customItems = quotationState.customItems.filter(i => i.id !== itemId);
  renderQuotationBuilder();
}

// ---------------------------------------------------------
// Quotation Calculation Engine
// ---------------------------------------------------------
function computeQuotationTotals() {
  let oneTimeMin = 0;
  let oneTimeMax = 0;
  let monthlyMin = 0;
  let monthlyMax = 0;
  let annualMin = 0;
  let annualMax = 0;

  const tier = QUOTATION_CATALOG.tiers.find(t => t.id === quotationState.selectedTierId) || null;
  if (tier) {
    oneTimeMin += tier.minPrice;
    oneTimeMax += tier.maxPrice;
  }

  const allServices = getAllCatalogServices();
  const selectedServices = allServices
    .filter(s => quotationState.selectedServiceIds.includes(s.id))
    .map(s => {
      const qty = s.hasQuantity ? getServiceQty(s.id) : 1;
      const lineMin = s.minPrice * qty;
      const lineMax = s.maxPrice * qty;
      oneTimeMin += lineMin;
      oneTimeMax += lineMax;
      return {
        ...s,
        qty,
        lineMin,
        lineMax
      };
    });

  quotationState.customItems.forEach(item => {
    if (item.price > 0) {
      oneTimeMin += item.price;
      oneTimeMax += item.price;
    }
  });

  const maintenance = QUOTATION_CATALOG.maintenancePlans.find(m => m.id === quotationState.maintenanceId) || QUOTATION_CATALOG.maintenancePlans[0];
  if (maintenance && maintenance.minPrice > 0) {
    monthlyMin += maintenance.minPrice;
    monthlyMax += maintenance.maxPrice;
  }

  const hosting = QUOTATION_CATALOG.hostingPlans.find(h => h.id === quotationState.hostingId) || QUOTATION_CATALOG.hostingPlans[0];
  if (hosting && hosting.minPrice > 0) {
    monthlyMin += hosting.minPrice;
    monthlyMax += hosting.maxPrice;
  }

  const domain = quotationState.includeDomain ? QUOTATION_CATALOG.domainAddon : null;
  if (domain) {
    annualMin += domain.minPrice;
    annualMax += domain.maxPrice;
  }

  const externalApis = quotationState.includeExternalApis ? QUOTATION_CATALOG.externalApisAddon : null;

  let timeline = "TBD";
  if (tier) {
    timeline = selectedServices.length >= 2 ? `${tier.timeline} (+features)` : tier.timeline;
  } else if (selectedServices.length > 0 || quotationState.customItems.length > 0) {
    const totalScopeUnits = selectedServices.length + quotationState.customItems.length;
    if (totalScopeUnits <= 2) timeline = "3–7 Days";
    else if (totalScopeUnits <= 5) timeline = "7–14 Days";
    else timeline = "2–4 Weeks";
  }

  const revisions = tier ? tier.revisions : "2 Design Revisions";
  const warranty = tier ? tier.warranty : "7-Day Bug Warranty";

  const selectedCount =
    (tier ? 1 : 0) +
    selectedServices.length +
    quotationState.customItems.length +
    (maintenance && maintenance.minPrice > 0 ? 1 : 0) +
    (hosting && hosting.minPrice > 0 ? 1 : 0) +
    (domain ? 1 : 0) +
    (externalApis ? 1 : 0);

  const hasAnySelection = selectedCount > 0;

  return {
    tier,
    selectedServices,
    maintenance,
    hosting,
    domain,
    externalApis,
    customItems: quotationState.customItems,
    oneTimeMin,
    oneTimeMax,
    monthlyMin,
    monthlyMax,
    annualMin,
    annualMax,
    timeline,
    revisions,
    warranty,
    selectedCount,
    hasAnySelection
  };
}

// ---------------------------------------------------------
// UI Renderer
// ---------------------------------------------------------
function renderQuotationBuilder() {
  const idBadge = document.getElementById("quote-id-badge");
  if (idBadge) idBadge.innerText = quotationState.quoteId;

  // 1. Render Base Project Tiers
  const tiersGrid = document.getElementById("quote-tiers-grid");
  if (tiersGrid) {
    tiersGrid.innerHTML = QUOTATION_CATALOG.tiers.map(t => {
      const isSelected = quotationState.selectedTierId === t.id;
      return `
        <button type="button" onclick="selectQuoteTier('${t.id}')" class="quote-tier-card ${isSelected ? "selected" : ""}">
          <div>
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-[9px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">${t.tag || t.subtitle}</span>
              ${t.recommended
                ? `<span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${isSelected ? "bg-emerald-500 text-white" : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"}">Popular</span>`
                : `<span class="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${isSelected ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 dark:border-slate-600"}">
                    ${isSelected ? `<i data-lucide="check" class="w-2.5 h-2.5"></i>` : ""}
                   </span>`
              }
            </div>
            <div class="font-extrabold text-sm font-heading tracking-wide text-primary-text">${t.name}</div>
            <div class="text-lg font-extrabold font-heading text-primary-text tracking-tight mt-0.5">
              ${formatRange(t.minPrice, t.maxPrice)}
            </div>
            <p class="text-[11px] font-semibold text-secondary-text">Timeline: ${t.timeline}</p>

            <ul class="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-[11px] text-primary-text">
              ${t.features.map(f => `
                <li class="flex items-start gap-1.5 leading-snug">
                  <i data-lucide="check" class="w-3 h-3 text-emerald-500 flex-shrink-0 mt-0.5"></i>
                  <span>${f}</span>
                </li>
              `).join("")}
            </ul>
          </div>

          <div class="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-secondary-text font-semibold">
            <span>${t.revisions}</span>
            <span>${t.warranty}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  // 2. Render Categorized Checkbox Service List
  const categoriesContainer = document.getElementById("quote-services-categories");
  if (categoriesContainer) {
    const accentClasses = {
      blue: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
      indigo: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400",
      emerald: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
      amber: "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    };

    categoriesContainer.innerHTML = QUOTATION_CATALOG.serviceCategories.map(cat => {
      const catSelectedCount = cat.items.filter(item => quotationState.selectedServiceIds.includes(item.id)).length;
      const iconClass = accentClasses[cat.accent] || accentClasses.blue;

      return `
        <div class="quote-category-card">
          <div class="quote-category-header">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-7 h-7 rounded-lg ${iconClass} flex items-center justify-center flex-shrink-0">
                <i data-lucide="${cat.icon}" class="w-3.5 h-3.5"></i>
              </div>
              <div class="min-w-0">
                <h5 class="font-extrabold text-xs text-primary-text leading-tight">${cat.title}</h5>
                <p class="text-[10px] text-secondary-text truncate">${cat.subtitle}</p>
              </div>
            </div>
            <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full flex-shrink-0 ${catSelectedCount > 0 ? "bg-emerald-500 text-white" : "portal-pill text-secondary-text"}">
              ${catSelectedCount}/${cat.items.length} selected
            </span>
          </div>

          <div>
            ${cat.items.map(item => {
              const isChecked = quotationState.selectedServiceIds.includes(item.id);
              const qty = item.hasQuantity ? getServiceQty(item.id) : 1;
              const unitSuffix = item.hasQuantity ? ` / ${item.unitLabel || "unit"}` : "";
              const totalLineText = item.hasQuantity && isChecked && qty > 1
                ? `<div class="text-[10px] font-bold text-blue-600 dark:text-blue-400 mt-0.5">Total (${qty}x): ${formatRange(item.minPrice * qty, item.maxPrice * qty)}</div>`
                : "";

              return `
                <div role="checkbox" aria-checked="${isChecked}" tabindex="0"
                     onclick="toggleQuoteService('${item.id}')"
                     onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleQuoteService('${item.id}');}"
                     class="quote-check-row ${isChecked ? "checked" : ""}">
                  <div class="flex items-start gap-2.5 min-w-0 flex-1">
                    <span class="quote-checkbox-box ${isChecked ? "checked" : ""}">
                      ${isChecked ? `<i data-lucide="check" class="w-3 h-3"></i>` : ""}
                    </span>
                    <div class="min-w-0 flex-1">
                      <p class="font-bold text-xs text-primary-text leading-snug">${item.name}</p>
                      <p class="text-[10px] text-secondary-text mt-0.5 leading-relaxed">${item.desc}</p>
                      ${item.hasQuantity ? `
                        <div class="mt-2 flex items-center gap-2 flex-wrap" onclick="event.stopPropagation()">
                          <span class="text-[10px] font-semibold text-secondary-text">Pages Qty:</span>
                          <div class="quote-qty-stepper">
                            <button type="button" onclick="adjustServiceQty('${item.id}', -1, event)" class="quote-qty-btn" aria-label="Decrease pages">−</button>
                            <span id="qty-val-${item.id}" class="quote-qty-val text-primary-text">${qty}</span>
                            <button type="button" onclick="adjustServiceQty('${item.id}', 1, event)" class="quote-qty-btn" aria-label="Increase pages">+</button>
                          </div>
                          <span class="text-[10px] text-secondary-text">(1–${item.maxQty || 20})</span>
                        </div>
                      ` : ""}
                    </div>
                  </div>
                  <div class="text-right flex-shrink-0 pl-2">
                    <div class="text-[11px] font-extrabold ${isChecked ? "text-emerald-600 dark:text-emerald-400" : "text-primary-text"}">
                      ${formatRange(item.minPrice, item.maxPrice, unitSuffix)}
                    </div>
                    ${totalLineText}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }).join("");
  }

  // Update services checked badge
  const servicesBadge = document.getElementById("quote-selected-services-badge");
  if (servicesBadge) {
    const count = quotationState.selectedServiceIds.length;
    servicesBadge.innerText = `${count} ${count === 1 ? "service" : "services"} checked`;
  }

  // 3. Render Monthly Maintenance
  const maintList = document.getElementById("quote-maintenance-list");
  if (maintList) {
    maintList.innerHTML = QUOTATION_CATALOG.maintenancePlans.map(m => {
      const isSelected = quotationState.maintenanceId === m.id;
      const priceText = m.minPrice === 0 ? "₹0" : formatRange(m.minPrice, m.maxPrice, " / mo");
      return `
        <button type="button" onclick="selectMaintenancePlan('${m.id}')" class="w-full quote-option-card ${isSelected ? "selected" : ""} flex items-start justify-between gap-2.5">
          <div class="flex items-start gap-2 min-w-0">
            <span class="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${isSelected ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-400"}">
              ${isSelected ? `<i data-lucide="check" class="w-2.5 h-2.5"></i>` : ""}
            </span>
            <div class="min-w-0 text-left">
              <p class="font-bold text-xs text-primary-text">${m.name}</p>
              <p class="text-[10px] text-secondary-text leading-relaxed mt-0.5">${m.desc}</p>
            </div>
          </div>
          <span class="text-[11px] font-extrabold ${m.minPrice === 0 ? "text-secondary-text" : "text-indigo-600 dark:text-indigo-400"} flex-shrink-0">${priceText}</span>
        </button>
      `;
    }).join("");
  }

  // 4. Render Third-Party Infrastructure (Hosting Plans)
  const hostingList = document.getElementById("quote-hosting-list");
  if (hostingList) {
    hostingList.innerHTML = QUOTATION_CATALOG.hostingPlans.map(h => {
      const isSelected = quotationState.hostingId === h.id;
      const priceText = h.minPrice === 0 ? "Free / ₹0" : formatRange(h.minPrice, h.maxPrice, " / mo");
      return `
        <button type="button" onclick="selectHostingPlan('${h.id}')" class="w-full quote-option-card ${isSelected ? "selected" : ""} flex items-start justify-between gap-2.5">
          <div class="flex items-start gap-2 min-w-0">
            <span class="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${isSelected ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-400"}">
              ${isSelected ? `<i data-lucide="check" class="w-2.5 h-2.5"></i>` : ""}
            </span>
            <div class="min-w-0 text-left">
              <p class="font-bold text-xs text-primary-text">${h.name}</p>
              <p class="text-[10px] text-secondary-text leading-relaxed mt-0.5">${h.desc}</p>
            </div>
          </div>
          <span class="text-[11px] font-extrabold ${h.minPrice === 0 ? "text-secondary-text" : "text-indigo-600 dark:text-indigo-400"} flex-shrink-0">${priceText}</span>
        </button>
      `;
    }).join("");
  }

  // 4b. Render Domain & External APIs Checkboxes
  const infraChecks = document.getElementById("quote-infra-checks-container");
  if (infraChecks) {
    const d = QUOTATION_CATALOG.domainAddon;
    const ext = QUOTATION_CATALOG.externalApisAddon;
    const domainChecked = quotationState.includeDomain;
    const extChecked = quotationState.includeExternalApis;

    infraChecks.innerHTML = `
      <button type="button" onclick="toggleDomainAddon()" class="w-full quote-option-card ${domainChecked ? "selected" : ""} flex items-start justify-between gap-2">
        <div class="flex items-start gap-2 min-w-0">
          <span class="quote-checkbox-box ${domainChecked ? "checked" : ""}">
            ${domainChecked ? `<i data-lucide="check" class="w-3 h-3"></i>` : ""}
          </span>
          <div class="min-w-0 text-left">
            <p class="font-bold text-xs text-primary-text">${d.name}</p>
            <p class="text-[10px] text-secondary-text leading-relaxed mt-0.5">${d.desc}</p>
          </div>
        </div>
        <span class="text-[11px] font-extrabold text-amber-600 dark:text-amber-400 flex-shrink-0">${formatRange(d.minPrice, d.maxPrice, " / yr")}</span>
      </button>

      <button type="button" onclick="toggleExternalApisAddon()" class="w-full quote-option-card ${extChecked ? "selected" : ""} flex items-start justify-between gap-2">
        <div class="flex items-start gap-2 min-w-0">
          <span class="quote-checkbox-box ${extChecked ? "checked" : ""}">
            ${extChecked ? `<i data-lucide="check" class="w-3 h-3"></i>` : ""}
          </span>
          <div class="min-w-0 text-left">
            <p class="font-bold text-xs text-primary-text">${ext.name}</p>
            <p class="text-[10px] text-secondary-text leading-relaxed mt-0.5">${ext.desc}</p>
          </div>
        </div>
        <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 flex-shrink-0">${ext.billingLabel}</span>
      </button>
    `;
  }

  // 5. Render Custom Items
  const customList = document.getElementById("custom-items-list");
  if (customList) {
    if (quotationState.customItems.length === 0) {
      customList.innerHTML = `<p class="text-[10px] text-secondary-text italic">No custom requirements added yet.</p>`;
    } else {
      customList.innerHTML = quotationState.customItems.map(item => `
        <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl portal-pill text-xs">
          <div class="flex items-center gap-2 min-w-0">
            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-teal-500 flex-shrink-0"></i>
            <span class="font-semibold text-primary-text truncate">${escapeHtml(item.name)}</span>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <span class="font-bold text-[11px] ${item.price > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-secondary-text"}">
              ${item.price > 0 ? formatINR(item.price) : "To Be Scoped"}
            </span>
            <button type="button" onclick="removeCustomQuoteItem('${item.id}')" class="text-rose-500 hover:text-rose-600 p-1" title="Remove item">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      `).join("");
    }
  }

  // 6. Update Sticky Summary Footer
  const totals = computeQuotationTotals();
  const countBadge = document.getElementById("quote-selected-count");
  const oneTimeEl = document.getElementById("quote-total-onetime");
  const monthlyWrap = document.getElementById("quote-monthly-wrap");
  const monthlyEl = document.getElementById("quote-total-monthly");
  const annualWrap = document.getElementById("quote-annual-wrap");
  const annualEl = document.getElementById("quote-total-annual");
  const timelineEl = document.getElementById("quote-meta-timeline");

  if (countBadge) {
    countBadge.innerText = `${totals.selectedCount} ${totals.selectedCount === 1 ? "item" : "items"} selected`;
  }

  if (oneTimeEl) {
    oneTimeEl.innerText = totals.oneTimeMax > 0
      ? formatRange(totals.oneTimeMin, totals.oneTimeMax)
      : (totals.customItems.length > 0 || totals.externalApis ? "Custom Scope" : "₹0");
  }

  if (monthlyWrap && monthlyEl) {
    if (totals.monthlyMax > 0) {
      monthlyWrap.classList.remove("hidden");
      monthlyEl.innerText = formatRange(totals.monthlyMin, totals.monthlyMax, " / mo");
    } else {
      monthlyWrap.classList.add("hidden");
    }
  }

  if (annualWrap && annualEl) {
    if (totals.annualMax > 0) {
      annualWrap.classList.remove("hidden");
      annualEl.innerText = formatRange(totals.annualMin, totals.annualMax, " / yr");
    } else {
      annualWrap.classList.add("hidden");
    }
  }

  if (timelineEl) {
    timelineEl.innerText = totals.timeline;
  }

  if (window.lucide) window.lucide.createIcons();
}

// ---------------------------------------------------------
// Read Client Form Info
// ---------------------------------------------------------
function getClientQuoteDetails() {
  const getVal = id => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : "";
  };
  return {
    name: getVal("quote-client-name") || "Valued Client",
    company: getVal("quote-client-company"),
    phone: getVal("quote-client-phone"),
    email: getVal("quote-client-email"),
    projectTitle: getVal("quote-project-title")
  };
}

// ---------------------------------------------------------
// Executive Multi-Page Branded PDF Proposal (jsPDF + AutoTable)
// Modeled on SAS_Projects_Improved_Proposal_V2 & Quotation
// ---------------------------------------------------------
function drawSasVectorLogo(doc, x, y, size) {
  const logoImage = document.querySelector(".hero-logo-image");
  if (logoImage && logoImage.complete && logoImage.naturalWidth > 0) {
    doc.addImage(logoImage, "JPEG", x, y, size, size);
    return;
  }

  // Outer dark navy rounded badge
  doc.setFillColor(15, 36, 68);
  doc.roundedRect(x, y, size, size, 2.8, 2.8, "F");

  // Subtle top-right blue geometric accent corner
  doc.setFillColor(37, 99, 235);
  doc.triangle(x + size * 0.55, y, x + size, y, x + size, y + size * 0.45, "F");

  // Bottom-left emerald geometric accent bar
  doc.setFillColor(16, 185, 129);
  doc.rect(x + 2, y + size - 2.6, size - 4, 1.3, "F");

  // Crisp inner white border frame
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.35);
  doc.roundedRect(x + 1.1, y + 1.1, size - 2.2, size - 2.2, 2.1, 2.1, "S");

  // SAS Monogram
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(size * 0.44);
  doc.text("SAS", x + size / 2, y + size * 0.61, { align: "center" });
}

function downloadQuotationPDF() {
  const totals = computeQuotationTotals();
  if (!totals.hasAnySelection) {
    if (typeof showPortalToast === "function") {
      showPortalToast("Please select at least one tier, service, or custom item.");
    }
    return;
  }

  if (!window.jspdf || !window.jspdf.jsPDF) {
    if (typeof showPortalToast === "function") {
      showPortalToast("PDF engine is still loading. Please try again in a moment.");
    }
    return;
  }

  if (!quotationState.quoteId) {
    quotationState.quoteId = generateQuoteId();
  }

  const client = getClientQuoteDetails();
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const topPage2Y = 19; // Safe top Y on pages 2+ below running header
  const bottomLimitY = pageHeight - 17;

  const issueDate = new Date();
  const fmtDate = d => d.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });

  // Helper to ensure enough vertical room before drawing a block
  const ensureSpace = (currentY, neededHeight) => {
    if (currentY + neededHeight > bottomLimitY) {
      doc.addPage();
      return topPage2Y;
    }
    return currentY;
  };

  // Helper to draw consistent section heading
  const drawSectionHeading = (title, yPos) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(15, 36, 68);
    doc.text(title, margin, yPos);
    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(0.6);
    doc.line(margin, yPos + 1.8, margin + 28, yPos + 1.8);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.25);
    doc.line(margin + 28, yPos + 1.8, pageWidth - margin, yPos + 1.8);
    return yPos + 6.5;
  };

  // =========================================================
  // PAGE 1: BRAND HEADER, PROPOSAL BANNER, CONTACT & PORTFOLIO
  // =========================================================

  // 1. Vector Logo Mark + Brand Title & Tagline
  const logoSize = 15;
  drawSasVectorLogo(doc, margin, 10, logoSize);

  doc.setTextColor(15, 36, 68);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16.5);
  doc.text("SAS PROJECTS & TECH SOLUTIONS", margin + logoSize + 4, 16.8);

  doc.setTextColor(100, 116, 139);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.text("FULL-STACK DEVELOPMENT  \u2022  WEB SOLUTIONS  \u2022  AI INTEGRATION", margin + logoSize + 4, 22.3);

  // Right-side Validity Pill
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(167, 243, 208);
  doc.setLineWidth(0.3);
  doc.roundedRect(pageWidth - margin - 34, 12, 34, 9.5, 2, 2, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(5, 150, 105);
  doc.text(`VALIDITY: ${QUOTATION_CATALOG.validityDays} DAYS`, pageWidth - margin - 17, 17.8, { align: "center" });

  // 2. Dark Navy Proposal Banner
  let y = 28.5;
  const bannerH = 31;
  doc.setFillColor(15, 36, 68); // Deep Executive Navy
  doc.roundedRect(margin, y, contentWidth, bannerH, 2.5, 2.5, "F");

  // Thin emerald bottom accent bar inside banner
  doc.setFillColor(16, 185, 129);
  doc.rect(margin, y + bannerH - 1.3, contentWidth, 1.3, "F");

  // Banner Top Metadata Row
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.setTextColor(147, 197, 253);
  doc.text("PROJECT PROPOSAL", margin + 5, y + 6.5);
  doc.text(`PROPOSAL CODE: ${quotationState.quoteId}`, pageWidth - margin - 5, y + 6.5, { align: "right" });

  // Banner Divider Line
  doc.setDrawColor(38, 66, 108);
  doc.setLineWidth(0.25);
  doc.line(margin + 5, y + 8.8, pageWidth - margin - 5, y + 8.8);

  // Banner Left Title & Subtitle
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Websites & Custom Software", margin + 5, y + 17.2);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text("A clear scope, transparent pricing and a dependable delivery process.", margin + 5, y + 23.2);

  // Banner Right Client / Project Block
  const preparedForText = client.company ? `${client.name} (${client.company})` : client.name;
  const projectText = client.projectTitle || (totals.tier ? `${totals.tier.name} Web & Software Build` : "Custom Digital Solution");
  const rightColX = margin + contentWidth * 0.56;
  const maxRightW = contentWidth * 0.44 - 5;

  const trimLine = (label, val) => {
    const full = `${label}: ${val}`;
    const split = doc.splitTextToSize(full, maxRightW);
    return split[0];
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.setTextColor(241, 245, 249);
  doc.text(trimLine("Prepared for", preparedForText), rightColX, y + 13.8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(203, 213, 225);
  doc.text(trimLine("Project", projectText), rightColX, y + 18.2);
  doc.text(`Date: ${fmtDate(issueDate)}`, rightColX, y + 22.6);
  doc.text(`Validity: ${QUOTATION_CATALOG.validityDays} Days`, rightColX, y + 27);

  y += bannerH + 3.5;

  // 3. Contact Info Bar
  const contactBarH = 12.5;
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.25);
  doc.roundedRect(margin, y, contentWidth, contactBarH, 1.8, 1.8, "FD");

  const cCols = [
    { label: "Website", text: QUOTATION_CATALOG.contact.website, url: QUOTATION_CATALOG.contact.websiteUrl, x: margin + 3.5 },
    { label: "Direct Email", text: QUOTATION_CATALOG.contact.directEmail, url: `mailto:${QUOTATION_CATALOG.contact.directEmail}`, x: margin + 45 },
    { label: "Official Enquiries", text: QUOTATION_CATALOG.contact.officialEmail, url: `mailto:${QUOTATION_CATALOG.contact.officialEmail}`, x: margin + 94 },
    { label: "Founders Phones", text: QUOTATION_CATALOG.contact.phones, url: null, x: margin + 133 }
  ];

  cCols.forEach(col => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.6);
    doc.setTextColor(100, 116, 139);
    doc.text(col.label.toUpperCase(), col.x, y + 4.8);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.3);
    if (col.url) {
      doc.setTextColor(29, 78, 216);
      doc.textWithLink(col.text, col.x, y + 9.6, { url: col.url });
    } else {
      doc.setTextColor(15, 23, 42);
      doc.text(col.text, col.x, y + 9.6);
    }
  });

  y += contactBarH + 3.5;

  // 4. Verified Portfolio & Live Deployments Strip (Clickable Links)
  const portH = 15.5;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, portH, 1.8, 1.8, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.8);
  doc.setTextColor(15, 36, 68);
  doc.text("VERIFIED PORTFOLIO & LIVE DEPLOYMENTS", margin + 3.5, y + 4.6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.6);
  doc.setTextColor(100, 116, 139);
  doc.text("Click any link to inspect live builds", pageWidth - margin - 3.5, y + 4.6, { align: "right" });

  // Draw Row 1 (first 3 deployments) and Row 2 (next 2 deployments)
  const deps = QUOTATION_CATALOG.verifiedDeployments || [];
  const drawDepRow = (items, rowY) => {
    let cx = margin + 3.5;
    items.forEach((item, idx) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.1);
      doc.setTextColor(51, 65, 85);
      const labelStr = `${item.label}: `;
      doc.text(labelStr, cx, rowY);
      cx += doc.getTextWidth(labelStr);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(29, 78, 216);
      doc.textWithLink(item.text, cx, rowY, { url: item.url });
      cx += doc.getTextWidth(item.text);

      if (idx < items.length - 1) {
        doc.setTextColor(148, 163, 184);
        const sep = "   |   ";
        doc.text(sep, cx, rowY);
        cx += doc.getTextWidth(sep);
      }
    });
  };

  drawDepRow(deps.slice(0, 3), y + 9.2);
  drawDepRow(deps.slice(3, 5), y + 13.3);

  y += portH + 6.5;

  // =========================================================
  // SECTION 1: SELECTED SCOPE & ITEMIZED INVESTMENT TABLE
  // =========================================================
  y = drawSectionHeading("1. Selected Scope & Itemized Investment", y);

  const tableRows = [];

  if (totals.tier) {
    const bulletLines = totals.tier.features.map(f => `- ${f}`).join("\n");
    const tierNote = `${totals.tier.name} TIER (${totals.tier.subtitle})\n${bulletLines}\nIncludes: ${totals.tier.revisions} | ${totals.tier.warranty}`;
    tableRows.push([
      "Base Package",
      tierNote,
      `One-Time\n(${totals.tier.timeline})`,
      formatRange(totals.tier.minPrice, totals.tier.maxPrice, "", true)
    ]);
  }

  totals.selectedServices.forEach(svc => {
    const qtyDetail = svc.hasQuantity
      ? `\nQuantity: ${svc.qty} ${svc.unitLabel || "page"}(s) @ ${formatRange(svc.minPrice, svc.maxPrice, `/${svc.unitLabel || "page"}`, true)}`
      : "";
    tableRows.push([
      svc.categoryTitle,
      `${svc.name}\n${svc.desc}${qtyDetail}`,
      svc.hasQuantity ? `One-Time\n(x${svc.qty})` : "One-Time",
      formatRange(svc.lineMin, svc.lineMax, "", true)
    ]);
  });

  totals.customItems.forEach(item => {
    tableRows.push([
      "Custom Scope",
      item.name,
      "One-Time",
      item.price > 0 ? formatINR(item.price, true) : "To Be Scoped"
    ]);
  });

  if (totals.maintenance && totals.maintenance.minPrice > 0) {
    tableRows.push([
      "Maintenance",
      `${totals.maintenance.name}\n${totals.maintenance.desc}`,
      "Monthly\n(Optional)",
      formatRange(totals.maintenance.minPrice, totals.maintenance.maxPrice, " / mo", true)
    ]);
  }

  if (totals.hosting && totals.hosting.minPrice > 0) {
    tableRows.push([
      "Infrastructure",
      `${totals.hosting.name} (Billed at Actuals)\n${totals.hosting.desc}`,
      "Monthly",
      formatRange(totals.hosting.minPrice, totals.hosting.maxPrice, " / mo", true)
    ]);
  }

  if (totals.domain) {
    tableRows.push([
      "Infrastructure",
      `${totals.domain.name} (Billed at Actuals)\n${totals.domain.desc}`,
      "Annual",
      formatRange(totals.domain.minPrice, totals.domain.maxPrice, " / yr", true)
    ]);
  }

  if (totals.externalApis) {
    tableRows.push([
      "Infrastructure",
      `${totals.externalApis.name}\n${totals.externalApis.desc}`,
      "Client-Paid",
      "At Actuals"
    ]);
  }

  doc.autoTable({
    startY: y,
    head: [["Category", "Selected Deliverables & Scope Notes", "Billing", "Indicative Fee"]],
    body: tableRows,
    margin: { top: topPage2Y, left: margin, right: margin, bottom: 18 },
    theme: "grid",
    headStyles: {
      fillColor: [15, 36, 68],
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 8.2,
      cellPadding: 2.8
    },
    bodyStyles: {
      fontSize: 7.8,
      textColor: [30, 41, 59],
      cellPadding: 2.8,
      valign: "top",
      lineColor: [226, 232, 240]
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252]
    },
    columnStyles: {
      0: { cellWidth: 32, fontStyle: "bold", textColor: [15, 36, 68] },
      1: { cellWidth: "auto" },
      2: { cellWidth: 23, halign: "center" },
      3: { cellWidth: 37, halign: "right", fontStyle: "bold", textColor: [15, 36, 68] }
    }
  });

  y = (doc.lastAutoTable ? doc.lastAutoTable.finalY : y + 40) + 5.5;

  // Investment Summary Card + Scope Overview Box
  const summaryH = 34;
  y = ensureSpace(y, summaryH + 6);

  const summaryBoxW = 86;
  const summaryBoxX = pageWidth - margin - summaryBoxW;
  const leftMetaW = contentWidth - summaryBoxW - 5;

  // Left: Scope Overview & Client Contact
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.25);
  doc.roundedRect(margin, y, leftMetaW, summaryH, 2.2, 2.2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.setTextColor(15, 36, 68);
  doc.text("ENGAGEMENT SUMMARY", margin + 4, y + 6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.6);
  doc.setTextColor(51, 65, 85);
  doc.text(`Selected Line Items: ${totals.selectedCount} item(s)`, margin + 4, y + 11.5);
  doc.text(`Estimated Timeline: ${totals.timeline}`, margin + 4, y + 16.3);
  doc.text(`Revisions & Warranty: ${totals.revisions} | ${totals.warranty}`, margin + 4, y + 21.1);
  const clientContactStr = [client.phone, client.email].filter(Boolean).join("  |  ") || "Final fixed quote confirmed post discovery call";
  doc.text(doc.splitTextToSize(`Client Contact: ${clientContactStr}`, leftMetaW - 8)[0], margin + 4, y + 25.9);
  doc.setFontSize(7.1);
  doc.setTextColor(100, 116, 139);
  doc.text("Prices are indicative ranges exclusive of applicable GST.", margin + 4, y + 30.8);

  // Right: Dark Navy Investment Summary Card
  doc.setFillColor(15, 36, 68);
  doc.roundedRect(summaryBoxX, y, summaryBoxW, summaryH, 2.2, 2.2, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.6);
  doc.setTextColor(52, 211, 153);
  doc.text("INVESTMENT SUMMARY", summaryBoxX + 4.5, y + 6.2);

  let sumY = y + 12.8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text("One-Time Build:", summaryBoxX + 4.5, sumY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.8);
  doc.setTextColor(255, 255, 255);
  const oneTimePdf = totals.oneTimeMax > 0
    ? formatRange(totals.oneTimeMin, totals.oneTimeMax, "", true)
    : "Custom Scope";
  doc.text(oneTimePdf, summaryBoxX + summaryBoxW - 4.5, sumY, { align: "right" });

  if (totals.monthlyMax > 0) {
    sumY += 6.8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(203, 213, 225);
    doc.text("Monthly Recurring:", summaryBoxX + 4.5, sumY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(147, 197, 253);
    doc.text(formatRange(totals.monthlyMin, totals.monthlyMax, "/mo", true), summaryBoxX + summaryBoxW - 4.5, sumY, { align: "right" });
  }

  if (totals.annualMax > 0) {
    sumY += 6.2;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(203, 213, 225);
    doc.text("Annual Domain:", summaryBoxX + 4.5, sumY);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(252, 211, 77);
    doc.text(formatRange(totals.annualMin, totals.annualMax, "/yr", true), summaryBoxX + summaryBoxW - 4.5, sumY, { align: "right" });
  }

  if (totals.externalApis) {
    sumY += 5.5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.1);
    doc.setTextColor(251, 191, 36);
    doc.text("+ External APIs / Messaging billed at actuals", summaryBoxX + 4.5, sumY);
  }

  y += summaryH + 9;

  // =========================================================
  // SECTION 2: 5-STEP DELIVERY PROCESS & PAYMENT MILESTONES
  // =========================================================
  y = ensureSpace(y, 82);
  y = drawSectionHeading("2. Delivery Process & Payment Milestones", y);

  const processRows = QUOTATION_CATALOG.deliveryProcess.map(p => [p.step, p.desc]);
  doc.autoTable({
    startY: y,
    body: processRows,
    margin: { top: topPage2Y, left: margin, right: margin, bottom: 18 },
    theme: "grid",
    bodyStyles: {
      fontSize: 8,
      textColor: [30, 41, 59],
      cellPadding: 2.8,
      lineColor: [226, 232, 240]
    },
    columnStyles: {
      0: { cellWidth: 38, fontStyle: "bold", fillColor: [241, 245, 249], textColor: [15, 36, 68] },
      1: { cellWidth: "auto" }
    }
  });

  y = (doc.lastAutoTable ? doc.lastAutoTable.finalY : y + 40) + 4.5;

  // 3 Payment Milestone Cards (50% / 30% / 20%)
  y = ensureSpace(y, 38);
  const cardGap = 3.5;
  const cardW = (contentWidth - cardGap * 2) / 3;
  const cardH = 19;

  QUOTATION_CATALOG.paymentMilestones.forEach((m, idx) => {
    const cx = margin + idx * (cardW + cardGap);
    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.25);
    doc.roundedRect(cx, y, cardW, cardH, 2, 2, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13.5);
    doc.setTextColor(37, 99, 235);
    doc.text(m.pct, cx + 4, y + 7.8);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(51, 65, 85);
    const wrappedLabel = doc.splitTextToSize(m.label, cardW - 8);
    doc.text(wrappedLabel, cx + 4, y + 12.6);
  });

  y += cardH + 3.5;

  // UPI Payment Box
  const upiBoxH = 13;
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(167, 243, 208);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, y, contentWidth, upiBoxH, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  doc.setTextColor(5, 150, 105);
  doc.text("DIRECT UPI PAYMENT:  sanketbhende0@okhdfcbank", margin + 4, y + 5.6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.4);
  doc.setTextColor(51, 65, 85);
  doc.text("Beneficiary: Sanket Bhende (SAS Projects & Tech Solutions)  |  GPay, PhonePe, Paytm & BHIM UPI (Zero Surcharge)", margin + 4, y + 10.3);

  y += upiBoxH + 8.5;

  // =========================================================
  // SECTION 3: COMMERCIAL TERMS & PROJECT BOUNDARIES (ALL 9 CLAUSES)
  // =========================================================
  y = ensureSpace(y, 40);
  y = drawSectionHeading("3. Commercial Terms & Project Boundaries", y);

  QUOTATION_CATALOG.commercialTerms.forEach(clause => {
    const lead = `\u2022 ${clause.title}: `;
    const fullText = `${lead}${clause.body}`;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    const wrapped = doc.splitTextToSize(fullText, contentWidth - 2);
    const blockH = wrapped.length * 4 + 2.2;

    y = ensureSpace(y, blockH);

    // Draw first line with bold lead-in, remaining lines normal
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 36, 68);
    doc.text(lead, margin, y);

    const leadW = doc.getTextWidth(lead);
    const firstLineRest = wrapped[0].slice(lead.length);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(51, 65, 85);
    doc.text(firstLineRest, margin + leadW, y);

    for (let li = 1; li < wrapped.length; li++) {
      doc.text(wrapped[li], margin + 2.5, y + li * 4);
    }

    y += blockH;
  });

  y += 4;

  // =========================================================
  // SECTION 4: FORMAL ACCEPTANCE & SIGN-OFF BLOCK
  // =========================================================
  const signBlockTotalH = 54;
  y = ensureSpace(y, signBlockTotalH);
  y = drawSectionHeading("4. Formal Acceptance & Sign-Off", y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  const acceptIntro = doc.splitTextToSize(
    "By approving this proposal, both parties agree to the selected scope, itemized investment, payment milestones and commercial terms. Work begins after written approval, advance payment and receipt of required project assets.",
    contentWidth
  );
  doc.text(acceptIntro, margin, y);
  y += acceptIntro.length * 4 + 3.5;

  // Two-column Sign-off Grid
  const signBoxH = 31;
  const halfW = contentWidth / 2;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, y, contentWidth, signBoxH, 2, 2, "FD");
  doc.line(margin + halfW, y, margin + halfW, y + signBoxH);

  // Left: For SAS Projects
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(15, 36, 68);
  doc.text("For SAS Projects", margin + 5, y + 7);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  doc.text("Authorized: Sanket Bhende & Sakshi Patil", margin + 5, y + 13.5);
  doc.text("Signature:  ___________________________", margin + 5, y + 20.5);
  doc.text("Date:          ___________________________", margin + 5, y + 26.5);

  // Right: For Client
  const rightSignX = margin + halfW + 5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(15, 36, 68);
  doc.text("For Client", rightSignX, y + 7);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  const clientSignName = client.name && client.name !== "Valued Client" ? client.name : "___________________________";
  doc.text(`Name:         ${clientSignName}`, rightSignX, y + 13.5);
  doc.text("Signature:  ___________________________", rightSignX, y + 20.5);
  doc.text("Date:          ___________________________", rightSignX, y + 26.5);

  // =========================================================
  // RUNNING HEADER (PAGES 2+) & RUNNING FOOTER (ALL PAGES)
  // =========================================================
  const totalPages = doc.internal.getNumberOfPages();
  const footerClientLabel = client.company ? `${client.name} (${client.company})` : client.name;

  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);

    // Running Header on Pages 2+
    if (i > 1) {
      doc.setFillColor(15, 36, 68);
      doc.rect(0, 0, pageWidth, 11.5, "F");
      doc.setFillColor(16, 185, 129);
      doc.rect(0, 11.5, pageWidth, 0.7, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      doc.setTextColor(255, 255, 255);
      doc.text("SAS PROJECTS  |  ENGINEERING & DIGITAL SERVICES", margin, 7.3);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(147, 197, 253);
      doc.text(`Proposal Code: ${quotationState.quoteId}`, pageWidth - margin, 7.3, { align: "right" });
    }

    // Running Footer on Every Page
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.25);
    doc.line(margin, pageHeight - 12.5, pageWidth - margin, pageHeight - 12.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.3);
    doc.setTextColor(100, 116, 139);
    doc.text(`Confidential proposal  \u2022  Prepared for ${footerClientLabel}`, margin, pageHeight - 7.8);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 7.8, { align: "right" });
  }

  // Save PDF
  const safeClient = client.name.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "Client";
  const filename = `SAS_Proposal_${safeClient}_${quotationState.quoteId}.pdf`;
  doc.save(filename);

  if (window.confetti) {
    window.confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.6 }
    });
  }

  if (typeof showPortalToast === "function") {
    showPortalToast("Executive Proposal PDF downloaded!");
  }
}

// ---------------------------------------------------------
// Share Quotation Summary on WhatsApp
// ---------------------------------------------------------
function shareQuotationWhatsApp() {
  const totals = computeQuotationTotals();
  if (!totals.hasAnySelection) {
    if (typeof showPortalToast === "function") {
      showPortalToast("Please select at least one item before sharing.");
    }
    return;
  }

  if (!quotationState.quoteId) {
    quotationState.quoteId = generateQuoteId();
  }

  const client = getClientQuoteDetails();
  const lines = [
    `Hi SAS Projects & Tech Solutions! I configured a custom project quotation on your portal:`,
    ``,
    `*Proposal Code:* ${quotationState.quoteId}`,
    `*Client:* ${client.name}${client.company ? ` (${client.company})` : ""}`,
    client.projectTitle ? `*Project:* ${client.projectTitle}` : null,
    ``,
    `*Selected Scope (${totals.selectedCount} items):*`,
    totals.tier ? `- Base Tier: ${totals.tier.name} (${formatRange(totals.tier.minPrice, totals.tier.maxPrice)})` : null,
    ...totals.selectedServices.map(s => {
      const qtyTag = s.hasQuantity ? ` x${s.qty}` : "";
      return `- ${s.name}${qtyTag} (${formatRange(s.lineMin, s.lineMax)})`;
    }),
    ...totals.customItems.map(c => `- Custom: ${c.name} (${c.price > 0 ? formatINR(c.price) : "To Be Scoped"})`),
    totals.maintenance && totals.maintenance.minPrice > 0 ? `- Maintenance: ${totals.maintenance.name} (${formatRange(totals.maintenance.minPrice, totals.maintenance.maxPrice, "/mo")})` : null,
    totals.hosting && totals.hosting.minPrice > 0 ? `- Hosting: ${totals.hosting.name} (${formatRange(totals.hosting.minPrice, totals.hosting.maxPrice, "/mo")})` : null,
    totals.domain ? `- Domain: ${totals.domain.name} (${formatRange(totals.domain.minPrice, totals.domain.maxPrice, "/yr")})` : null,
    totals.externalApis ? `- External APIs / Messaging: Billed at Actuals` : null,
    ``,
    `*Estimated One-Time:* ${totals.oneTimeMax > 0 ? formatRange(totals.oneTimeMin, totals.oneTimeMax) : "Custom Scope"}`,
    totals.monthlyMax > 0 ? `*Monthly Recurring:* ${formatRange(totals.monthlyMin, totals.monthlyMax, "/mo")}` : null,
    totals.annualMax > 0 ? `*Annual Domain:* ${formatRange(totals.annualMin, totals.annualMax, "/yr")}` : null,
    `*Est. Timeline:* ${totals.timeline}`,
    ``,
    `Let's discuss & finalize this proposal!`
  ].filter(v => v !== null);

  const msg = encodeURIComponent(lines.join("\n"));
  // Primary WhatsApp contact (Sakshi Patil - Co-Founder, 1st contact on portal)
  const targetWhatsapp = (typeof PORTAL_CONFIG !== "undefined" && PORTAL_CONFIG.founders && PORTAL_CONFIG.founders[0])
    ? PORTAL_CONFIG.founders[0].whatsapp
    : "919579453006";

  window.open(`https://wa.me/${targetWhatsapp}?text=${msg}`, "_blank");
}

// ---------------------------------------------------------
// Keyboard UX Helpers (Enter to add custom item, Esc to close)
// ---------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const customName = document.getElementById("custom-item-name");
  const customPrice = document.getElementById("custom-item-price");

  [customName, customPrice].forEach(el => {
    if (el) {
      el.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          e.preventDefault();
          addCustomQuoteItem();
        }
      });
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      const qModal = document.getElementById("quotation-modal");
      if (qModal && !qModal.classList.contains("hidden-sheet")) {
        closeQuotationModal();
      }
    }
  });
});
