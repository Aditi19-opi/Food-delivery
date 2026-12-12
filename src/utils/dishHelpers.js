import { assets } from "../assets/frontend_assets/assets";

export const resolveDishImage = (image, url) => {
  if (!image) return assets.logo;
  if (
    typeof image === "string" &&
    (image.startsWith("http") || image.startsWith("/"))
  ) {
    return image;
  }
  return `${url}/images/${image}`;
};

const CATEGORY_PROFILES = {
  Salad: {
    prepTime: "12–15 min",
    calories: "320 kcal",
    dietary: "Fresh & Light",
    serving: "380g bowl",
    highlights: [
      "Crisp seasonal greens washed in chilled filtered water",
      "House vinaigrette packed separately to preserve crunch",
    ],
  },
  Rolls: {
    prepTime: "15–18 min",
    calories: "440 kcal",
    dietary: "Hand-Rolled",
    serving: "260g wrap",
    highlights: [
      "Wrapped warm to order in thin artisan flatbread",
      "Served with roasted herb dipping sauce",
    ],
  },
  Deserts: {
    prepTime: "10–12 min",
    calories: "410 kcal",
    dietary: "Pastry Kitchen",
    serving: "180g portion",
    highlights: [
      "Small-batch pastry crafted daily by our dessert chef",
      "Chilled insulated packaging for optimal texture",
    ],
  },
  Sandwich: {
    prepTime: "12–16 min",
    calories: "490 kcal",
    dietary: "Toasted Sourdough",
    serving: "310g plate",
    highlights: [
      "Layered on hearth-baked bread toasted to order",
      "Balanced protein, crisp greens, and house aioli",
    ],
  },
  Cake: {
    prepTime: "10–14 min",
    calories: "460 kcal",
    dietary: "Artisan Slice",
    serving: "200g slice",
    highlights: [
      "Rich layered sponge with real cream frosting",
      "Boxed securely for clean doorstep arrival",
    ],
  },
  "Pure Veg": {
    prepTime: "16–20 min",
    calories: "430 kcal",
    dietary: "100% Vegetarian",
    serving: "360g bowl",
    highlights: [
      "Prepared on dedicated vegetarian prep stations",
      "Locally sourced produce & aromatic whole spices",
    ],
  },
  Pasta: {
    prepTime: "18–22 min",
    calories: "580 kcal",
    dietary: "Al Dente",
    serving: "390g bowl",
    highlights: [
      "Simmered to order in small sauce pans",
      "Finished with aged parmesan and fresh basil",
    ],
  },
  Noodles: {
    prepTime: "15–20 min",
    calories: "540 kcal",
    dietary: "Wok-Seared",
    serving: "400g bowl",
    highlights: [
      "High-heat wok tossed for authentic smoky aroma",
      "Sealed thermal bowl keeps noodles piping hot",
    ],
  },
};

export const getDishDetailsMeta = (dish) => {
  const category = dish?.category || "";
  return (
    CATEGORY_PROFILES[category] || {
      prepTime: "15–20 min",
      calories: "450 kcal",
      dietary: "Chef Special",
      serving: "340g portion",
      highlights: [
        "Cooked fresh to order in our central kitchen",
        "Tamper-evident insulated delivery packaging",
      ],
    }
  );
};
