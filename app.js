(() => {
  "use strict";

  // --- Conversion Data ---
  const WEIGHT_UNITS = [
    { id: "oz", label: "Ounce (oz)", factor: 28.349523125 },
    { id: "lb", label: "Pound (lb)", factor: 453.59237 },
    { id: "g", label: "Gram (g)", factor: 1 },
    { id: "kg", label: "Kilogram (kg)", factor: 1000 },
    { id: "pao", label: "Pao (250 g)", factor: 250 },
    { id: "tola", label: "Tola (11.66 g)", factor: 11.6638038 },
    { id: "mg", label: "Milligram (mg)", factor: 0.001 }
  ];

  const VOLUME_UNITS = [
    { id: "fl_oz_us", label: "Fluid Ounce (US fl oz)", factor: 29.5735295625 },
    { id: "fl_oz_uk", label: "Fluid Ounce (UK fl oz)", factor: 28.4130625 },
    { id: "l", label: "Liter (L)", factor: 1000 },
    { id: "ml", label: "Milliliter (ml)", factor: 1 },
    { id: "cup_us", label: "Recipe Cup (240 ml)", factor: 240 },
    { id: "cup_metric", label: "Metric Cup (250 ml)", factor: 250 },
    { id: "katori", label: "Indian Katori (~150 ml)", factor: 150 },
    { id: "tbsp", label: "Tablespoon (15 ml)", factor: 15 },
    { id: "tsp", label: "Teaspoon (5 ml)", factor: 5 },
    { id: "pint_us", label: "US Pint (473 ml)", factor: 473.176473 },
    { id: "pint_uk", label: "UK Pint (568 ml)", factor: 568.26125 }
  ];

  const INGREDIENTS = [
    { id: "atta", name: "Atta (Whole Wheat Flour)", gramsPerCup: 120 },
    { id: "maida", name: "Maida (All-Purpose Flour)", gramsPerCup: 125 },
    { id: "besan", name: "Besan (Gram Flour)", gramsPerCup: 95 },
    { id: "suji", name: "Suji / Rava (Semolina)", gramsPerCup: 170 },
    { id: "rice", name: "Basmati Rice (Uncooked)", gramsPerCup: 185 },
    { id: "poha", name: "Poha (Flattened Rice)", gramsPerCup: 85 },
    { id: "sugar", name: "Sugar (Granulated / Cheeni)", gramsPerCup: 200 },
    { id: "powder_sugar", name: "Powdered Sugar / Bura", gramsPerCup: 120 },
    { id: "jaggery", name: "Jaggery (Grated Gud)", gramsPerCup: 160 },
    { id: "ghee", name: "Ghee (Melted)", gramsPerCup: 215 },
    { id: "oil", name: "Cooking Oil", gramsPerCup: 215 },
    { id: "butter", name: "Butter (Softened)", gramsPerCup: 225 },
    { id: "milk", name: "Milk / Water", gramsPerCup: 240 },
    { id: "dahi", name: "Dahi / Curd", gramsPerCup: 240 },
    { id: "toor_dal", name: "Toor / Moong Dal (Uncooked)", gramsPerCup: 195 },
    { id: "chana_dal", name: "Chana Dal (Uncooked)", gramsPerCup: 190 },
    { id: "oats", name: "Rolled Oats", gramsPerCup: 90 },
    { id: "cocoa", name: "Cocoa Powder", gramsPerCup: 85 },
    { id: "coconut", name: "Fresh Grated Coconut", gramsPerCup: 100 },
    { id: "peanuts", name: "Raw Peanuts (Mungfali)", gramsPerCup: 145 }
  ];

  // For ingredient mode: units relative to 1 standard cup (240 ml) or direct weight
  const INGREDIENT_UNITS = [
    { id: "cup", label: "Standard Cup (240 ml)", type: "vol", cups: 1 },
    { id: "katori", label: "Katori (150 ml)", type: "vol", cups: 150 / 240 },
    { id: "tbsp", label: "Tablespoon (15 ml)", type: "vol", cups: 1 / 16 },
    { id: "tsp", label: "Teaspoon (5 ml)", type: "vol", cups: 1 / 48 },
    { id: "g", label: "Grams (g)", type: "wt", grams: 1 },
    { id: "kg", label: "Kilograms (kg)", type: "wt", grams: 1000 },
    { id: "oz", label: "Ounces (oz)", type: "wt", grams: 28.349523125 },
    { id: "lb", label: "Pounds (lb)", type: "wt", grams: 453.59237 }
  ];

  const TEMP_UNITS = [
    { id: "c", label: "Celsius (°C)" },
    { id: "f", label: "Fahrenheit (°F)" },
    { id: "gas", label: "Gas Mark (1–9)" }
  ];

  const PRESETS = {
    weight: [
      { label: "1 lb → kg", from: "lb", to: "kg", val: 1 },
      { label: "8 oz → g", from: "oz", to: "g", val: 8 },
      { label: "1 Pao → g", from: "pao", to: "g", val: 1 },
      { label: "1 kg → lb", from: "kg", to: "lb", val: 1 },
      { label: "1 Tola → g", from: "tola", to: "g", val: 1 }
    ],
    volume: [
      { label: "8 fl oz → ml", from: "fl_oz_us", to: "ml", val: 8 },
      { label: "32 fl oz → L", from: "fl_oz_us", to: "l", val: 32 },
      { label: "1 L → fl oz", from: "l", to: "fl_oz_us", val: 1 },
      { label: "1 Cup → ml", from: "cup_us", to: "ml", val: 1 },
      { label: "1 Katori → ml", from: "katori", to: "ml", val: 1 }
    ],
    ingredient: [
      { label: "1 Cup Atta → g", from: "cup", to: "g", val: 1, ing: "atta" },
      { label: "1 Cup Sugar → g", from: "cup", to: "g", val: 1, ing: "sugar" },
      { label: "1 Cup Rice → g", from: "cup", to: "g", val: 1, ing: "rice" },
      { label: "2 Tbsp Ghee → g", from: "tbsp", to: "g", val: 2, ing: "ghee" },
      { label: "1 Katori Dal → g", from: "katori", to: "g", val: 1, ing: "toor_dal" }
    ],
    temp: [
      { label: "180°C → °F", from: "c", to: "f", val: 180 },
      { label: "350°F → °C", from: "f", to: "c", val: 350 },
      { label: "200°C → °F", from: "c", to: "f", val: 200 },
      { label: "Gas 4 → °C", from: "gas", to: "c", val: 4 }
    ]
  };

  // --- Reference Chart Data ---
  const CHARTS = {
    weights: {
      headers: ["Common Measure", "Grams (g)", "Kilograms (kg)", "Ounces (oz)", "Pounds (lb)", "Indian Kitchen Note"],
      rows: [
        ["1 Tola", "11.66 g", "0.012 kg", "0.41 oz", "0.026 lb", "Traditional spice / gold measure"],
        ["1 Ounce (oz)", "28.35 g", "0.028 kg", "1 oz", "0.063 lb", "~2 tbsp butter or dry spices"],
        ["100 Grams", "100 g", "0.10 kg", "3.53 oz", "0.22 lb", "Standard nutrition label / masala pack"],
        ["1 Pao (¼ Kilo)", "250 g", "0.25 kg", "8.82 oz", "0.55 lb", "Common sabzi / paneer / curd pack"],
        ["1 Pound (lb)", "453.59 g", "0.454 kg", "16 oz", "1 lb", "Just under ½ kg (Adha Kilo)"],
        ["Adha Kilo (½ kg)", "500 g", "0.50 kg", "17.64 oz", "1.10 lb", "Standard half-kilo dal / flour bag"],
        ["1 Kilogram (kg)", "1000 g", "1 kg", "35.27 oz", "2.205 lb", "Standard 1 kg atta / rice / sugar"],
        ["Sawa Kilo", "1250 g", "1.25 kg", "44.09 oz", "2.76 lb", "1 kg + 1 Pao"],
        ["Dhai Kilo", "2500 g", "2.50 kg", "88.18 oz", "5.51 lb", "2.5 kg family pack"]
      ]
    },
    liquids: {
      headers: ["Measure", "Milliliters (ml)", "Liters (L)", "US fl oz", "Indian Kitchen Equivalent"],
      rows: [
        ["1 Teaspoon (tsp)", "5 ml", "0.005 L", "0.17 fl oz", "1 Chammach (small)"],
        ["1 Tablespoon (tbsp)", "15 ml", "0.015 L", "0.51 fl oz", "3 Teaspoons / 1 Bara Chammach"],
        ["1 US fl oz", "29.57 ml", "0.030 L", "1 fl oz", "~2 Tablespoons"],
        ["¼ Cup", "60 ml", "0.060 L", "2.03 fl oz", "4 Tablespoons"],
        ["⅓ Cup", "80 ml", "0.080 L", "2.71 fl oz", "5 Tbsp + 1 Tsp"],
        ["½ Cup", "120 ml", "0.120 L", "4.06 fl oz", "8 Tablespoons"],
        ["1 Katori (Standard)", "150 ml", "0.150 L", "5.07 fl oz", "Medium steel katori"],
        ["1 Recipe Cup (US)", "240 ml", "0.240 L", "8.12 fl oz", "~1.6 Katori / 16 Tbsp"],
        ["1 Metric Cup", "250 ml", "0.250 L", "8.45 fl oz", "¼ Liter (1 Pao milk/water)"],
        ["1 Glass (Water)", "250–300 ml", "0.25–0.30 L", "8.5–10 fl oz", "Standard steel glass"],
        ["½ Liter (Adha Liter)", "500 ml", "0.50 L", "16.91 fl oz", "2 Metric Cups / 1 Milk Pouch"],
        ["1 Liter (L)", "1000 ml", "1 L", "33.81 fl oz", "4 Metric Cups / 2 Milk Pouches"]
      ]
    },
    ingredients: {
      headers: ["Indian Pantry Item", "1 Cup (240 ml)", "½ Cup", "1 Katori (150 ml)", "1 Tbsp (15 ml)"],
      rows: INGREDIENTS.map((ing) => [
        ing.name,
        `${ing.gramsPerCup} g`,
        `${Math.round(ing.gramsPerCup / 2)} g`,
        `${Math.round((ing.gramsPerCup * 150) / 240)} g`,
        `${(ing.gramsPerCup / 16).toFixed(1)} g`
      ])
    },
    temps: {
      headers: ["Heat Level", "Celsius (°C)", "Fahrenheit (°F)", "Gas Mark", "Common Indian OTG / Air Fryer Use"],
      rows: [
        ["Very Low / Slow", "120 °C", "250 °F", "Gas ½", "Meringues, slow-drying spices"],
        ["Low", "150 °C", "300 °F", "Gas 2", "Rich fruit cakes, slow-roasted nuts"],
        ["Moderate-Low", "165 °C", "325 °F", "Gas 3", "Tea cakes, khari, baked samosas"],
        ["Moderate", "180 °C", "350 °F", "Gas 4", "Sponge cakes, cookies, muffins, brownies"],
        ["Moderate-Hot", "190 °C", "375 °F", "Gas 5", "Baked pasta, garlic bread, puff pastry"],
        ["Hot", "200 °C", "400 °F", "Gas 6", "Air fryer paneer tikka, roasted veggies, fries"],
        ["Very Hot", "220 °C", "425 °F", "Gas 7", "Tandoori chicken, naan, crispy potatoes"],
        ["Extremely Hot", "240 °C", "475 °F", "Gas 9", "Homemade pizza, broiling / charring"]
      ]
    }
  };

  // --- DOM Elements ---
  const categoryPills = document.querySelectorAll(".pill");
  const ingredientRow = document.getElementById("ingredient-row");
  const ingredientSelect = document.getElementById("ingredient-select");
  const fromValueInput = document.getElementById("from-value");
  const toValueInput = document.getElementById("to-value");
  const fromUnitSelect = document.getElementById("from-unit");
  const toUnitSelect = document.getElementById("to-unit");
  const swapBtn = document.getElementById("swap-btn");
  const kitchenNote = document.getElementById("kitchen-note");
  const presetChips = document.getElementById("preset-chips");

  const chartTabs = document.querySelectorAll(".chart-tab");
  const chartSearch = document.getElementById("chart-search");
  const chartContainer = document.getElementById("chart-container");
  const printChartBtn = document.getElementById("print-chart-btn");

  const qrUrlInput = document.getElementById("qr-url-input");
  const qrUpdateBtn = document.getElementById("qr-update-btn");
  const downloadQrBtn = document.getElementById("download-qr-btn");
  const copyUrlBtn = document.getElementById("copy-url-btn");
  const qrRender = document.getElementById("qr-render");
  const qrStatus = document.getElementById("qr-status");
  const qrCaption = document.getElementById("qr-caption");

  // --- State ---
  let currentCategory = "weight";
  let currentChart = "weights";
  let lastEdited = "from";

  // --- Helper Functions ---
  function formatNumber(num) {
    if (!Number.isFinite(num)) return "";
    if (Math.abs(num) < 1e-6 && num !== 0) return num.toExponential(2);
    const rounded = Math.round(num * 10000) / 10000;
    return Number(rounded.toPrecision(6)).toString();
  }

  function populateSelect(selectEl, items, valueKey = "id", labelKey = "label") {
    selectEl.innerHTML = "";
    items.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item[valueKey];
      opt.textContent = item[labelKey];
      selectEl.appendChild(opt);
    });
  }

  function getSelectedIngredient() {
    const id = ingredientSelect.value;
    return INGREDIENTS.find((i) => i.id === id) || INGREDIENTS[0];
  }

  // Temperature conversions
  function toCelsius(val, unit) {
    if (unit === "c") return val;
    if (unit === "f") return ((val - 32) * 5) / 9;
    // Gas mark: Gas 1 = 135°C, each step ≈ +14°C (standard UK/OTG mapping)
    return 121 + val * 14;
  }

  function fromCelsius(c, unit) {
    if (unit === "c") return c;
    if (unit === "f") return (c * 9) / 5 + 32;
    return (c - 121) / 14;
  }

  function convertValue(val, fromUnit, toUnit, category) {
    if (Number.isNaN(val)) return NaN;

    if (category === "weight") {
      const u1 = WEIGHT_UNITS.find((u) => u.id === fromUnit);
      const u2 = WEIGHT_UNITS.find((u) => u.id === toUnit);
      if (!u1 || !u2) return NaN;
      return (val * u1.factor) / u2.factor;
    }

    if (category === "volume") {
      const u1 = VOLUME_UNITS.find((u) => u.id === fromUnit);
      const u2 = VOLUME_UNITS.find((u) => u.id === toUnit);
      if (!u1 || !u2) return NaN;
      return (val * u1.factor) / u2.factor;
    }

    if (category === "ingredient") {
      const ing = getSelectedIngredient();
      const u1 = INGREDIENT_UNITS.find((u) => u.id === fromUnit);
      const u2 = INGREDIENT_UNITS.find((u) => u.id === toUnit);
      if (!u1 || !u2) return NaN;

      const grams = u1.type === "wt" ? val * u1.grams : val * u1.cups * ing.gramsPerCup;
      return u2.type === "wt" ? grams / u2.grams : grams / (u2.cups * ing.gramsPerCup);
    }

    if (category === "temp") {
      const c = toCelsius(val, fromUnit);
      return fromCelsius(c, toUnit);
    }

    return NaN;
  }

  function updateKitchenNote(fromVal, toVal, fromUnit, toUnit) {
    if (!Number.isFinite(fromVal) || !Number.isFinite(toVal)) {
      kitchenNote.textContent = "Enter a number above to see instant Indian kitchen conversions.";
      return;
    }

    if (currentCategory === "weight") {
      const grams = convertValue(fromVal, fromUnit, "g", "weight");
      const pao = grams / 250;
      kitchenNote.innerHTML = `<strong>Kitchen Context:</strong> ${formatNumber(grams)} g ≈ <strong>${formatNumber(pao)} Pao</strong> (${formatNumber(grams / 1000)} kg).`;
    } else if (currentCategory === "volume") {
      const ml = convertValue(fromVal, fromUnit, "ml", "volume");
      const katori = ml / 150;
      const cups = ml / 240;
      kitchenNote.innerHTML = `<strong>Kitchen Context:</strong> ${formatNumber(ml)} ml ≈ <strong>${formatNumber(cups)} Recipe Cups</strong> or <strong>${formatNumber(katori)} Katori</strong>.`;
    } else if (currentCategory === "ingredient") {
      const ing = getSelectedIngredient();
      const grams = convertValue(fromVal, fromUnit, "g", "ingredient");
      kitchenNote.innerHTML = `<strong>${ing.name}:</strong> 1 Standard Cup (240 ml) = ${ing.gramsPerCup} g • Result equals <strong>${formatNumber(grams)} g</strong>.`;
    } else if (currentCategory === "temp") {
      const c = toCelsius(fromVal, fromUnit);
      let tip = "Moderate oven — ideal for cakes & cookies.";
      if (c < 155) tip = "Low / slow heat — great for drying spices or slow baking.";
      else if (c >= 195 && c < 220) tip = "Hot OTG / Air Fryer — great for paneer tikka & roasting.";
      else if (c >= 220) tip = "Very hot — ideal for tandoori, naan & pizza.";
      kitchenNote.innerHTML = `<strong>Oven / Air Fryer Tip:</strong> ${formatNumber(c)} °C — ${tip}`;
    }
  }

  function runConversion() {
    if (lastEdited === "from") {
      const val = parseFloat(fromValueInput.value);
      const res = convertValue(val, fromUnitSelect.value, toUnitSelect.value, currentCategory);
      toValueInput.value = formatNumber(res);
      updateKitchenNote(val, res, fromUnitSelect.value, toUnitSelect.value);
    } else {
      const val = parseFloat(toValueInput.value);
      const res = convertValue(val, toUnitSelect.value, fromUnitSelect.value, currentCategory);
      fromValueInput.value = formatNumber(res);
      updateKitchenNote(res, val, fromUnitSelect.value, toUnitSelect.value);
    }
  }

  function renderPresets() {
    presetChips.innerHTML = "";
    (PRESETS[currentCategory] || []).forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-chip";
      btn.textContent = preset.label;
      btn.addEventListener("click", () => {
        if (preset.ing) ingredientSelect.value = preset.ing;
        fromUnitSelect.value = preset.from;
        toUnitSelect.value = preset.to;
        fromValueInput.value = preset.val;
        lastEdited = "from";
        runConversion();
      });
      presetChips.appendChild(btn);
    });
  }

  function setCategory(cat) {
    currentCategory = cat;
    categoryPills.forEach((pill) => {
      const active = pill.dataset.category === cat;
      pill.classList.toggle("active", active);
      pill.setAttribute("aria-selected", active ? "true" : "false");
    });

    ingredientRow.classList.toggle("hidden", cat !== "ingredient");

    if (cat === "weight") {
      populateSelect(fromUnitSelect, WEIGHT_UNITS);
      populateSelect(toUnitSelect, WEIGHT_UNITS);
      fromUnitSelect.value = "lb";
      toUnitSelect.value = "kg";
      fromValueInput.value = "1";
    } else if (cat === "volume") {
      populateSelect(fromUnitSelect, VOLUME_UNITS);
      populateSelect(toUnitSelect, VOLUME_UNITS);
      fromUnitSelect.value = "fl_oz_us";
      toUnitSelect.value = "l";
      fromValueInput.value = "16";
    } else if (cat === "ingredient") {
      populateSelect(fromUnitSelect, INGREDIENT_UNITS);
      populateSelect(toUnitSelect, INGREDIENT_UNITS);
      fromUnitSelect.value = "cup";
      toUnitSelect.value = "g";
      fromValueInput.value = "1";
    } else if (cat === "temp") {
      populateSelect(fromUnitSelect, TEMP_UNITS);
      populateSelect(toUnitSelect, TEMP_UNITS);
      fromUnitSelect.value = "c";
      toUnitSelect.value = "f";
      fromValueInput.value = "180";
    }

    lastEdited = "from";
    renderPresets();
    runConversion();
  }

  // --- Charts ---
  function renderChart() {
    const query = chartSearch.value.trim().toLowerCase();
    let tableData;

    if (query) {
      // Search across all charts when a search query is active
      const combinedRows = [];
      Object.entries(CHARTS).forEach(([key, chart]) => {
        chart.rows.forEach((row) => {
          if (row.some((cell) => cell.toLowerCase().includes(query))) {
            combinedRows.push([key.toUpperCase(), ...row.slice(0, 4)]);
          }
        });
      });

      if (combinedRows.length === 0) {
        chartContainer.innerHTML = `<p style="padding:18px;color:#6b7280;">No matching entries found for "<strong>${escapeHtml(query)}</strong>".</p>`;
        return;
      }

      tableData = {
        headers: ["Chart", "Item / Measure", "Metric", "Imperial / Alt", "Notes / Equivalent"],
        rows: combinedRows
      };
    } else {
      tableData = CHARTS[currentChart];
    }

    const thead = `<thead><tr>${tableData.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>`;
    const tbody = `<tbody>${tableData.rows
      .map((row) => `<tr>${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${escapeHtml(cell)}</strong>` : escapeHtml(cell)}</td>`).join("")}</tr>`)
      .join("")}</tbody>`;

    chartContainer.innerHTML = `<table>${thead}${tbody}</table>`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // --- QR Code Logic ---
  function getDefaultQrUrl() {
    if (window.location.protocol === "file:") {
      return "http://localhost:8080";
    }
    return window.location.href.split("#")[0];
  }

  function renderQrCode(url) {
    const cleanUrl = (url || "").trim() || getDefaultQrUrl();
    qrCaption.textContent = cleanUrl;

    // Use qrcode-generator if loaded (online), otherwise fall back to pre-generated qrcode.svg
    if (typeof window.qrcode === "function") {
      try {
        const qr = window.qrcode(0, "M");
        qr.addData(cleanUrl);
        qr.make();
        qrRender.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
        qrStatus.textContent = "QR code updated for: " + cleanUrl;
        return;
      } catch (err) {
        // Fallback below
      }
    }

    qrRender.innerHTML = `<img src="qrcode.svg" alt="QR Code for ${escapeHtml(cleanUrl)}" />`;
    qrStatus.textContent = "Showing offline QR code (qrcode.svg).";
  }

  function downloadQrAsPng() {
    const svgEl = qrRender.querySelector("svg");
    const imgEl = qrRender.querySelector("img");

    const canvas = document.createElement("canvas");
    const size = 600;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);

    const finishDownload = (sourceImg) => {
      ctx.drawImage(sourceImg, 24, 24, size - 48, size - 48);
      const link = document.createElement("a");
      link.download = "rasoiconvert-qrcode.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      qrStatus.textContent = "Downloaded rasoiconvert-qrcode.png!";
    };

    if (svgEl) {
      const svgData = new XMLSerializer().serializeToString(svgEl);
      const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);
      const tempImg = new Image();
      tempImg.onload = () => {
        finishDownload(tempImg);
        URL.revokeObjectURL(blobUrl);
      };
      tempImg.src = blobUrl;
    } else if (imgEl) {
      const link = document.createElement("a");
      link.download = "rasoiconvert-qrcode.png";
      link.href = "qrcode.png";
      link.click();
      qrStatus.textContent = "Downloaded qrcode.png!";
    }
  }

  // --- Event Listeners ---
  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => setCategory(pill.dataset.category));
  });

  fromValueInput.addEventListener("input", () => {
    lastEdited = "from";
    runConversion();
  });

  toValueInput.addEventListener("input", () => {
    lastEdited = "to";
    runConversion();
  });

  fromUnitSelect.addEventListener("change", () => {
    lastEdited = "from";
    runConversion();
  });

  toUnitSelect.addEventListener("change", () => {
    lastEdited = "from";
    runConversion();
  });

  ingredientSelect.addEventListener("change", () => {
    lastEdited = "from";
    runConversion();
  });

  swapBtn.addEventListener("click", () => {
    const tmpUnit = fromUnitSelect.value;
    fromUnitSelect.value = toUnitSelect.value;
    toUnitSelect.value = tmpUnit;
    lastEdited = "from";
    runConversion();
  });

  chartTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentChart = tab.dataset.chart;
      chartTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      chartSearch.value = "";
      renderChart();
    });
  });

  chartSearch.addEventListener("input", renderChart);
  printChartBtn.addEventListener("click", () => window.print());

  qrUpdateBtn.addEventListener("click", () => renderQrCode(qrUrlInput.value));
  qrUrlInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") renderQrCode(qrUrlInput.value);
  });
  downloadQrBtn.addEventListener("click", downloadQrAsPng);
  copyUrlBtn.addEventListener("click", async () => {
    const url = qrUrlInput.value.trim() || getDefaultQrUrl();
    try {
      await navigator.clipboard.writeText(url);
      qrStatus.textContent = "Copied link to clipboard!";
    } catch {
      qrStatus.textContent = "Link: " + url;
    }
  });

  // --- Initialize ---
  populateSelect(ingredientSelect, INGREDIENTS, "id", "name");
  setCategory("weight");
  renderChart();

  const initialUrl = getDefaultQrUrl();
  qrUrlInput.value = initialUrl;
  // Wait briefly for deferred qrcode-generator script if online
  window.addEventListener("load", () => renderQrCode(qrUrlInput.value));
})();
