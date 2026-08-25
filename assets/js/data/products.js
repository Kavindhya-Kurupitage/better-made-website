/**
 * BETTER MADE — Product & Variant Catalog Data
 * Business Name: Better Made
 * Product Name: Millet Melt
 * Category: Kurakkan Cocoa Spread
 */

export const PRODUCT_CATALOG = {
  brand: "Better Made",
  title: "Millet Melt",
  category: "Kurakkan Cocoa Spread",
  subtitle: "Handcrafted Ceylon Cocoa & Finger Millet Fusion",
  origin: "Sri Lanka",
  shelfLife: "12 Months (Store in cool, dry pantry)",
  
  variants: [
    {
      id: "jar-sugar",
      sizeKey: "300g",
      sugarKey: "with-sugar",
      name: "Millet Melt 300g Jar — Classic",
      packaging: "Glass Jar",
      weight: "300g",
      sugarType: "With Sugar",
      isSugarFree: false,
      price: 1469,
      sku: "BM-MM-300G-WS",
      tagline: "The pantry centerpiece for gourmet breakfasts & desserts",
      description: "Our signature 300g glass jar of Millet Melt. Lightly kissed with natural cane sugar, perfectly balancing rich roasted Ceylon cocoa and the wholesome nuttiness of roasted Kurakkan finger millet.",
      tastingNotes: ["Velvety Cocoa", "Toasted Finger Millet", "Golden Treacle Finish"],
      benefits: [
        "Rich in Natural Calcium & Iron",
        "High Soluble Dietary Fiber",
        "Preservative & Palm-Oil Free",
        "Slow-Release Natural Energy"
      ],
      image: "assets/images/products/jar-classic.jpg",
      inStock: true,
      popular: true
    },
    {
      id: "jar-sugarfree",
      sizeKey: "300g",
      sugarKey: "sugar-free",
      name: "Millet Melt 300g Jar — Sugar Free",
      packaging: "Glass Jar",
      weight: "300g",
      sugarType: "Sugar Free",
      isSugarFree: true,
      price: 2069,
      sku: "BM-MM-300G-SF",
      tagline: "Pure artisanal indulgence for conscious living",
      description: "Handcrafted in small batches with zero added sugar. High in natural polyphenols from raw Ceylon cocoa and low-glycemic heirloom Kurakkan. Ideal for diabetic, keto, and health-focused lifestyles.",
      tastingNotes: ["Deep Intense Dark Cacao", "Roasted Nutty Undertone", "Smooth Bittersweet Finish"],
      benefits: [
        "Zero Added Refined Sugar",
        "Low Glycemic Index (Diabetic-Friendly)",
        "Packed with Cacao Antioxidants",
        "Pure Plant-Based Goodness"
      ],
      image: "assets/images/products/jar-sugarfree.jpg",
      inStock: true,
      popular: false
    },
    {
      id: "sachet-sugar",
      sizeKey: "50g",
      sugarKey: "with-sugar",
      name: "Millet Melt 50g Sachet — Classic",
      packaging: "Matte Foil Sachet",
      weight: "50g",
      sugarType: "With Sugar",
      isSugarFree: false,
      price: 229,
      sku: "BM-MM-50G-WS",
      tagline: "Single-serving luxury indulgence on the move",
      description: "An elegant, travel-ready 50g sachet sealed for freshness. Enjoy Millet Melt over your morning croissant, office snack, or fitness fuel wherever your day takes you.",
      tastingNotes: ["Rich Milk & Dark Cacao", "Warm Toasted Grain", "Subtle Caramel"],
      benefits: [
        "Single-Serve Portion Controlled",
        "Travel & Pocket Ready",
        "Rich in Wholesome Fiber",
        "Quick Natural Energy Boost"
      ],
      image: "assets/images/products/sachet-classic.jpg",
      inStock: true,
      popular: false
    },
    {
      id: "sachet-sugarfree",
      sizeKey: "50g",
      sugarKey: "sugar-free",
      name: "Millet Melt 50g Sachet — Sugar Free",
      packaging: "Matte Foil Sachet",
      weight: "50g",
      sugarType: "Sugar Free",
      isSugarFree: true,
      price: 319,
      sku: "BM-MM-50G-SF",
      tagline: "Guilt-free superfood energy in your pocket",
      description: "Pure heirloom Kurakkan and unadulterated Ceylon cacao milled to silk perfection without a grain of added sugar. Compact, discreet, and nutritious.",
      tastingNotes: ["Pure Bittersweet Cacao", "Earthy Finger Millet", "Silky Rich Texture"],
      benefits: [
        "Zero Sugar Added",
        "Keto & Low-Carb Companion",
        "Nutrient-Dense Superfood",
        "Travel Friendly"
      ],
      image: "assets/images/products/sachet-sugarfree.jpg",
      inStock: true,
      popular: false
    }
  ]
};
