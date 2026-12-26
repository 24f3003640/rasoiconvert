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
          ["Saffron (Kesar)", "Turmeric (pinch) + Cardamom", "Gives golden color & warmth (not identical aroma)"],
          ["1 Egg (Cakes / Muffins)", "¼ cup Dahi (Curd) or Mashed Banana", "Adds moisture; pair with ½ tsp baking powder"],
          ["1 Egg (Binding / Cutlets)", "2 tbsp Besan + 2 tbsp Water", "Whisk into smooth slurry for tikkis & pakoras"],
          ["1 Egg (Cookies / Breads)", "1 tbsp Ground Flax/Chia + 3 tbsp Water", "Rest 5 min until gel forms (vegan egg)"]
        ]
      },
      cooker: {
        headers: ["Item / Stage", "Stovetop Cooker / Ratio", "Instant Pot / Temp", "Indian Kitchen Note"],
        rows: [
          ["Basmati Rice (Soaked)", "1–2 Whistles (medium)", "4 min High (Natural release 10m)", "1.5 cups water per 1 cup rice"],
          ["Toor / Arhar Dal", "3–4 Whistles (medium)", "8–10 min High (Natural release)", "3 cups water per 1 cup dal"],
          ["Yellow Moong Dal", "2 Whistles (medium)", "5 min High (Natural release)", "2.5 cups water per 1 cup dal"],
          ["Rajma / Kabuli Chole", "5–6 Whistles (soaked 8h)", "18–22 min High (Natural release)", "3.5 cups water per 1 cup"],
          ["Whole Potatoes (Boiled)", "3 Whistles (medium)", "10 min High (Quick release)", "Submerge halfway in water"],
          ["Chashni — Thin (Gulab Jamun)", "1 : 1 Sugar : Water", "Boil 5–6 min (102 °C)", "Sticky, no full string needed"],
          ["Chashni — 1-Taar (Jalebi / Ladoo)", "2 : 1 Sugar : Water", "105–107 °C (1-String)", "Forms 1 unbroken thread between fingers"],
          ["Chashni — 2-Taar (Barfi)", "2 : 1 Sugar : Water", "112–115 °C (2-String)", "Thick sticky syrup, sets on cooling"],
          ["Paneer Yield (1 L Full-Cream Milk)", "180–220 g Paneer", "Coagulate at 80–85 °C", "Use 2 tbsp lemon juice / vinegar"],
          ["Khoya / Mawa Yield (1 L Milk)", "200–250 g Khoya", "Simmer 35–45 min", "4–5 L milk makes ~1 kg khoya"]
        ]
      },
      spices: {
        headers: ["Spice / Leavener", "1 Pinch (Chutki)", "1 Teaspoon (5 ml)", "1 Tablespoon (15 ml)"],
        rows: [
          ["Table Salt (Namak)", "~0.4 g", "6 g", "18 g"],
          ["Turmeric (Haldi)", "~0.3 g", "2.5 g", "7.5 g"],
          ["Kashmiri Red Chilli", "~0.3 g", "2.2 g", "6.5 g"],
          ["Cumin Seeds (Jeera)", "~0.3 g", "2.5 g", "7.5 g"],
          ["Coriander Powder (Dhania)", "~0.25 g", "2.0 g", "6.0 g"],
          ["Garam Masala", "~0.3 g", "2.3 g", "7.0 g"],
          ["Baking Powder", "~0.4 g", "4.0 g", "12.0 g"],
          ["Baking Soda (Meetha Soda)", "~0.5 g", "4.6 g", "13.8 g"],
          ["Active Dry Yeast", "—", "3.1 g (= ¾ tsp Instant)", "9.3 g (= 10g Fresh)"],
          ["Instant / Rapid Yeast", "—", "3.1 g (= 1¼ tsp Active Dry)", "9.3 g (= 12g Fresh)"]
        ]
      },
      pans: {
        headers: ["Baking Pan", "Inches", "Centimeters (cm)", "Approx. Batter Capacity"],
        rows: [
          ["Small Round Cake Tin", '6" × 2"', "15 cm × 5 cm", "3–4 Cups"],
          ["Medium Round Cake Tin", '8" × 2"', "20 cm × 5 cm", "5–6 Cups"],
          ["Large Round Cake Tin", '9" × 2"', "23 cm × 5 cm", "6–8 Cups"],
          ["Square Baking Pan", '8" × 8" × 2"', "20 × 20 × 5 cm", "7–8 Cups"],
          ["Large Square Pan", '9" × 9" × 2"', "23 × 23 × 5 cm", "9–10 Cups"],
          ["Rectangular Tray", '9" × 13" × 2"', "23 × 33 × 5 cm", "12–14 Cups"],
          ["Standard Loaf Tin", '9" × 5" × 3"', "23 × 13 × 7.5 cm", "6–8 Cups"]
        ]
      },
      soaking: {
        headers: ["Dal / Legume / Seed", "Soaking Time", "Sprouting / Whistles", "Kitchen Tip"],
        rows: [
          ["Yellow Moong Dal", "15–30 min", "2–3 whistles", "Can also be cooked directly without soaking"],
          ["Toor / Arhar Dal", "30–45 min", "3–4 whistles", "Soaking cuts gas & improves digestion"],
          ["Chana Dal", "2–4 hours", "5–6 whistles", "Needs longer soak so it softens evenly"],
          ["Whole Urad Dal (Dal Makhani)", "6–8 hours (overnight)", "5–6 whistles", "Overnight soak gives the creamiest texture"],
          ["Rajma (Kidney Beans)", "8–10 hours (overnight)", "6–8 whistles", "Discard soaking water; cook in fresh water"],
          ["Kabuli Chana (Chickpeas)", "8–10 hours (overnight)", "5–6 whistles", "Add 1 tea bag or amla for dark Amritsari colour"],
          ["Kala Chana (Black Chickpeas)", "8–10 hours (overnight)", "5–7 whistles", "Sprouts in 36–48 hrs after draining"],
          ["Green Moong (Sprouts)", "8 hours soak", "24–36 hrs sprout time", "Rinse lightly once a day; fridge life 3–4 days"],
          ["Moth Beans (Matki)", "8 hours soak", "24–30 hrs sprout time", "Ideal for Misal Pav & Usal"],
          ["Methi Seeds (Sprouts)", "6–8 hours soak", "24 hrs (eat small)", "Tastes bitter if over-sprouted"]
        ]
      },
      shelf: {
        headers: ["Indian Kitchen Item", "Room Temp", "Fridge (2–4 °C)", "Freezer / Storage Tip"],
        rows: [
          ["Cooked Dal", "4–5 hours max", "3–4 days", "2–3 months frozen (freeze without tadka)"],
          ["Cooked Rice / Pulao", "4 hours max", "3–4 days", "1–2 months frozen; reheat steaming hot"],
          ["Chapati / Roti Dough", "Do not leave out", "2–3 days", "Coat lightly with oil/ghee & seal airtight"],
          ["Fresh Paneer", "2 hours max", "5–7 days", "Submerge in fresh water in box; change every 2 days"],
          ["Dahi / Curd", "2 hours max", "5–7 days", "Keep sealed to avoid absorbing fridge smells"],
          ["Ginger-Garlic Paste", "2 hours", "1–2 weeks", "3–6 months frozen; add pinch of salt + oil"],
          ["Fresh Grated Coconut", "4 hours", "3–5 days", "2–3 months in freezer zip-lock bag"],
          ["Dosa / Idli Batter", "8–12 hrs (ferment)", "4–5 days", "Add salt only before making if storing longer"],
          ["Atta (Wheat Flour)", "2–3 months", "4–6 months", "Keep airtight; add 2 bay leaves (tej patta)"],
          ["Pure Ghee", "3–6 months", "6–12 months", "Always use a completely dry spoon"]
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
  const topNavLinks = document.querySelectorAll(".nav-link");
  const appViews = document.querySelectorAll(".app-view");
  const katoriToggleBtn = document.getElementById("katori-toggle-btn");
  const katoriBar = document.getElementById("katori-bar");
  const katoriBadgeMl = document.getElementById("katori-badge-ml");
  const qrModal = document.getElementById("qr-modal");
  const openQrBtn = document.getElementById("open-qr-btn");
  const closeQrBtn = document.getElementById("close-qr-btn");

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

  function switchView(viewId) {
    const targetId = viewId || "converter";
    appViews.forEach((v) => {
      const match = v.id === targetId;
      v.classList.toggle("hidden", !match);
      v.classList.toggle("active", match);
    });
    topNavLinks.forEach((l) => l.classList.toggle("active", l.dataset.view === targetId));
    mobileNavLinks.forEach((l) => l.classList.toggle("active", l.dataset.view === targetId));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- Custom Katori ---
  function setKatoriMl(ml) {
    const val = Math.max(50, Math.min(500, Number(ml) || 150));
    katoriMl = val;
    localStorage.setItem("rasoi_katori_ml", String(val));
    katoriCustomInput.value = val;
    if (katoriBadgeMl) katoriBadgeMl.textContent = `${val} ml`;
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
      const f = fromCelsius(c, "f");
      const afC = Math.max(80, Math.round(c - 20));
      const afF = Math.max(175, Math.round(f - 25));
      let tip = "Moderate oven — ideal for cakes & cookies.";
      if (c < 155) tip = "Low / slow heat — great for drying spices or slow baking.";
      else if (c >= 195 && c < 220) tip = "Hot OTG — great for paneer tikka & roasting.";
      else if (c >= 220) tip = "Very hot — ideal for tandoori, naan & pizza.";
      kitchenNote.innerHTML = `<strong>OTG Tip:</strong> ${formatNumber(c)} °C — ${tip}<br><strong>Air Fryer Equivalent:</strong> ~<strong>${afC} °C (${afF} °F)</strong> &amp; reduce baking time by ~20%.`;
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

  const chaiCups = document.getElementById("chai-cups");
  const chaiStyle = document.getElementById("chai-style");
  const chaiResult = document.getElementById("chai-result");
  const partyGuests = document.getElementById("party-guests");
  const partyBuffer = document.getElementById("party-buffer");
  const partyResult = document.getElementById("party-result");
  const partyWaBtn = document.getElementById("party-wa-btn");

  function updateChaiCalc() {
    const cups = Math.max(1, parseInt(chaiCups.value, 10) || 4);
    const style = chaiStyle.value;
    const totalLiquid = cups * 170; // accounts for ~12% boil-off to yield 150ml/cup
    const waterRatio = style === "milky" ? 0.5 : style === "light" ? 0.7 : 0.6;
    const waterMl = Math.round(totalLiquid * waterRatio);
    const milkMl = Math.round(totalLiquid * (1 - waterRatio));
    const teaTsp = +(cups * (style === "light" ? 0.85 : 1)).toFixed(1);
    const teaGrams = Math.round(teaTsp * 2.5);
    const cardamom = Math.max(1, Math.round(cups * 0.6));
    const gingerIn = +(cups * 0.2).toFixed(1);

    chaiResult.innerHTML = `
      <div class="stat-box"><div class="stat-label">Water + Full-Cream Milk</div><div class="stat-value">${waterMl} ml + ${milkMl} ml</div><div class="stat-sub">Yields ${cups} × 150 ml cups</div></div>
      <div class="stat-box"><div class="stat-label">CTC Tea Leaves</div><div class="stat-value">${teaTsp} tsp (~${teaGrams} g)</div><div class="stat-sub">Sugar: ~${cups} tsp (to taste)</div></div>
      <div class="stat-box"><div class="stat-label">Masala (Ginger &amp; Elaichi)</div><div class="stat-value">${cardamom} cardamom</div><div class="stat-sub">+ ${gingerIn}" crushed ginger</div></div>
    `;
  }

  function updatePartyCalc() {
    const guests = Math.max(2, parseInt(partyGuests.value, 10) || 15);
    const mult = parseFloat(partyBuffer.value) || 1;
    const eff = guests * mult;
    const riceG = Math.round(eff * 75);
    const dalG = Math.round(eff * 45);
    const paneerG = Math.round(eff * 100);
    const rotis = Math.round(eff * 3);
    const attaG = rotis * 32;
    const sweets = Math.round(eff * 2);

    const fmtKg = (g) => (g >= 1000 ? `${(g / 1000).toFixed(2)} kg` : `${g} g`);

    partyResult.innerHTML = `
      <div class="stat-box"><div class="stat-label">Raw Rice (Jeera/Pulao)</div><div class="stat-value">${fmtKg(riceG)}</div><div class="stat-sub">For Biryani: ${fmtKg(Math.round(eff * 105))}</div></div>
      <div class="stat-box"><div class="stat-label">Raw Dal (Tadka/Makhani)</div><div class="stat-value">${fmtKg(dalG)}</div><div class="stat-sub">Dry lentils before soaking</div></div>
      <div class="stat-box"><div class="stat-label">Paneer / Main Sabzi</div><div class="stat-value">${fmtKg(paneerG)}</div><div class="stat-sub">Use 65% each if serving 2 mains</div></div>
      <div class="stat-box"><div class="stat-label">Rotis / Naan (${rotis} pcs)</div><div class="stat-value">${fmtKg(attaG)} Atta</div><div class="stat-sub">+ ${sweets} Gulab Jamun / sweet pcs</div></div>
    `;

    if (partyWaBtn) {
      const text = `Party Prep List (${guests} guests):\n• Rice (raw): ${fmtKg(riceG)}\n• Dal (raw): ${fmtKg(dalG)}\n• Paneer/Main: ${fmtKg(paneerG)}\n• Rotis: ${rotis} pcs (${fmtKg(attaG)} atta)\n• Sweets: ${sweets} pcs`;
      partyWaBtn.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
    }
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

  const qaQty = document.getElementById("qa-qty");
  const qaUnit = document.getElementById("qa-unit");
  const qaItem = document.getElementById("qa-item");
  const qaAddBtn = document.getElementById("qa-add-btn");
  const pasteRecipeBtn = document.getElementById("paste-recipe-btn");
  const clearRecipeBtn = document.getElementById("clear-recipe-btn");
  const metricToggleBtn = document.getElementById("metric-toggle-btn");
  const waShareBtn = document.getElementById("wa-share-btn");
  let convertToMetric = false;

  function findIngredientDensity(text) {
    const t = text.toLowerCase();
    const map = [
      ["atta", 120], ["whole wheat", 120], ["maida", 125], ["all-purpose", 125], ["flour", 125],
      ["besan", 95], ["gram flour", 95], ["suji", 170], ["rava", 170], ["semolina", 170],
      ["rice", 185], ["poha", 85], ["powdered sugar", 120], ["bura", 120], ["sugar", 200],
      ["jaggery", 160], ["gud", 160], ["ghee", 215], ["oil", 215], ["butter", 225],
      ["milk", 240], ["water", 240], ["dahi", 240], ["curd", 240], ["yogurt", 240],
      ["dal", 195], ["oats", 90], ["cocoa", 85], ["coconut", 100], ["peanut", 145]
    ];
    for (const [key, g] of map) {
      if (t.includes(key)) return g;
    }
    return null;
  }

  function formatMetricLine(scaledVal, rest) {
    const m = rest.match(/^(fl\.?\s*oz|fluid\s+ounces?|cups?|katoris?|tbsps?|tablespoons?|tsps?|teaspoons?|oz|ounces?|lbs?|pounds?|sticks?|pao)\b\s*(.*)$/i);
    if (!m) return `${toFractionStr(scaledVal)} ${rest}`;
    const unit = m[1].toLowerCase().replace(/\s+/g, " ");
    const itemText = m[2];
    const density = findIngredientDensity(itemText);

    if (unit.startsWith("oz") || unit.startsWith("ounce")) {
      return `${Math.round(scaledVal * 28.35)} g ${itemText}`;
    }
    if (unit.startsWith("lb") || unit.startsWith("pound")) {
      return `${Math.round(scaledVal * 453.59)} g ${itemText}`;
    }
    if (unit.startsWith("stick")) {
      return `${Math.round(scaledVal * 113.4)} g ${itemText}`;
    }
    if (unit === "pao") {
      return `${Math.round(scaledVal * 250)} g ${itemText}`;
    }

    let ml = 0;
    if (unit.startsWith("fl") || unit.startsWith("fluid")) ml = scaledVal * 29.5735;
    else if (unit.startsWith("cup")) ml = scaledVal * 240;
    else if (unit.startsWith("katori")) ml = scaledVal * katoriMl;
    else if (unit.startsWith("tbsp") || unit.startsWith("tablespoon")) ml = scaledVal * 15;
    else if (unit.startsWith("tsp") || unit.startsWith("teaspoon")) ml = scaledVal * 5;

    if (ml > 0) {
      if (density) {
        const g = Math.round((ml / 240) * density);
        return `${g} g ${itemText}`;
      }
      return `${Math.round(ml)} ml ${itemText}`;
    }
    return `${toFractionStr(scaledVal)} ${rest}`;
  }

  function runScaler() {
    const lines = scalerInput.value.split("\n");
    const spiceRegex = /\b(salt|namak|chilli|chili|mirch|pepper|masala|baking soda|baking powder|eno|cayenne|hing|asafoetida)\b/i;
    let hasSpiceWarning = false;
    const plainLines = [];

    scalerMultLabel.textContent = `${formatNumber(currentMult)}×`;
    scaleFactorBadge.textContent = `${formatNumber(currentMult)}×`;

    const rendered = lines
      .map((raw) => {
        const line = raw.trim();
        if (!line) return "";
        const parsed = parseLeadingNumber(line);
        const isSpice = spiceRegex.test(line);
        if (isSpice && currentMult >= 2) hasSpiceWarning = true;

        let text = line;
        if (parsed) {
          const scaledVal = parsed.val * currentMult;
          text = convertToMetric
            ? formatMetricLine(scaledVal, parsed.rest)
            : `${toFractionStr(scaledVal)} ${parsed.rest}`;
        }
        plainLines.push(text);

        return `<div class="scaled-line"><span>${escapeHtml(text)}</span>${
          isSpice && currentMult >= 2 ? '<span class="spice-tag">⚠️ Adjust to taste</span>' : ""
        }</div>`;
      })
      .filter(Boolean)
      .join("");

    scalerOutput.innerHTML = rendered || '<span style="color:var(--text-muted)">Tap "+ Add" above or paste ingredients...</span>';

    if (waShareBtn) {
      const msg = `RasoiConvert (${formatNumber(currentMult)}×):\n` + plainLines.join("\n");
      waShareBtn.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    }

    scalerOutput.querySelectorAll(".scaled-line").forEach((row) => {
      row.addEventListener("click", () => {
        row.classList.toggle("checked");
        if (navigator.vibrate) navigator.vibrate(8);
      });
    });

    if (hasSpiceWarning) {
      spiceWarning.classList.remove("hidden");
      spiceWarning.innerHTML = "<strong>Chef Tip:</strong> Salt, chillies, and strong masalas don't scale linearly at 2× or higher — start with <strong>75%</strong> of the scaled spice and taste-test!";
    } else {
      spiceWarning.classList.add("hidden");
    }
  }

  if (qaAddBtn) {
    qaAddBtn.addEventListener("click", () => {
      const line = `${qaQty.value} ${qaUnit.value} ${qaItem.value}`;
      const cur = scalerInput.value.trim();
      scalerInput.value = cur ? `${cur}\n${line}` : line;
      runScaler();
      if (navigator.vibrate) navigator.vibrate(8);
    });
  }

  if (pasteRecipeBtn) {
    pasteRecipeBtn.addEventListener("click", async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (text && text.trim()) {
          scalerInput.value = text.trim();
          runScaler();
        }
      } catch {
        scalerInput.focus();
      }
    });
  }

  if (clearRecipeBtn) {
    clearRecipeBtn.addEventListener("click", () => {
      scalerInput.value = "";
      runScaler();
    });
  }

  if (metricToggleBtn) {
    metricToggleBtn.addEventListener("click", () => {
      convertToMetric = !convertToMetric;
      metricToggleBtn.classList.toggle("active", convertToMetric);
      metricToggleBtn.setAttribute("aria-pressed", convertToMetric ? "true" : "false");
      runScaler();
    });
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
      ["roti", "rice", "dosa", "chai", "party"].forEach((k) => {
        document.getElementById(`calc-${k}`).classList.toggle("hidden", k !== target);
      });
    });
  });

  [rotiCount, rotiSize].forEach((el) => el.addEventListener("input", updateRotiCalc));
  [riceType, riceMethod, riceCups].forEach((el) => el.addEventListener("input", updateRiceCalc));
  [dosaType, dosaServings].forEach((el) => el.addEventListener("input", updateDosaCalc));
  [chaiCups, chaiStyle].forEach((el) => el.addEventListener("input", updateChaiCalc));
  [partyGuests, partyBuffer].forEach((el) => el.addEventListener("input", updatePartyCalc));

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

  // Navigation (App-style single view)
  topNavLinks.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  mobileNavLinks.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Collapsible Katori Bar
  katoriToggleBtn.addEventListener("click", () => {
    const isHidden = katoriBar.classList.toggle("hidden");
    katoriToggleBtn.setAttribute("aria-expanded", isHidden ? "false" : "true");
  });

  // QR Modal
  openQrBtn.addEventListener("click", () => {
    qrModal.classList.remove("hidden");
    renderQrCode(qrUrlInput.value);
  });
  closeQrBtn.addEventListener("click", () => qrModal.classList.add("hidden"));
  qrModal.addEventListener("click", (e) => {
    if (e.target === qrModal) qrModal.classList.add("hidden");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      qrModal.classList.add("hidden");
      timerModal.classList.add("hidden");
    }
  });

  // --- Floating Kitchen Timer ---
  const timerModal = document.getElementById("timer-modal");
  const openTimerBtn = document.getElementById("open-timer-btn");
  const closeTimerBtn = document.getElementById("close-timer-btn");
  const timerPresetBtns = document.querySelectorAll(".timer-preset-btn");
  const timerCustomMins = document.getElementById("timer-custom-mins");
  const startCustomTimerBtn = document.getElementById("start-custom-timer-btn");
  const floatingTimer = document.getElementById("floating-timer");
  const ftDisplay = document.getElementById("ft-display");
  const ftToggleBtn = document.getElementById("ft-toggle-btn");
  const ftCloseBtn = document.getElementById("ft-close-btn");

  let timerSeconds = 0;
  let timerInterval = null;
  let timerPaused = false;

  function playTimerChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.16;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.18, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.5);
      });
    } catch {}
    if (navigator.vibrate) navigator.vibrate([120, 80, 120]);
  }

  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function startKitchenTimer(mins) {
    clearInterval(timerInterval);
    timerSeconds = Math.max(1, Math.round(mins * 60));
    timerPaused = false;
    floatingTimer.classList.remove("hidden", "done");
    ftToggleBtn.textContent = "Pause";
    ftDisplay.textContent = formatTimer(timerSeconds);
    timerModal.classList.add("hidden");

    timerInterval = setInterval(() => {
      if (timerPaused) return;
      timerSeconds -= 1;
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        ftDisplay.textContent = "Done!";
        ftToggleBtn.textContent = "Restart";
        floatingTimer.classList.add("done");
        playTimerChime();
      } else {
        ftDisplay.textContent = formatTimer(timerSeconds);
      }
    }, 1000);
  }

  openTimerBtn.addEventListener("click", () => timerModal.classList.remove("hidden"));
  closeTimerBtn.addEventListener("click", () => timerModal.classList.add("hidden"));
  timerModal.addEventListener("click", (e) => {
    if (e.target === timerModal) timerModal.classList.add("hidden");
  });
  timerPresetBtns.forEach((btn) => {
    btn.addEventListener("click", () => startKitchenTimer(Number(btn.dataset.mins)));
  });
  startCustomTimerBtn.addEventListener("click", () => {
    startKitchenTimer(parseFloat(timerCustomMins.value) || 5);
  });
  ftToggleBtn.addEventListener("click", () => {
    if (timerSeconds <= 0) {
      timerModal.classList.remove("hidden");
      return;
    }
    timerPaused = !timerPaused;
    ftToggleBtn.textContent = timerPaused ? "Resume" : "Pause";
  });
  ftCloseBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    floatingTimer.classList.add("hidden");
    floatingTimer.classList.remove("done");
  });

  // --- YouTube Recipe Hub (Hindi-weighted, by Cuisine) ---
  const RECIPE_CUISINES = [
    {
      id: "playlists",
      title: "📺 Curated YouTube Playlists (हिंदी और English)",
      recipes: [
        {
          name: "स्ट्रीट फ़ूड और रेस्टोरेंट करी प्लेलिस्ट",
          creator: "Ranveer Brar (Hindi + Eng Sub)",
          lang: "hi",
          isPlaylist: true,
          query: "Ranveer Brar street food curries playlist Hindi"
        },
        {
          name: "नाश्ता और टी-टाइम स्नैक्स प्लेलिस्ट",
          creator: "Kabita's Kitchen",
          lang: "hi",
          isPlaylist: true,
          query: "Kabitas Kitchen breakfast snacks playlist"
        },
        {
          name: "भारतीय मिठाइयाँ और त्योहार प्लेलिस्ट",
          creator: "Nisha Madhulika",
          lang: "hi",
          isPlaylist: true,
          query: "Nisha Madhulika sweets festival recipes playlist"
        },
        {
          name: "इंडो-चाइनीज़ और इटालियन प्लेलिस्ट",
          creator: "Bharatzkitchen HINDI",
          lang: "hi",
          isPlaylist: true,
          query: "Bharatzkitchen Hindi Chinese Italian recipes playlist"
        },
        {
          name: "रेस्टोरेंट स्टार्टर्स और ग्रेवी प्लेलिस्ट",
          creator: "Your Food Lab (Sanjyot Keer)",
          lang: "hi",
          isPlaylist: true,
          query: "Your Food Lab starters gravy playlist Hindi"
        },
        {
          name: "बेकरी, केक और फास्ट फ़ूड प्लेलिस्ट",
          creator: "CookingShooking Hindi",
          lang: "hi",
          isPlaylist: true,
          query: "CookingShooking Hindi cake snacks playlist"
        },
        {
          name: "Indian Home Cooking & Bachelor Basics",
          creator: "VahChef / Get Curried (r/IndianFood pick)",
          lang: "en",
          isPlaylist: true,
          query: "VahChef Get Curried Indian cooking basics playlist"
        },
        {
          name: "1-Min Quick Indian & Indo-Chinese",
          creator: "Hebbar's Kitchen",
          lang: "en",
          isPlaylist: true,
          query: "Hebbars Kitchen quick recipes playlist"
        }
      ]
    },
    {
      id: "indian",
      title: "🇮🇳 Indian Cuisine (भारतीय व्यंजन)",
      recipes: [
        {
          name: "छोले भटूरे (Punjabi Chole Bhature)",
          creator: "Ranveer Brar / Bharatzkitchen",
          lang: "hi",
          query: "Punjabi Chole Bhature Recipe in Hindi Ranveer Brar",
          ingredients: "1 cup kabuli chana\n2 cups maida\n2 tbsp suji\n1/2 cup dahi\n2 tea bags (for colour)\n1 tbsp chole masala\n1 tsp amchur\n1 tsp salt"
        },
        {
          name: "मुंबई पाव भाजी (Mumbai Pav Bhaji)",
          creator: "Your Food Lab / Kabita's Kitchen",
          lang: "hi",
          query: "Mumbai Pav Bhaji Recipe in Hindi Your Food Lab",
          ingredients: "4 potatoes\n1 cup cauliflower\n1/2 cup green peas\n1 beetroot (for colour)\n3 tbsp butter\n2 tbsp pav bhaji masala\n1 tbsp kashmiri chilli\n1 tsp salt"
        },
        {
          name: "हलवाई जैसा खस्ता समोसा (Crispy Samosa)",
          creator: "Nisha Madhulika / Bharatzkitchen",
          lang: "hi",
          query: "Halwai Style Samosa Recipe in Hindi Nisha Madhulika",
          ingredients: "2 cups maida\n4 tbsp ghee (moyan)\n1/2 tsp ajwain\n4 boiled potatoes\n1/2 cup green peas\n1 tsp coriander seeds\n1/2 tsp garam masala\n1 tsp salt"
        },
        {
          name: "गुलाब जामुन (Khoya Gulab Jamun)",
          creator: "Nisha Madhulika / Ranveer Brar",
          lang: "hi",
          query: "Gulab Jamun Recipe in Hindi Nisha Madhulika",
          ingredients: "200 g khoya (mawa)\n50 g paneer\n3 tbsp maida\n1/4 tsp baking powder\n1.5 cups sugar\n1.5 cups water\n4 green cardamom"
        },
        {
          name: "पालक पनीर (Dhaba Palak Paneer)",
          creator: "Ranveer Brar",
          lang: "hi",
          query: "Palak Paneer Recipe in Hindi Ranveer Brar",
          ingredients: "300 g palak (spinach)\n200 g paneer\n2 tbsp ghee\n1 tbsp garlic, chopped\n1 onion\n2 green chillies\n1/2 tsp garam masala\n1/2 tsp salt"
        },
        {
          name: "मूंग दाल हलवा (Instant Moong Dal Halwa)",
          creator: "CookingShooking / Nisha Madhulika",
          lang: "hi",
          query: "Moong Dal Halwa Recipe in Hindi",
          ingredients: "1 cup yellow moong dal\n1 cup ghee\n1 cup sugar\n2 cups milk\n1 tbsp suji\n1 tbsp besan\n1/2 tsp cardamom powder"
        },
        {
          name: "ढाबा स्टाइल दाल तड़का (Dal Tadka)",
          creator: "Ranveer Brar / Kabita's Kitchen",
          lang: "hi",
          query: "Dhaba Style Dal Tadka Recipe in Hindi Ranveer Brar",
          ingredients: "1/2 cup toor dal\n2 tbsp moong dal\n1 onion, chopped\n1 tomato, chopped\n2 tbsp ghee\n1/2 tsp jeera\n1/2 tsp haldi\n1 tsp kashmiri red chilli\n1/2 tsp salt"
        },
        {
          name: "पनीर बटर मसाला (Paneer Butter Masala)",
          creator: "Ranveer Brar / Bharatzkitchen",
          lang: "hi",
          query: "Paneer Butter Masala Recipe in Hindi Bharatzkitchen",
          ingredients: "250 g paneer cubes\n4 tomatoes\n2 tbsp butter\n12 cashews\n1 tbsp ginger garlic paste\n1 tbsp kashmiri chilli powder\n1 tbsp kasuri methi\n3 tbsp fresh cream\n1/2 tsp salt"
        },
        {
          name: "आलू पराठा (Aloo Paratha)",
          creator: "Kabita's Kitchen",
          lang: "hi",
          query: "Aloo Paratha Recipe in Hindi Kabitas Kitchen",
          ingredients: "2 cups atta\n4 boiled potatoes\n2 green chillies, chopped\n1/2 tsp ajwain\n1/2 tsp garam masala\n2 tbsp coriander leaves\n3 tbsp ghee\n1 tsp salt"
        },
        {
          name: "कांदा पोहा (Kanda Poha)",
          creator: "Nisha Madhulika / Kabita's Kitchen",
          lang: "hi",
          query: "Kanda Poha Recipe in Hindi Kabitas Kitchen",
          ingredients: "2 cups thick poha\n1 onion, finely chopped\n1/4 cup peanuts\n1 tsp mustard seeds\n10 curry leaves\n1/2 tsp haldi\n1 tbsp lemon juice\n1/2 tsp sugar\n1/2 tsp salt"
        },
        {
          name: "राजमा चावल (Rajma Masala)",
          creator: "Your Food Lab / Ranveer Brar",
          lang: "hi",
          query: "Punjabi Rajma Masala Recipe in Hindi Ranveer Brar",
          ingredients: "1 cup rajma (soaked overnight)\n2 onions\n3 tomatoes\n1 tbsp ginger garlic paste\n2 tbsp ghee\n1 tsp cumin seeds\n1 tsp coriander powder\n1/2 tsp garam masala\n1 tsp salt"
        },
        {
          name: "मसाला चाय (Kadak Masala Chai)",
          creator: "Ranveer Brar",
          lang: "hi",
          query: "Masala Chai Recipe in Hindi Ranveer Brar",
          ingredients: "1 cup water\n1 cup full cream milk\n2 tsp tea leaves\n2 tsp sugar\n1 inch ginger, crushed\n2 green cardamom"
        },
        {
          name: "South Indian Crispy Dosa",
          creator: "Hebbar's Kitchen",
          lang: "en",
          query: "Crispy Masala Dosa Recipe Hebbars Kitchen",
          ingredients: "3 cups idli rice\n1 cup urad dal\n1/2 cup poha\n1 tsp methi seeds\n1 tsp salt\n3 tbsp oil"
        },
        {
          name: "Hyderabadi Veg Biryani",
          creator: "Your Food Lab",
          lang: "en",
          query: "Veg Dum Biryani Recipe Your Food Lab",
          ingredients: "2 cups basmati rice\n2 cups mixed vegetables\n1/2 cup curd\n2 fried onions\n2 tbsp ghee\n1 tbsp biryani masala\n1 tsp salt"
        }
      ]
    },
    {
      id: "chinese",
      title: "🥡 Chinese & Indo-Chinese (चाइनीज़)",
      recipes: [
        {
          name: "वेज हक्का नूडल्स (Veg Hakka Noodles)",
          creator: "Ranveer Brar / Bharatzkitchen",
          lang: "hi",
          query: "Veg Hakka Noodles Recipe in Hindi Ranveer Brar",
          ingredients: "150 g hakka noodles\n1/2 cup shredded cabbage\n1/2 cup capsicum\n1 onion, sliced\n1 tbsp garlic, chopped\n1 tbsp soy sauce\n1 tsp vinegar\n1/2 tsp black pepper\n2 tbsp oil"
        },
        {
          name: "वेज मंचूरियन (Veg Manchurian Gravy)",
          creator: "Kabita's Kitchen",
          lang: "hi",
          query: "Veg Manchurian Recipe in Hindi Kabitas Kitchen",
          ingredients: "2 cups grated cabbage\n1/2 cup grated carrot\n3 tbsp maida\n2 tbsp cornflour\n1 tbsp ginger garlic paste\n2 tbsp soy sauce\n1 tbsp red chilli sauce\n1 tbsp tomato ketchup"
        },
        {
          name: "चिल्ली पनीर (Chilli Paneer Dry)",
          creator: "Your Food Lab / Ranveer Brar",
          lang: "hi",
          query: "Chilli Paneer Recipe in Hindi Your Food Lab",
          ingredients: "200 g paneer cubes\n2 tbsp cornflour\n1 tbsp maida\n1 capsicum, diced\n1 onion, diced\n1 tbsp soy sauce\n1 tbsp chilli sauce\n1 tsp vinegar\n1/2 tsp black pepper"
        },
        {
          name: "वेज फ्राइड राइस (Veg Fried Rice)",
          creator: "Bharatzkitchen HINDI",
          lang: "hi",
          query: "Veg Fried Rice Recipe in Hindi Bharatzkitchen",
          ingredients: "2 cups cooked basmati rice\n1/2 cup chopped beans & carrot\n1/4 cup spring onion\n1 tbsp garlic, chopped\n1 tbsp soy sauce\n1/2 tsp vinegar\n1/2 tsp black pepper\n2 tbsp oil"
        },
        {
          name: "Schezwan Chilli Potatoes",
          creator: "Hebbar's Kitchen",
          lang: "en",
          query: "Crispy Chilli Potato Recipe English",
          ingredients: "3 potatoes, cut in strips\n3 tbsp cornflour\n2 tbsp schezwan sauce\n1 tbsp soy sauce\n1 tbsp sesame seeds\n1/2 tsp salt"
        },
        {
          name: "वेज मोमोज़ और लाल चटनी (Veg Momos)",
          creator: "Kabita's Kitchen / Bharatzkitchen",
          lang: "hi",
          query: "Veg Momos and Chutney Recipe in Hindi Kabitas Kitchen",
          ingredients: "1.5 cups maida\n2 cups finely chopped cabbage\n1/2 cup grated carrot\n1 tbsp garlic, minced\n1 tsp soy sauce\n1/2 tsp black pepper\n1/2 tsp salt"
        },
        {
          name: "हॉट एंड सावर वेज सूप (Hot & Sour Soup)",
          creator: "Ranveer Brar",
          lang: "hi",
          query: "Veg Hot and Sour Soup Recipe in Hindi Ranveer Brar",
          ingredients: "4 cups vegetable stock or water\n1/2 cup finely chopped veggies\n2 tbsp cornflour slurry\n1 tbsp soy sauce\n1 tbsp chilli vinegar\n1/2 tsp black pepper\n1/2 tsp salt"
        },
        {
          name: "वेज स्प्रिंग रोल्स (Crispy Spring Rolls)",
          creator: "CookingShooking Hindi",
          lang: "hi",
          query: "Veg Spring Rolls Recipe in Hindi CookingShooking",
          ingredients: "1 cup maida (for sheets)\n1 cup shredded cabbage\n1/2 cup carrot & capsicum\n1 tbsp soy sauce\n1/2 tsp black pepper\n1/2 tsp salt"
        }
      ]
    },
    {
      id: "european",
      title: "🍝 European & Italian (यूरोपियन)",
      recipes: [
        {
          name: "वाइट सॉस पास्ता (White Sauce Pasta)",
          creator: "Kabita's Kitchen / Ranveer Brar",
          lang: "hi",
          query: "White Sauce Pasta Recipe in Hindi Kabitas Kitchen",
          ingredients: "2 cups penne pasta\n2 tbsp butter\n2 tbsp maida\n2 cups milk\n1/2 cup grated cheese\n1 tsp oregano\n1/2 tsp chilli flakes\n1/2 tsp black pepper\n1/2 tsp salt"
        },
        {
          name: "रेड सॉस अरबियाता पास्ता (Red Sauce Pasta)",
          creator: "Your Food Lab / Ranveer Brar",
          lang: "hi",
          query: "Red Sauce Arrabbiata Pasta Recipe in Hindi Ranveer Brar",
          ingredients: "2 cups penne pasta\n4 ripe tomatoes\n1 tbsp garlic, chopped\n2 tbsp olive oil\n1 tsp chilli flakes\n1 tsp oregano\n1/2 tsp sugar\n1/2 tsp salt"
        },
        {
          name: "तवा चीज़ मार्गरीटा पिज़्ज़ा (Margherita Pizza)",
          creator: "Bharatzkitchen HINDI",
          lang: "hi",
          query: "Tawa Margherita Pizza Recipe in Hindi Bharatzkitchen",
          ingredients: "1.5 cups maida\n1/2 cup dahi\n1/2 tsp baking powder\n3 tbsp pizza sauce\n1 cup mozzarella cheese\n1 tsp oregano\n1 tsp olive oil"
        },
        {
          name: "चीज़ गार्लिक ब्रेड (Cheese Garlic Bread)",
          creator: "Your Food Lab",
          lang: "hi",
          query: "Cheese Garlic Bread Recipe in Hindi Your Food Lab",
          ingredients: "4 bread slices\n3 tbsp soft butter\n1 tbsp garlic, minced\n1/2 cup mozzarella cheese\n1 tsp oregano\n1/2 tsp chilli flakes\n1 tbsp coriander leaves"
        },
        {
          name: "बिना ओवन वेज लज़ान्या (No-Oven Veg Lasagna)",
          creator: "CookingShooking Hindi",
          lang: "hi",
          query: "Veg Lasagna without oven Recipe in Hindi",
          ingredients: "6 lasagna sheets\n1.5 cups mixed veggies\n1 cup red pasta sauce\n1 cup white sauce\n1 cup mozzarella cheese\n1 tsp oregano"
        },
        {
          name: "Classic Creamy Mushroom Risotto",
          creator: "English Recipe",
          lang: "en",
          query: "Easy Mushroom Risotto Recipe English",
          ingredients: "1 cup arborio rice\n200 g mushrooms\n3 cups vegetable stock\n2 tbsp butter\n1/4 cup parmesan cheese\n1/2 tsp black pepper"
        }
      ]
    },
    {
      id: "western",
      title: "🍔 Western & American (वेस्टर्न)",
      recipes: [
        {
          name: "क्रिस्पी वेज बर्गर (Aloo Tikki Burger)",
          creator: "Kabita's Kitchen",
          lang: "hi",
          query: "Crispy Veg Aloo Tikki Burger Recipe in Hindi Kabitas Kitchen",
          ingredients: "2 burger buns\n3 boiled potatoes\n1/4 cup poha (for binding)\n2 tbsp mayonnaise\n2 cheese slices\n1 tomato, sliced\n1/2 tsp black pepper\n1/2 tsp salt"
        },
        {
          name: "मैक एंड चीज़ (Creamy Mac & Cheese)",
          creator: "Your Food Lab / Kabita's Kitchen",
          lang: "hi",
          query: "Mac and Cheese Recipe in Hindi",
          ingredients: "1.5 cups macaroni pasta\n2 tbsp butter\n2 tbsp maida\n1.5 cups milk\n1 cup cheddar & mozzarella cheese\n1/2 tsp mustard powder\n1/2 tsp salt"
        },
        {
          name: "बॉम्बे ग्रिल्ड चीज़ सैंडविच (Grilled Sandwich)",
          creator: "Ranveer Brar / Bharatzkitchen",
          lang: "hi",
          query: "Bombay Veg Grilled Cheese Sandwich Recipe in Hindi",
          ingredients: "4 bread slices\n2 tbsp butter\n2 tbsp green chutney\n1 boiled potato, sliced\n1 cucumber & tomato, sliced\n1/2 cup grated cheese\n1/2 tsp chaat masala"
        },
        {
          name: "फ्लफी पैनकेक (Eggless Pancakes)",
          creator: "Nisha Madhulika / Kabita's Kitchen",
          lang: "hi",
          query: "Eggless Pancake Recipe in Hindi",
          ingredients: "1 cup maida\n2 tbsp powdered sugar\n1 tsp baking powder\n3/4 cup milk\n2 tbsp melted butter\n1/2 tsp vanilla essence"
        },
        {
          name: "चॉकलेट मग केक / ब्राउनी (Eggless Brownie)",
          creator: "CookingShooking Hindi",
          lang: "hi",
          query: "Eggless Chocolate Brownie Recipe in Hindi",
          ingredients: "1 cup maida\n1/4 cup cocoa powder\n3/4 cup powdered sugar\n1/2 cup melted butter\n1/2 cup milk\n1/2 tsp baking powder"
        },
        {
          name: "Loaded Crispy French Fries",
          creator: "English Recipe",
          lang: "en",
          query: "Crispy French Fries Recipe at Home English",
          ingredients: "3 large potatoes\n1 tbsp cornflour\n1/2 tsp peri peri masala\n1/2 tsp salt\n2 cups oil for frying"
        }
      ]
    },
    {
      id: "japanese",
      title: "🍣 Japanese Cuisine (जापानी)",
      recipes: [
        {
          name: "वेज रामेन बाउल (Veg Ramen Soup)",
          creator: "Hindi Recipe",
          lang: "hi",
          query: "Veg Ramen Recipe in Hindi",
          ingredients: "150 g ramen noodles\n3 cups vegetable broth\n1 tbsp soy sauce\n1 tbsp garlic & ginger\n1/2 cup mushrooms\n1/2 cup sweet corn\n1 tsp sesame oil"
        },
        {
          name: "वेज सुशी रोल (Easy Veg Sushi)",
          creator: "Hindi Recipe",
          lang: "hi",
          query: "Veg Sushi Recipe in Hindi at Home",
          ingredients: "1 cup sushi rice (short grain)\n2 tbsp rice vinegar\n1 tbsp sugar\n1/2 tsp salt\n4 nori sheets\n1 cucumber & carrot, julienned"
        },
        {
          name: "तेरियाकी पनीर / टोफू बाउल (Teriyaki Bowl)",
          creator: "Hindi Recipe",
          lang: "hi",
          query: "Veg Teriyaki Bowl Recipe in Hindi",
          ingredients: "200 g tofu or paneer\n2 tbsp soy sauce\n1 tbsp honey or brown sugar\n1 tsp ginger, grated\n1 tsp cornflour\n1 cup cooked rice"
        },
        {
          name: "वेज टेम्पुरा (Crispy Veg Tempura)",
          creator: "Hindi Recipe",
          lang: "hi",
          query: "Veg Tempura Recipe in Hindi",
          ingredients: "1 cup maida\n2 tbsp cornflour\n1 cup ice-cold water\n1/4 tsp baking soda\n2 cups mixed veggies\n1/2 tsp salt"
        },
        {
          name: "डोरायाकी पैनकेक (Eggless Dorayaki)",
          creator: "Hindi Recipe",
          lang: "hi",
          query: "Eggless Dorayaki Recipe in Hindi",
          ingredients: "1 cup maida\n1/2 cup powdered sugar\n1/2 cup milk\n1 tbsp honey\n1/2 tsp baking soda\n1/4 cup chocolate spread"
        },
        {
          name: "Japanese Fluffy Soufflé Pancakes",
          creator: "English Recipe",
          lang: "en",
          query: "Japanese Fluffy Pancake Recipe English",
          ingredients: "1 cup maida\n2 tbsp sugar\n1 tsp baking powder\n3/4 cup milk\n1 tbsp butter\n1/2 tsp vanilla"
        }
      ]
    }
  ];

  const recipesContainer = document.getElementById("recipes-container");
  const recipeSearch = document.getElementById("recipe-search");
  const cuisineTabs = document.querySelectorAll(".cuisine-tab");
  const langBtns = document.querySelectorAll(".lang-btn");
  let activeCuisine = "indian";
  let activeLang = "all";

  function renderRecipes() {
    const q = (recipeSearch ? recipeSearch.value : "").trim().toLowerCase();
    const groups = RECIPE_CUISINES.filter((g) => activeCuisine === "all" || g.id === activeCuisine);
    const html = groups
      .map((group) => {
        const filtered = group.recipes.filter((r) => {
          const langOk = activeLang === "all" || r.lang === activeLang;
          const queryOk = !q || r.name.toLowerCase().includes(q) || r.creator.toLowerCase().includes(q) || r.query.toLowerCase().includes(q);
          return langOk && queryOk;
        });
        if (!filtered.length) return "";
        const cards = filtered
          .map((r) => {
            const ytUrl = r.isPlaylist
              ? `https://www.youtube.com/results?search_query=${encodeURIComponent(r.query)}&sp=EgIQAw%253D%253D`
              : `https://www.youtube.com/results?search_query=${encodeURIComponent(r.query)}`;
            const langLabel = r.lang === "hi" ? "हिंदी" : "English";
            const btnLabel = r.isPlaylist ? "Open Playlist on YouTube" : "Watch on YouTube";
            return `
              <article class="recipe-card">
                <div class="recipe-card-top">
                  <div>
                    <div class="recipe-title">${escapeHtml(r.name)}</div>
                    <div class="recipe-sub">${escapeHtml(r.creator)}</div>
                  </div>
                  <span class="lang-pill ${r.lang}">${langLabel}</span>
                </div>
                <div class="recipe-actions">
                  <a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="yt-btn">${btnLabel}</a>
                </div>
              </article>
            `;
          })
          .join("");
        return `
          <div class="cuisine-group">
            <h3 class="cuisine-group-title">${group.title} <span class="badge">${filtered.length}</span></h3>
            <div class="recipe-grid">${cards}</div>
          </div>
        `;
      })
      .filter(Boolean)
      .join("");

    recipesContainer.innerHTML = html || '<p style="color:var(--text-muted)">No recipes or playlists match this filter.</p>';
  }

  if (recipeSearch) recipeSearch.addEventListener("input", renderRecipes);

  cuisineTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCuisine = tab.dataset.cuisine;
      cuisineTabs.forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      renderRecipes();
    });
  });

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLang = btn.dataset.lang;
      langBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderRecipes();
    });
  });

  // --- EN / हिंदी UI Language Toggle ---
  const uiLangBtn = document.getElementById("ui-lang-btn");
  const uiLangLabel = document.getElementById("ui-lang-label");
  const UI_STRINGS = {
    en: {
      nav: { charts: "Charts", converter: "Convert", calculators: "Staples", recipes: "Recipes", scaler: "Scaler" },
      headings: {
        "charts-heading": "Kitchen Charts & Swaps",
        "converter-heading": "Food & Kitchen Converter",
        "calc-heading": "Indian Staples Calculators",
        "recipes-heading": "YouTube Recipe Hub",
        "scaler-heading": "Smart Recipe Scaler"
      },
      chartTabs: {
        weights: "Weights",
        liquids: "Liquids & Katori",
        ingredients: "Pantry (g)",
        temps: "Oven & Gas",
        cooker: "Cooker & Chashni",
        spices: "Spices & Yeast",
        pans: "Pans (in ↔ cm)",
        soaking: "Soaking & Sprouts",
        shelf: "Fridge & Shelf Life",
        substitutions: "Substitutions"
      },
      catPills: { weight: "⚖️ Weight", volume: "🥛 Liquids", ingredient: "🌾 Pantry (Cup ↔ g)", temp: "🔥 Oven °C/°F", pan: "🍰 Baking Pan" },
      calcTabs: { roti: "🫓 Roti / Atta", rice: "🍚 Rice & Dal", dosa: "🥞 Dosa / Idli", chai: "☕ Chai Batch", party: "🎉 Party Guests" },
      chartSearch: "Search (atta, oz, dahi, ghee)..."
    },
    hi: {
      nav: { charts: "चार्ट", converter: "बदलें", calculators: "रोटी-दाल", recipes: "रेसिपी", scaler: "स्केलर" },
      headings: {
        "charts-heading": "रसोई चार्ट और विकल्प",
        "converter-heading": "रसोई माप कन्वर्टर",
        "calc-heading": "रोटी, चावल, दाल और चाय",
        "recipes-heading": "यूट्यूब रेसिपी हब",
        "scaler-heading": "रेसिपी स्केलर"
      },
      chartTabs: {
        weights: "वज़न (kg/g)",
        liquids: "तरल व कटोरी",
        ingredients: "राशन (ग्राम)",
        temps: "ओवन व गैस",
        cooker: "कुकर व चाशनी",
        spices: "मसाले व यीस्ट",
        pans: "केक टिन (cm)",
        soaking: "भिगोना व अंकुरित",
        shelf: "फ्रिज व शेल्फ लाइफ",
        substitutions: "विकल्प (Swaps)"
      },
      catPills: { weight: "⚖️ वज़न", volume: "🥛 तरल", ingredient: "🌾 राशन (कप ↔ ग्राम)", temp: "🔥 ओवन °C/°F", pan: "🍰 केक टिन" },
      calcTabs: { roti: "🫓 रोटी / आटा", rice: "🍚 चावल व दाल", dosa: "🥞 डोसा / इडली", chai: "☕ चाय", party: "🎉 पार्टी मेहमान" },
      chartSearch: "खोजें (आटा, दाल, घी, पनीर, oz)..."
    }
  };

  function applyUiLang(lang) {
    const t = UI_STRINGS[lang] || UI_STRINGS.en;
    localStorage.setItem("rasoi_lang", lang);
    if (uiLangLabel) uiLangLabel.textContent = lang === "hi" ? "EN" : "हिं";
    if (uiLangBtn) {
      uiLangBtn.classList.toggle("active", lang === "hi");
      uiLangBtn.setAttribute("aria-pressed", lang === "hi" ? "true" : "false");
    }
    topNavLinks.forEach((el) => {
      if (t.nav[el.dataset.view]) el.textContent = t.nav[el.dataset.view];
    });
    mobileNavLinks.forEach((el) => {
      const span = el.querySelector("span");
      if (span && t.nav[el.dataset.view]) span.textContent = t.nav[el.dataset.view];
    });
    Object.entries(t.headings).forEach(([id, txt]) => {
      const h = document.getElementById(id);
      if (h) h.textContent = txt;
    });
    chartTabs.forEach((tab) => {
      if (t.chartTabs[tab.dataset.chart]) tab.textContent = t.chartTabs[tab.dataset.chart];
    });
    categoryPills.forEach((pill) => {
      if (t.catPills[pill.dataset.category]) pill.textContent = t.catPills[pill.dataset.category];
    });
    calcTabs.forEach((tab) => {
      if (t.calcTabs[tab.dataset.calc]) tab.textContent = t.calcTabs[tab.dataset.calc];
    });
    if (chartSearch) chartSearch.placeholder = t.chartSearch;
  }

  // --- Voice Search (Wet-Hands Helper) ---
  const voiceSearchBtn = document.getElementById("voice-search-btn");
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRec && voiceSearchBtn) {
    voiceSearchBtn.classList.remove("hidden");
    voiceSearchBtn.addEventListener("click", () => {
      const rec = new SpeechRec();
      rec.lang = localStorage.getItem("rasoi_lang") === "hi" ? "hi-IN" : "en-IN";
      rec.interimResults = false;
      voiceSearchBtn.textContent = "🔴";
      rec.onresult = (e) => {
        const spoken = e.results[0][0].transcript;
        chartSearch.value = spoken;
        renderChart();
      };
      rec.onend = () => { voiceSearchBtn.textContent = "🎙️"; };
      rec.onerror = () => { voiceSearchBtn.textContent = "🎙️"; };
      rec.start();
    });
  }

  // --- Saved Kitchen Notes (localStorage) ---
  const notesToggleBtn = document.getElementById("notes-toggle-btn");
  const kitchenNotesBox = document.getElementById("kitchen-notes-box");
  const kitchenNotesInput = document.getElementById("kitchen-notes-input");
  const notesSavedStatus = document.getElementById("notes-saved-status");
  if (kitchenNotesInput) {
    kitchenNotesInput.value = localStorage.getItem("rasoi_notes") || "";
    kitchenNotesInput.addEventListener("input", () => {
      localStorage.setItem("rasoi_notes", kitchenNotesInput.value);
      if (notesSavedStatus) notesSavedStatus.textContent = "Saved ✓";
    });
  }
  if (notesToggleBtn && kitchenNotesBox) {
    notesToggleBtn.addEventListener("click", () => {
      const isHidden = kitchenNotesBox.classList.toggle("hidden");
      notesToggleBtn.setAttribute("aria-expanded", isHidden ? "false" : "true");
    });
  }

  // --- 1-Tap Quick Answer Chips ---
  document.querySelectorAll(".qa-jump").forEach((chip) => {
    chip.addEventListener("click", () => {
      currentChart = chip.dataset.tab;
      chartTabs.forEach((t) => {
        const active = t.dataset.chart === currentChart;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      chartSearch.value = chip.dataset.q || "";
      renderChart();
    });
  });

  if (uiLangBtn) {
    uiLangBtn.addEventListener("click", () => {
      const next = localStorage.getItem("rasoi_lang") === "hi" ? "en" : "hi";
      applyUiLang(next);
    });
  }

  // --- Init ---
  applyUiLang(localStorage.getItem("rasoi_lang") || "en");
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
  updateChaiCalc();
  updatePartyCalc();
  renderRecipes();
  runScaler();
  renderChart();

  qrUrlInput.value = getDefaultQrUrl();
  window.addEventListener("load", () => renderQrCode(qrUrlInput.value));

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
