(() => {
  "use strict";

  // --- Conversion Data ---
  const WEIGHT_UNITS = [
    { id: "oz", label: "Ounce (oz)", factor: 28.349523125 },
    { id: "lb", label: "Pound (lb)", factor: 453.59237 },
    { id: "g", label: "Gram (g)", factor: 1 },
    { id: "kg", label: "Kilogram (kg)", factor: 1000 },
    { id: "pao", label: "Pao (250 g)", factor: 250 },
    { id: "stick", label: "Butter Stick (113.4 g)", factor: 113.398 },
    { id: "tola", label: "Tola (11.66 g)", factor: 11.6638038 },
    { id: "mg", label: "Milligram (mg)", factor: 0.001 }
  ];

  let katoriMl = Number(localStorage.getItem("rasoi_katori_ml")) || 150;

  function getVolumeUnits() {
    return [
      { id: "fl_oz_us", label: "Fluid Ounce (US fl oz)", factor: 29.5735295625 },
      { id: "fl_oz_uk", label: "Fluid Ounce (UK fl oz)", factor: 28.4130625 },
      { id: "l", label: "Liter (L)", factor: 1000 },
      { id: "ml", label: "Milliliter (ml)", factor: 1 },
      { id: "cup_us", label: "Recipe Cup (240 ml)", factor: 240 },
      { id: "cup_metric", label: "Metric Cup (250 ml)", factor: 250 },
      { id: "katori", label: `Your Katori (${katoriMl} ml)`, factor: katoriMl },
      { id: "tbsp", label: "Tablespoon (15 ml)", factor: 15 },
      { id: "tsp", label: "Teaspoon (5 ml)", factor: 5 },
      { id: "pint_us", label: "US Pint (473 ml)", factor: 473.176473 },
      { id: "pint_uk", label: "UK Pint (568 ml)", factor: 568.26125 }
    ];
  }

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

  function getIngredientUnits() {
    return [
      { id: "cup", label: "Standard Cup (240 ml)", type: "vol", cups: 1 },
      { id: "katori", label: `Your Katori (${katoriMl} ml)`, type: "vol", cups: katoriMl / 240 },
      { id: "tbsp", label: "Tablespoon (15 ml)", type: "vol", cups: 1 / 16 },
      { id: "tsp", label: "Teaspoon (5 ml)", type: "vol", cups: 1 / 48 },
      { id: "g", label: "Grams (g)", type: "wt", grams: 1 },
      { id: "kg", label: "Kilograms (kg)", type: "wt", grams: 1000 },
      { id: "oz", label: "Ounces (oz)", type: "wt", grams: 28.349523125 },
      { id: "lb", label: "Pounds (lb)", type: "wt", grams: 453.59237 }
    ];
  }

  const TEMP_UNITS = [
    { id: "c", label: "Celsius (°C)" },
    { id: "f", label: "Fahrenheit (°F)" },
    { id: "gas", label: "Gas Mark (1–9)" }
  ];

  const BAKING_PANS = [
    { id: "round6", label: '6" Round Cake Tin', area: Math.PI * 9 },
    { id: "round8", label: '8" Round Cake Tin', area: Math.PI * 16 },
    { id: "round9", label: '9" Round Cake Tin', area: Math.PI * 20.25 },
    { id: "square8", label: '8×8" Square Pan', area: 64 },
    { id: "square9", label: '9×9" Square Pan', area: 81 },
    { id: "rect9x13", label: '9×13" Rectangular Tray', area: 117 },
    { id: "loaf9x5", label: '9×5" Loaf Tin', area: 45 }
  ];

  const PRESETS = {
    weight: [
      { label: "1 lb → kg", from: "lb", to: "kg", val: 1 },
      { label: "8 oz → g", from: "oz", to: "g", val: 8 },
      { label: "1 Pao → g", from: "pao", to: "g", val: 1 },
      { label: "1 Stick Butter → g", from: "stick", to: "g", val: 1 }
    ],
    volume: [
      { label: "8 fl oz → ml", from: "fl_oz_us", to: "ml", val: 8 },
      { label: "32 fl oz → L", from: "fl_oz_us", to: "l", val: 32 },
      { label: "1 L → fl oz", from: "l", to: "fl_oz_us", val: 1 },
      { label: "1 Katori → ml", from: "katori", to: "ml", val: 1 }
    ],
    ingredient: [
      { label: "1 Cup Atta → g", from: "cup", to: "g", val: 1, ing: "atta" },
      { label: "1 Cup Sugar → g", from: "cup", to: "g", val: 1, ing: "sugar" },
      { label: "2 Tbsp Ghee → g", from: "tbsp", to: "g", val: 2, ing: "ghee" },
      { label: "1 Katori Dal → g", from: "katori", to: "g", val: 1, ing: "toor_dal" }
    ],
    temp: [
      { label: "180°C → °F", from: "c", to: "f", val: 180 },
      { label: "350°F → °C", from: "f", to: "c", val: 350 },
      { label: "200°C → °F", from: "c", to: "f", val: 200 },
      { label: "Gas 4 → °C", from: "gas", to: "c", val: 4 }
    ],
    pan: []
  };

  // --- Rice & Dal Data ---
  const RICE_DAL_DATA = [
    { id: "basmati", name: "Basmati Rice (Aged)", cookerRatio: 1.5, potRatio: 2.0, soak: "20–30 min", cookerNote: "1–2 whistles on medium", potNote: "12–15 min covered simmer" },
    { id: "sona", name: "Sona Masoori / Daily Rice", cookerRatio: 2.0, potRatio: 2.5, soak: "15 min", cookerNote: "2–3 whistles on medium", potNote: "15–18 min covered simmer" },
    { id: "brown", name: "Brown Rice", cookerRatio: 2.25, potRatio: 2.75, soak: "30–45 min", cookerNote: "3–4 whistles on medium", potNote: "35–40 min covered simmer" },
    { id: "toor", name: "Toor / Arhar Dal", cookerRatio: 3.0, potRatio: 4.0, soak: "15–20 min", cookerNote: "3–4 whistles on medium", potNote: "30–35 min simmer" },
    { id: "moong", name: "Yellow Moong Dal", cookerRatio: 2.5, potRatio: 3.5, soak: "10 min (optional)", cookerNote: "2 whistles on medium", potNote: "18–22 min simmer" },
    { id: "chana", name: "Chana Dal", cookerRatio: 3.0, potRatio: 4.0, soak: "45–60 min", cookerNote: "4–5 whistles on medium", potNote: "40–45 min simmer" },
    { id: "rajma", name: "Rajma / Kabuli Chole", cookerRatio: 3.5, potRatio: 5.0, soak: "8 hours (overnight)", cookerNote: "5–6 whistles (1 high, rest low)", potNote: "60–75 min simmer" }
  ];

  // --- Reference Chart Builder ---
  function getCharts() {
    return {
      weights: {
        headers: ["Common Measure", "Grams (g)", "Kilograms (kg)", "Ounces (oz)", "Pounds (lb)", "Indian Kitchen Note"],
        rows: [
          ["1 Tola", "11.66 g", "0.012 kg", "0.41 oz", "0.026 lb", "Traditional spice / gold measure"],
          ["1 Ounce (oz)", "28.35 g", "0.028 kg", "1 oz", "0.063 lb", "~2 tbsp butter or dry spices"],
          ["100 Grams", "100 g", "0.10 kg", "3.53 oz", "0.22 lb", "Standard nutrition label / masala pack"],
          ["1 Butter Stick (US)", "113.4 g", "0.113 kg", "4 oz", "0.25 lb", "½ cup butter / 8 tbsp"],
          ["1 Pao (¼ Kilo)", "250 g", "0.25 kg", "8.82 oz", "0.55 lb", "Common sabzi / paneer / curd pack"],
          ["1 Pound (lb)", "453.59 g", "0.454 kg", "16 oz", "1 lb", "Just under ½ kg (Adha Kilo)"],
          ["Adha Kilo (½ kg)", "500 g", "0.50 kg", "17.64 oz", "1.10 lb", "Standard half-kilo dal / flour bag"],
          ["1 Kilogram (kg)", "1000 g", "1 kg", "35.27 oz", "2.205 lb", "Standard 1 kg atta / rice / sugar"],
          ["Sawa Kilo", "1250 g", "1.25 kg", "44.09 oz", "2.76 lb", "1 kg + 1 Pao"]
        ]
      },
      liquids: {
        headers: ["Measure", "Milliliters (ml)", "Liters (L)", "US fl oz", "Indian Kitchen Equivalent"],
        rows: [
          ["1 Teaspoon (tsp)", "5 ml", "0.005 L", "0.17 fl oz", "1 Chammach (small)"],
          ["1 Tablespoon (tbsp)", "15 ml", "0.015 L", "0.51 fl oz", "3 Teaspoons / 1 Bara Chammach"],
          ["1 US fl oz", "29.57 ml", "0.030 L", "1 fl oz", "~2 Tablespoons"],
          ["¼ Cup", "60 ml", "0.060 L", "2.03 fl oz", "4 Tablespoons"],
          ["½ Cup", "120 ml", "0.120 L", "4.06 fl oz", "8 Tablespoons"],
          [`Your Katori (${katoriMl} ml)`, `${katoriMl} ml`, `${(katoriMl / 1000).toFixed(3)} L`, `${(katoriMl / 29.5735).toFixed(2)} fl oz`, "Customised in settings above"],
          ["1 Recipe Cup (US)", "240 ml", "0.240 L", "8.12 fl oz", `${(240 / katoriMl).toFixed(2)} Katori / 16 Tbsp`],
          ["1 Metric Cup", "250 ml", "0.250 L", "8.45 fl oz", "¼ Liter (1 Pao milk/water)"],
          ["½ Liter (Adha Liter)", "500 ml", "0.50 L", "16.91 fl oz", "2 Metric Cups / 1 Milk Pouch"],
          ["1 Liter (L)", "1000 ml", "1 L", "33.81 fl oz", "4 Metric Cups / 2 Milk Pouches"]
        ]
      },
      ingredients: {
        headers: ["Indian Pantry Item", "1 Cup (240 ml)", "½ Cup", `1 Katori (${katoriMl} ml)`, "1 Tbsp (15 ml)"],
        rows: INGREDIENTS.map((ing) => [
          ing.name,
          `${ing.gramsPerCup} g`,
          `${Math.round(ing.gramsPerCup / 2)} g`,
          `${Math.round((ing.gramsPerCup * katoriMl) / 240)} g`,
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
          ["Hot", "200 °C", "400 °F", "Gas 6", "Air fryer paneer tikka, roasted veggies"],
          ["Very Hot", "220 °C", "425 °F", "Gas 7", "Tandoori chicken, naan, crispy potatoes"],
          ["Extremely Hot", "240 °C", "475 °F", "Gas 9", "Homemade pizza, broiling / charring"]
        ]
      },
      substitutions: {
        headers: ["Out of This Item", "Use This Substitute", "Ratio / Indian Kitchen Tip"],
        rows: [
          ["Buttermilk (Chaas)", "Milk + Lemon Juice or Vinegar", "1 cup milk + 1 tbsp lemon juice; rest 5–10 min"],
          ["Curd / Dahi (1 cup)", "Buttermilk or Plain Yogurt", "¾ cup buttermilk, or 1 cup Greek yogurt thinned slightly"],
          ["Fresh Cream (Malai)", "Thick Home Malai + Milk", "Whisk ½ cup chilled malai + 2 tbsp milk; or cashew paste (vegan)"],
          ["Condensed Milk (1 can)", "Milk + Sugar + Butter", "Simmer 2 cups milk + ¾ cup sugar + 2 tbsp butter until halved"],
          ["Jaggery (Gud, 1 cup)", "Dark Brown Sugar or Coconut Sugar", "1:1 swap; add 1 tsp molasses if using white sugar"],
          ["Ghee (1 tbsp)", "Unsalted Butter or Neutral Oil", "1:1 swap (butter adds aroma; oil keeps it light)"],
          ["Paneer (200 g)", "Extra-Firm Tofu or Halloumi", "Press tofu 15 min, marinate in curd/masala before cooking"],
          ["Tamarind (Imli, 1 tbsp)", "Amchur (Dry Mango) or Lemon", "1 tsp amchur powder or 1 tbsp lemon juice"],
          ["Cornflour / Cornstarch (1 tbsp)", "Arrowroot or Maida (2 tbsp)", "Mix in cold water before adding as gravy thickener"],
          ["Baking Powder (1 tsp)", "Baking Soda + Lemon/Dahi", "¼ tsp baking soda + ½ tsp lemon juice (or ½ cup dahi in batter)"],
          ["Khoya / Mawa (1 cup)", "Milk Powder + Milk + Ghee", "1 cup milk powder + ¼ cup milk + 2 tbsp melted ghee"],
          ["Saffron (Kesar)", "Turmeric (pinch) + Cardamom", "Gives golden color & warmth (not identical aroma)"]
        ]
      }
    };
  }

  // --- DOM ---
  const wakeLockBtn = document.getElementById("wake-lock-btn");
  const themeToggleBtn = document.getElementById("theme-toggle-btn");

  const categoryPills = document.querySelectorAll(".pill");
  const katoriChips = document.querySelectorAll(".katori-chip");
  const katoriCustomInput = document.getElementById("katori-custom-input");
  const ingredientRow = document.getElementById("ingredient-row");
  const ingredientSelect = document.getElementById("ingredient-select");
  const standardConverter = document.getElementById("standard-converter");
  const panConverter = document.getElementById("pan-converter");
  const panFromSelect = document.getElementById("pan-from");
  const panToSelect = document.getElementById("pan-to");

  const fromValueInput = document.getElementById("from-value");
  const toValueInput = document.getElementById("to-value");
  const fromUnitSelect = document.getElementById("from-unit");
  const toUnitSelect = document.getElementById("to-unit");
  const swapBtn = document.getElementById("swap-btn");
  const kitchenNote = document.getElementById("kitchen-note");
  const presetChips = document.getElementById("preset-chips");
  const historyBar = document.getElementById("history-bar");
  const historyChips = document.getElementById("history-chips");

  // Calculators
  const calcTabs = document.querySelectorAll(".calc-tab");
  const rotiCount = document.getElementById("roti-count");
  const rotiSize = document.getElementById("roti-size");
  const rotiResult = document.getElementById("roti-result");
  const riceType = document.getElementById("rice-type");
  const riceMethod = document.getElementById("rice-method");
  const riceCups = document.getElementById("rice-cups");
  const riceResult = document.getElementById("rice-result");
  const dosaType = document.getElementById("dosa-type");
  const dosaServings = document.getElementById("dosa-servings");
  const dosaResult = document.getElementById("dosa-result");

  // Scaler
  const multBtns = document.querySelectorAll(".mult-btn");
  const scaleFromInput = document.getElementById("scale-from");
  const scaleToInput = document.getElementById("scale-to");
  const scaleFactorBadge = document.getElementById("scale-factor-badge");
  const scalerInput = document.getElementById("scaler-input");
  const scalerOutput = document.getElementById("scaler-output");
  const scalerMultLabel = document.getElementById("scaler-mult-label");
  const copyScaledBtn = document.getElementById("copy-scaled-btn");
  const spiceWarning = document.getElementById("spice-warning");

  // Charts & QR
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
  const mobileNavLinks = document.querySelectorAll(".mb-link");

  // --- State ---
  let currentCategory = "weight";
  let currentChart = "weights";
  let lastEdited = "from";
  let currentMult = 2;
  let wakeLock = null;
  let recentHistory = [];
  try {
    recentHistory = JSON.parse(localStorage.getItem("rasoi_history") || "[]");
  } catch {
    recentHistory = [];
  }

  // --- Helpers ---
  function formatNumber(num) {
    if (!Number.isFinite(num)) return "";
    if (Math.abs(num) < 1e-6 && num !== 0) return num.toExponential(2);
    const rounded = Math.round(num * 10000) / 10000;
    return Number(rounded.toPrecision(6)).toString();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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

  // --- Cook Mode (Wake Lock) & Dark Mode ---
  async function toggleWakeLock() {
    if (!("wakeLock" in navigator)) {
      wakeLockBtn.textContent = "🔆 Not supported";
      return;
    }
    if (wakeLock) {
      await wakeLock.release();
      wakeLock = null;
      wakeLockBtn.classList.remove("active");
      wakeLockBtn.setAttribute("aria-pressed", "false");
    } else {
      try {
        wakeLock = await navigator.wakeLock.request("screen");
        wakeLockBtn.classList.add("active");
        wakeLockBtn.setAttribute("aria-pressed", "true");
        wakeLock.addEventListener("release", () => {
          wakeLock = null;
          wakeLockBtn.classList.remove("active");
          wakeLockBtn.setAttribute("aria-pressed", "false");
        });
      } catch {
        wakeLockBtn.classList.remove("active");
      }
    }
  }

  function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeToggleBtn.classList.toggle("active", isDark);
    themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    themeToggleBtn.innerHTML = isDark ? '☀️ <span class="pill-text">Light</span>' : '🌙 <span class="pill-text">Dark</span>';
    localStorage.setItem("rasoi_dark", isDark ? "1" : "0");
  }

  // --- Custom Katori ---
  function setKatoriMl(ml) {
    const val = Math.max(50, Math.min(500, Number(ml) || 150));
    katoriMl = val;
    localStorage.setItem("rasoi_katori_ml", String(val));
    katoriCustomInput.value = val;
    katoriChips.forEach((c) => c.classList.toggle("active", Number(c.dataset.ml) === val));

    if (currentCategory === "volume" || currentCategory === "ingredient") {
      const f = fromUnitSelect.value;
      const t = toUnitSelect.value;
      const list = currentCategory === "volume" ? getVolumeUnits() : getIngredientUnits();
      populateSelect(fromUnitSelect, list);
      populateSelect(toUnitSelect, list);
      fromUnitSelect.value = f;
      toUnitSelect.value = t;
      runConversion();
    }
    renderChart();
  }

  // --- Converter Logic ---
  function getSelectedIngredient() {
    return INGREDIENTS.find((i) => i.id === ingredientSelect.value) || INGREDIENTS[0];
  }

  function toCelsius(val, unit) {
    if (unit === "c") return val;
    if (unit === "f") return ((val - 32) * 5) / 9;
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
      return u1 && u2 ? (val * u1.factor) / u2.factor : NaN;
    }
    if (category === "volume") {
      const vols = getVolumeUnits();
      const u1 = vols.find((u) => u.id === fromUnit);
      const u2 = vols.find((u) => u.id === toUnit);
      return u1 && u2 ? (val * u1.factor) / u2.factor : NaN;
    }
    if (category === "ingredient") {
      const ing = getSelectedIngredient();
      const units = getIngredientUnits();
      const u1 = units.find((u) => u.id === fromUnit);
      const u2 = units.find((u) => u.id === toUnit);
      if (!u1 || !u2) return NaN;
      const grams = u1.type === "wt" ? val * u1.grams : val * u1.cups * ing.gramsPerCup;
      return u2.type === "wt" ? grams / u2.grams : grams / (u2.cups * ing.gramsPerCup);
    }
    if (category === "temp") {
      return fromCelsius(toCelsius(val, fromUnit), toUnit);
    }
    return NaN;
  }

  function updateKitchenNote(fromVal, toVal, fromUnit, toUnit) {
    if (currentCategory === "pan") {
      const p1 = BAKING_PANS.find((p) => p.id === panFromSelect.value);
      const p2 = BAKING_PANS.find((p) => p.id === panToSelect.value);
      if (!p1 || !p2) return;
      const ratio = p2.area / p1.area;
      const pct = Math.round((ratio - 1) * 100);
      const dir = pct > 0 ? `${pct}% larger` : pct < 0 ? `${Math.abs(pct)}% smaller` : "the same size";
      kitchenNote.innerHTML = `<strong>Pan Multiplier: ${ratio.toFixed(2)}×</strong> — Your ${p2.label} is <strong>${dir}</strong> than ${p1.label}. Multiply all recipe ingredients by <strong>${ratio.toFixed(2)}×</strong> in the Scaler below!`;
      return;
    }

    if (!Number.isFinite(fromVal) || !Number.isFinite(toVal)) {
      kitchenNote.textContent = "Enter a number above to see instant Indian kitchen conversions.";
      return;
    }

    if (currentCategory === "weight") {
      const grams = convertValue(fromVal, fromUnit, "g", "weight");
      kitchenNote.innerHTML = `<strong>Kitchen Context:</strong> ${formatNumber(grams)} g ≈ <strong>${formatNumber(grams / 250)} Pao</strong> (${formatNumber(grams / 1000)} kg).`;
    } else if (currentCategory === "volume") {
      const ml = convertValue(fromVal, fromUnit, "ml", "volume");
      kitchenNote.innerHTML = `<strong>Kitchen Context:</strong> ${formatNumber(ml)} ml ≈ <strong>${formatNumber(ml / 240)} Recipe Cups</strong> or <strong>${formatNumber(ml / katoriMl)} Katori</strong> (${katoriMl} ml).`;
    } else if (currentCategory === "ingredient") {
      const ing = getSelectedIngredient();
      const grams = convertValue(fromVal, fromUnit, "g", "ingredient");
      kitchenNote.innerHTML = `<strong>${ing.name}:</strong> 1 Cup = ${ing.gramsPerCup} g • Result equals <strong>${formatNumber(grams)} g</strong>.`;
    } else if (currentCategory === "temp") {
      const c = toCelsius(fromVal, fromUnit);
      let tip = "Moderate oven — ideal for cakes & cookies.";
      if (c < 155) tip = "Low / slow heat — great for drying spices or slow baking.";
      else if (c >= 195 && c < 220) tip = "Hot OTG / Air Fryer — great for paneer tikka & roasting.";
      else if (c >= 220) tip = "Very hot — ideal for tandoori, naan & pizza.";
      kitchenNote.innerHTML = `<strong>Oven / Air Fryer Tip:</strong> ${formatNumber(c)} °C — ${tip}`;
    }
  }

  function saveToHistory(fromVal, fromUnit, toVal, toUnit) {
    if (!Number.isFinite(fromVal) || !Number.isFinite(toVal) || currentCategory === "pan") return;
    const label = `${formatNumber(fromVal)} ${fromUnit} → ${formatNumber(toVal)} ${toUnit}`;
    const entry = { label, cat: currentCategory, from: fromUnit, to: toUnit, val: fromVal, ing: ingredientSelect.value };
    recentHistory = [entry, ...recentHistory.filter((h) => h.label !== label)].slice(0, 5);
    localStorage.setItem("rasoi_history", JSON.stringify(recentHistory));
    renderHistory();
  }

  function renderHistory() {
    if (!recentHistory.length) {
      historyBar.classList.add("hidden");
      return;
    }
    historyBar.classList.remove("hidden");
    historyChips.innerHTML = "";
    recentHistory.forEach((h) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-chip";
      btn.textContent = h.label;
      btn.addEventListener("click", () => {
        setCategory(h.cat, false);
        if (h.ing) ingredientSelect.value = h.ing;
        fromUnitSelect.value = h.from;
        toUnitSelect.value = h.to;
        fromValueInput.value = h.val;
        lastEdited = "from";
        runConversion(false);
      });
      historyChips.appendChild(btn);
    });
  }

  function runConversion(record = false) {
    if (currentCategory === "pan") {
      updateKitchenNote();
      return;
    }
    if (lastEdited === "from") {
      const val = parseFloat(fromValueInput.value);
      const res = convertValue(val, fromUnitSelect.value, toUnitSelect.value, currentCategory);
      toValueInput.value = formatNumber(res);
      updateKitchenNote(val, res, fromUnitSelect.value, toUnitSelect.value);
      if (record) saveToHistory(val, fromUnitSelect.value, res, toUnitSelect.value);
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
        runConversion(true);
      });
      presetChips.appendChild(btn);
    });
  }

  function setCategory(cat, resetDefaults = true) {
    currentCategory = cat;
    categoryPills.forEach((pill) => {
      const active = pill.dataset.category === cat;
      pill.classList.toggle("active", active);
      pill.setAttribute("aria-selected", active ? "true" : "false");
    });

    ingredientRow.classList.toggle("hidden", cat !== "ingredient");
    standardConverter.classList.toggle("hidden", cat === "pan");
    panConverter.classList.toggle("hidden", cat !== "pan");

    if (cat === "weight") {
      populateSelect(fromUnitSelect, WEIGHT_UNITS);
      populateSelect(toUnitSelect, WEIGHT_UNITS);
      if (resetDefaults) {
        fromUnitSelect.value = "lb";
        toUnitSelect.value = "kg";
        fromValueInput.value = "1";
      }
    } else if (cat === "volume") {
      const vols = getVolumeUnits();
      populateSelect(fromUnitSelect, vols);
      populateSelect(toUnitSelect, vols);
      if (resetDefaults) {
        fromUnitSelect.value = "fl_oz_us";
        toUnitSelect.value = "l";
        fromValueInput.value = "16";
      }
    } else if (cat === "ingredient") {
      const units = getIngredientUnits();
      populateSelect(fromUnitSelect, units);
      populateSelect(toUnitSelect, units);
      if (resetDefaults) {
        fromUnitSelect.value = "cup";
        toUnitSelect.value = "g";
        fromValueInput.value = "1";
      }
    } else if (cat === "temp") {
      populateSelect(fromUnitSelect, TEMP_UNITS);
      populateSelect(toUnitSelect, TEMP_UNITS);
      if (resetDefaults) {
        fromUnitSelect.value = "c";
        toUnitSelect.value = "f";
        fromValueInput.value = "180";
      }
    }

    lastEdited = "from";
    renderPresets();
    runConversion(false);
  }

  // --- Indian Kitchen Calculators ---
  function updateRotiCalc() {
    const count = Math.max(1, parseInt(rotiCount.value, 10) || 12);
    const gramsPerRoti = parseInt(rotiSize.value, 10) || 32;
    const totalAtta = count * gramsPerRoti;
    const cupsAtta = totalAtta / 120;
    const waterMl = Math.round(totalAtta * 0.68);
    rotiResult.innerHTML = `
      <div class="stat-box"><div class="stat-label">Whole Wheat Atta</div><div class="stat-value">${totalAtta} g</div><div class="stat-sub">≈ ${cupsAtta.toFixed(1)} Cups (240 ml)</div></div>
      <div class="stat-box"><div class="stat-label">Warm Water</div><div class="stat-value">${waterMl} ml</div><div class="stat-sub">≈ ${(waterMl / 240).toFixed(1)} Cups (add slowly)</div></div>
      <div class="stat-box"><div class="stat-label">Salt &amp; Ghee/Oil</div><div class="stat-value">${Math.max(0.25, (count / 12) * 0.5).toFixed(2)} tsp</div><div class="stat-sub">+ 1 tsp oil/ghee for soft dough</div></div>
    `;
  }

  function updateRiceCalc() {
    const item = RICE_DAL_DATA.find((r) => r.id === riceType.value) || RICE_DAL_DATA[0];
    const cups = Math.max(0.25, parseFloat(riceCups.value) || 1);
    const method = riceMethod.value;
    const ratio = method === "cooker" ? item.cookerRatio : item.potRatio;
    const waterCups = cups * ratio;
    const waterMl = Math.round(waterCups * 240);
    const timing = method === "cooker" ? item.cookerNote : item.potNote;
    riceResult.innerHTML = `
      <div class="stat-box"><div class="stat-label">Water Needed</div><div class="stat-value">${formatNumber(waterCups)} Cups</div><div class="stat-sub">${waterMl} ml (${ratio}:1 ratio)</div></div>
      <div class="stat-box"><div class="stat-label">Soak Time</div><div class="stat-value">${item.soak}</div><div class="stat-sub">Rinse 2–3× before soaking</div></div>
      <div class="stat-box"><div class="stat-label">Cook Time / Whistles</div><div class="stat-value">${timing}</div><div class="stat-sub">Let pressure release naturally</div></div>
    `;
  }

  function updateDosaCalc() {
    const type = dosaType.value;
    const people = Math.max(1, parseInt(dosaServings.value, 10) || 4);
    const riceGrams = people * 95;
    const dalGrams = Math.round(type === "dosa" ? riceGrams / 3 : riceGrams / 4);
    const pohaGrams = Math.round(dalGrams * 0.35);
    const methiTsp = Math.max(0.5, Math.round((people / 4) * 2) / 2);
    dosaResult.innerHTML = `
      <div class="stat-box"><div class="stat-label">Idli / Parboiled Rice</div><div class="stat-value">${riceGrams} g</div><div class="stat-sub">≈ ${(riceGrams / 185).toFixed(1)} Cups</div></div>
      <div class="stat-box"><div class="stat-label">Whole Urad Dal</div><div class="stat-value">${dalGrams} g</div><div class="stat-sub">≈ ${(dalGrams / 195).toFixed(1)} Cups</div></div>
      <div class="stat-box"><div class="stat-label">Poha + Methi Seeds</div><div class="stat-value">${pohaGrams} g poha</div><div class="stat-sub">+ ${methiTsp} tsp methi (soak 4–5 hrs)</div></div>
    `;
  }

  // --- Smart Recipe Scaler ---
  function toFractionStr(num) {
    if (!Number.isFinite(num)) return "";
    const whole = Math.floor(num + 1e-6);
    const rem = num - whole;
    const fracs = [
      [0, ""],
      [0.125, "⅛"],
      [0.25, "¼"],
      [1 / 3, "⅓"],
      [0.375, "⅜"],
      [0.5, "½"],
      [0.625, "⅝"],
      [2 / 3, "⅔"],
      [0.75, "¾"],
      [0.875, "⅞"],
      [1, ""]
    ];
    let best = fracs[0];
    let minDiff = 999;
    for (const f of fracs) {
      const diff = Math.abs(rem - f[0]);
      if (diff < minDiff) {
        minDiff = diff;
        best = f;
      }
    }
    if (best[0] === 1) return String(whole + 1);
    if (minDiff > 0.06) return formatNumber(num);
    if (whole === 0) return best[1] || "0";
    return best[1] ? `${whole} ${best[1]}` : String(whole);
  }

  function parseLeadingNumber(str) {
    const m = str.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)\s*(.*)$/);
    if (!m) return null;
    const numStr = m[1].trim();
    let val = 0;
    if (numStr.includes(" ")) {
      const [w, f] = numStr.split(/\s+/);
      const [n, d] = f.split("/").map(Number);
      val = Number(w) + n / d;
    } else if (numStr.includes("/")) {
      const [n, d] = numStr.split("/").map(Number);
      val = n / d;
    } else {
      val = Number(numStr);
    }
    return { val, rest: m[2] };
  }

  function runScaler() {
    const lines = scalerInput.value.split("\n");
    const spiceRegex = /\b(salt|namak|chilli|chili|mirch|pepper|masala|baking soda|baking powder|eno|cayenne|hing|asafoetida)\b/i;
    let hasSpiceWarning = false;

    scalerMultLabel.textContent = `${formatNumber(currentMult)}×`;
    scaleFactorBadge.textContent = `${formatNumber(currentMult)}×`;

    const rendered = lines
      .map((raw) => {
        const line = raw.trim();
        if (!line) return "";
        const parsed = parseLeadingNumber(line);
        const isSpice = spiceRegex.test(line);
        if (isSpice && currentMult >= 2) hasSpiceWarning = true;

        const text = parsed
          ? `${toFractionStr(parsed.val * currentMult)} ${parsed.rest}`
          : line;

        return `<div class="scaled-line"><span>${escapeHtml(text)}</span>${
          isSpice && currentMult >= 2 ? '<span class="spice-tag">⚠️ Adjust to taste</span>' : ""
        }</div>`;
      })
      .filter(Boolean)
      .join("");

    scalerOutput.innerHTML = rendered || '<span style="color:var(--text-muted)">Type or paste ingredients on the left...</span>';

    if (hasSpiceWarning) {
      spiceWarning.classList.remove("hidden");
      spiceWarning.innerHTML = "<strong>Chef Tip:</strong> Salt, chillies, and strong masalas don't scale linearly at 2× or higher — start with <strong>75%</strong> of the scaled spice and taste-test!";
    } else {
      spiceWarning.classList.add("hidden");
    }
  }

  // --- Charts ---
  function renderChart() {
    const CHARTS = getCharts();
    const query = chartSearch.value.trim().toLowerCase();
    let tableData;

    if (query) {
      const combinedRows = [];
      Object.entries(CHARTS).forEach(([key, chart]) => {
        chart.rows.forEach((row) => {
          if (row.some((cell) => cell.toLowerCase().includes(query))) {
            combinedRows.push([key.toUpperCase(), ...row.slice(0, 3)]);
          }
        });
      });
      if (!combinedRows.length) {
        chartContainer.innerHTML = `<p style="padding:18px;color:var(--text-muted);">No matches for "<strong>${escapeHtml(query)}</strong>".</p>`;
        return;
      }
      tableData = {
        headers: ["Chart", "Item / Measure", "Value / Swap", "Details"],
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

  // --- QR Code ---
  function getDefaultQrUrl() {
    return window.location.protocol === "file:"
      ? "https://24f3003640.github.io/rasoiconvert/"
      : window.location.href.split("#")[0];
  }

  function renderQrCode(url) {
    const cleanUrl = (url || "").trim() || getDefaultQrUrl();
    qrCaption.textContent = cleanUrl;
    if (typeof window.qrcode === "function") {
      try {
        const qr = window.qrcode(0, "M");
        qr.addData(cleanUrl);
        qr.make();
        qrRender.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
        qrStatus.textContent = "QR code ready for: " + cleanUrl;
        return;
      } catch {}
    }
    qrRender.innerHTML = `<img src="qrcode.svg" alt="QR Code for ${escapeHtml(cleanUrl)}" />`;
    qrStatus.textContent = "Showing offline QR code (qrcode.svg).";
  }

  function downloadQrAsPng() {
    const svgEl = qrRender.querySelector("svg");
    const canvas = document.createElement("canvas");
    const size = 600;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);

    if (svgEl) {
      const svgData = new XMLSerializer().serializeToString(svgEl);
      const blob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);
      const tempImg = new Image();
      tempImg.onload = () => {
        ctx.drawImage(tempImg, 24, 24, size - 48, size - 48);
        const link = document.createElement("a");
        link.download = "rasoiconvert-qrcode.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
        URL.revokeObjectURL(blobUrl);
        qrStatus.textContent = "Downloaded rasoiconvert-qrcode.png!";
      };
      tempImg.src = blobUrl;
    } else {
      const link = document.createElement("a");
      link.download = "rasoiconvert-qrcode.png";
      link.href = "qrcode.png";
      link.click();
    }
  }

  // --- Event Listeners ---
  wakeLockBtn.addEventListener("click", toggleWakeLock);
  themeToggleBtn.addEventListener("click", () => applyTheme(!document.body.classList.contains("dark")));

  katoriChips.forEach((chip) => {
    chip.addEventListener("click", () => setKatoriMl(chip.dataset.ml));
  });
  katoriCustomInput.addEventListener("change", () => setKatoriMl(katoriCustomInput.value));

  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => setCategory(pill.dataset.category));
  });

  fromValueInput.addEventListener("input", () => { lastEdited = "from"; runConversion(false); });
  fromValueInput.addEventListener("change", () => { lastEdited = "from"; runConversion(true); });
  toValueInput.addEventListener("input", () => { lastEdited = "to"; runConversion(false); });
  fromUnitSelect.addEventListener("change", () => { lastEdited = "from"; runConversion(true); });
  toUnitSelect.addEventListener("change", () => { lastEdited = "from"; runConversion(true); });
  ingredientSelect.addEventListener("change", () => { lastEdited = "from"; runConversion(true); });
  panFromSelect.addEventListener("change", () => runConversion(false));
  panToSelect.addEventListener("change", () => runConversion(false));

  swapBtn.addEventListener("click", () => {
    const tmp = fromUnitSelect.value;
    fromUnitSelect.value = toUnitSelect.value;
    toUnitSelect.value = tmp;
    lastEdited = "from";
    runConversion(true);
  });

  // Calculators
  calcTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.calc;
      calcTabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      ["roti", "rice", "dosa"].forEach((k) => {
        document.getElementById(`calc-${k}`).classList.toggle("hidden", k !== target);
      });
    });
  });

  [rotiCount, rotiSize].forEach((el) => el.addEventListener("input", updateRotiCalc));
  [riceType, riceMethod, riceCups].forEach((el) => el.addEventListener("input", updateRiceCalc));
  [dosaType, dosaServings].forEach((el) => el.addEventListener("input", updateDosaCalc));

  // Scaler
  multBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMult = parseFloat(btn.dataset.mult);
      multBtns.forEach((b) => b.classList.toggle("active", b === btn));
      runScaler();
    });
  });

  [scaleFromInput, scaleToInput].forEach((el) => {
    el.addEventListener("input", () => {
      const f = parseFloat(scaleFromInput.value);
      const t = parseFloat(scaleToInput.value);
      if (f > 0 && t > 0) {
        currentMult = t / f;
        multBtns.forEach((b) => b.classList.remove("active"));
        runScaler();
      }
    });
  });

  scalerInput.addEventListener("input", runScaler);
  copyScaledBtn.addEventListener("click", async () => {
    const lines = Array.from(scalerOutput.querySelectorAll(".scaled-line span:first-child"))
      .map((s) => s.textContent)
      .join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      copyScaledBtn.textContent = "✓ Copied!";
      setTimeout(() => (copyScaledBtn.textContent = "📋 Copy"), 1800);
    } catch {}
  });

  // Charts
  chartTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentChart = tab.dataset.chart;
      chartTabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      chartSearch.value = "";
      renderChart();
    });
  });
  chartSearch.addEventListener("input", renderChart);
  printChartBtn.addEventListener("click", () => window.print());

  // QR
  qrUpdateBtn.addEventListener("click", () => renderQrCode(qrUrlInput.value));
  qrUrlInput.addEventListener("keydown", (e) => { if (e.key === "Enter") renderQrCode(qrUrlInput.value); });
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

  // Mobile nav active highlight on click
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileNavLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // --- Init ---
  applyTheme(localStorage.getItem("rasoi_dark") === "1");
  populateSelect(ingredientSelect, INGREDIENTS, "id", "name");
  populateSelect(panFromSelect, BAKING_PANS);
  populateSelect(panToSelect, BAKING_PANS);
  panFromSelect.value = "round8";
  panToSelect.value = "square9";

  populateSelect(riceType, RICE_DAL_DATA, "id", "name");
  setKatoriMl(katoriMl);
  setCategory("weight");
  renderHistory();
  updateRotiCalc();
  updateRiceCalc();
  updateDosaCalc();
  runScaler();
  renderChart();

  qrUrlInput.value = getDefaultQrUrl();
  window.addEventListener("load", () => renderQrCode(qrUrlInput.value));

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
