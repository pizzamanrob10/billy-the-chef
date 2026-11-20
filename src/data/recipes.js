
import { recipes as originalRecipes } from "./recipesData";
// Each recipe has:
// [Meal Category, Cuisine]
//
// The recipe IDs match the recipes we built
// together in Billy the Chef.

const recipeCategories = {
  // ORIGINAL RECIPES
  "pizza": ["Dinner", "Italian"],
  "tacos": ["Dinner", "Mexican"],
  "parfait": ["Breakfast", "American"],
  "banana-sandwich": ["Lunch", "American"],

  // BREAKFAST
  "pancakes": ["Breakfast", "American"],
  "french-toast": ["Breakfast", "French"],
  "blueberry-muffins": ["Breakfast", "American"],
  "banana-bread": ["Breakfast", "American"],
  "overnight-oats": ["Breakfast", "American"],
  "waffles": ["Breakfast", "American"],

  // LUNCH
  "quesadillas": ["Lunch", "Mexican"],
  "mini-sandwiches": ["Lunch", "British"],
  "grilled-cheese": ["Lunch", "American"],
  "chicken-wrap": ["Lunch", "American"],

  // DINNER
  "mac-cheese": ["Dinner", "American"],
  "spaghetti": ["Dinner", "Italian"],
  "nachos": ["Dinner", "Tex-Mex"],
  "pita-pizza": ["Dinner", "Italian"],
  "mini-burgers": ["Dinner", "American"],
  "garlic-bread": ["Dinner", "Italian"],

  // DESSERTS
  "cookies": ["Desserts", "American"],
  "chocolate-strawberries": ["Desserts", "American"],
  "cinnamon-donuts": ["Desserts", "American"],
  "brownies": ["Desserts", "American"],
  "yogurt-pops": ["Desserts", "American"],
  "cereal-treats": ["Desserts", "American"],

  // SNACKS
  "fruit-salad": ["Snacks", "International"],
  "apple-dippers": ["Snacks", "American"],
  "veggie-dippers": ["Snacks", "International"],

  // SMOOTHIES
  "smoothie": ["Drinks", "American"],

  // MILKSHAKES
  "strawberry-milkshake": ["Drinks", "American"],
  "chocolate-milkshake": ["Drinks", "American"],
  "vanilla-milkshake": ["Drinks", "American"],
  "cookies-cream-milkshake": ["Drinks", "American"],
  "banana-milkshake": ["Drinks", "American"],
  "blueberry-milkshake": ["Drinks", "American"],
  "mango-milkshake": ["Drinks", "International"],
  "raspberry-milkshake": ["Drinks", "American"],

  // NEW BREAKFAST RECIPES
  "breakfast-burrito": ["Breakfast", "Mexican"],
  "apple-oatmeal": ["Breakfast", "American"],

  // NEW LUNCH RECIPES
  "turkey-sandwich": ["Lunch", "American"],
  "bean-burrito": ["Lunch", "Mexican"],

  // NEW DINNER RECIPES
  "baked-pasta": ["Dinner", "Italian"],
  "chicken-fried-rice": ["Dinner", "Chinese"],

  // NEW DESSERTS
  "mug-cake": ["Desserts", "American"],
  "banana-split": ["Desserts", "American"],

  // NEW SNACKS
  "hummus-pita": ["Snacks", "Middle Eastern"],

  // NEW DRINKS
  "peach-smoothie": ["Drinks", "American"],

  "teriyaki-chicken-bowl": ["Dinner", "Japanese"],
  "greek-pita": ["Lunch", "Greek"],
  "chickpea-curry": ["Dinner", "Indian"],
  "strawberry-chia-pudding": ["Breakfast", "American"],
  "pizza-bagels": ["Lunch", "American"],
  "potato-wedges": ["Snacks", "American"],
  "strawberry-shortcake": ["Desserts", "American"],
  "mango-lassi": ["Drinks", "Indian"],


};

// Add category and cuisine to every recipe,
// without changing its ingredients or steps.

export const recipes = originalRecipes.map((recipe) => {
  const tags = recipeCategories[recipe.id];

  return {
    ...recipe,
    category: tags ? tags[0] : recipe.category || "Snacks",
    cuisine: tags ? tags[1] : recipe.cuisine || "Other"
  };
});
