
//
// 👨‍🍳 BILLY THE CHEF
// Complete Recipe Database — 66 Recipes
//
// Images are illustrative.
// Actual food may look different from the pictures.
//

// Creates a food-specific image URL based on the recipe name.


function getRecipeImage(id) {
  return `${import.meta.env.BASE_URL}images/${id}.jpg`;
}




// Creates a recipe with ingredients and cooking instructions.
function makeRecipe(
  id,
  name,
  emoji,
  category,
  cuisine,
  time,
  ingredients,
  instructions
) {
  return {
    id,
    name,
    emoji,
    category,
    cuisine,
    time,
    difficulty: "Beginner",
    image: getRecipeImage(id),
    imageDisclaimer:
      "📸 Image is for illustration only. Your food may look different.",
    ingredients,
    steps: instructions.map((text, index) => ({
      title: `Step ${index + 1}`,
      text,
      emoji: ["🧼", "🥣", "🥄", "🍳", "😋"][index % 5]
    }))
  };
}

export const recipes = [

  // ============================================
  // 🍳 BREAKFAST
  // ============================================

  makeRecipe(
    "parfait",
    "Yogurt Parfait",
    "🥣",
    "Breakfast",
    "American",
    "5 minutes",
    ["1 cup yogurt", "1/2 cup berries", "1/4 cup granola"],
    [
      "Wash your hands and rinse the berries.",
      "Spoon half the yogurt into a glass.",
      "Add a layer of berries and granola.",
      "Repeat the layers and enjoy."
    ]
  ),

  makeRecipe(
    "pancakes",
    "Fluffy Pancakes",
    "🥞",
    "Breakfast",
    "American",
    "20 minutes",
    [
      "1 cup pancake mix",
      "3/4 cup milk",
      "1 egg",
      "Maple syrup"
    ],
    [
      "Wash your hands and gather the ingredients.",
      "Mix pancake mix, milk and egg until combined.",
      "Ask an adult to cook small pancakes in a lightly greased pan.",
      "Flip when bubbles form and cook until golden and cooked through.",
      "Serve with maple syrup."
    ]
  ),

  makeRecipe(
    "french-toast",
    "French Toast",
    "🍞",
    "Breakfast",
    "French",
    "15 minutes",
    [
      "2 slices bread",
      "1 egg",
      "1/4 cup milk",
      "1/4 teaspoon cinnamon"
    ],
    [
      "Whisk the egg, milk and cinnamon together.",
      "Dip each bread slice into the mixture.",
      "Ask an adult to cook the bread in a lightly greased pan.",
      "Cook both sides until golden and the egg mixture is fully cooked.",
      "Serve warm."
    ]
  ),

  makeRecipe(
    "blueberry-muffins",
    "Blueberry Muffins",
    "🫐",
    "Breakfast",
    "American",
    "30 minutes",
    [
      "1 cup flour",
      "1/3 cup sugar",
      "1 teaspoon baking powder",
      "1 egg",
      "1/2 cup milk",
      "1/4 cup oil",
      "1/2 cup blueberries"
    ],
    [
      "Ask an adult to preheat the oven to 375°F.",
      "Mix flour, sugar and baking powder.",
      "Stir in egg, milk and oil.",
      "Gently fold in the blueberries.",
      "Fill muffin cups and ask an adult to bake for 18–22 minutes until cooked through."
    ]
  ),

  makeRecipe(
    "overnight-oats",
    "Overnight Oats",
    "🥣",
    "Breakfast",
    "American",
    "5 minutes + chilling",
    [
      "1/2 cup rolled oats",
      "1/2 cup milk",
      "1/4 cup yogurt",
      "Fresh berries"
    ],
    [
      "Add oats, milk and yogurt to a jar.",
      "Stir everything together.",
      "Cover and refrigerate overnight.",
      "Top with washed berries before eating."
    ]
  ),

  makeRecipe(
    "waffles",
    "Homemade Waffles",
    "🧇",
    "Breakfast",
    "American",
    "20 minutes",
    [
      "1 cup waffle mix",
      "3/4 cup milk",
      "1 egg",
      "1 tablespoon oil"
    ],
    [
      "Mix the waffle mix, milk, egg and oil.",
      "Ask an adult to preheat the waffle maker.",
      "Carefully add batter with adult help.",
      "Cook according to the waffle maker instructions until fully cooked.",
      "Let cool slightly and enjoy."
    ]
  ),

  makeRecipe(
    "breakfast-burrito",
    "Breakfast Burrito",
    "🌯",
    "Breakfast",
    "Mexican",
    "15 minutes",
    [
      "1 tortilla",
      "2 eggs",
      "1/4 cup shredded cheese",
      "2 tablespoons salsa"
    ],
    [
      "Wash your hands and crack the eggs into a bowl.",
      "Whisk the eggs with a fork.",
      "Ask an adult to scramble the eggs until fully cooked.",
      "Place eggs, cheese and salsa in the tortilla.",
      "Fold the tortilla into a burrito."
    ]
  ),

  makeRecipe(
    "apple-oatmeal",
    "Apple Cinnamon Oatmeal",
    "🍎",
    "Breakfast",
    "American",
    "10 minutes",
    [
      "1/2 cup rolled oats",
      "1 cup milk",
      "1/2 apple",
      "1/4 teaspoon cinnamon"
    ],
    [
      "Wash the apple and ask an adult to dice it.",
      "Combine oats and milk in a saucepan.",
      "Ask an adult to cook according to the oat package instructions.",
      "Stir in the apple and cinnamon.",
      "Let cool slightly before eating."
    ]
  ),

  makeRecipe(
    "strawberry-chia-pudding",
    "Strawberry Chia Pudding",
    "🍓",
    "Breakfast",
    "American",
    "10 minutes + chilling",
    [
      "3 tablespoons chia seeds",
      "3/4 cup milk",
      "1/2 cup strawberries",
      "1 teaspoon maple syrup"
    ],
    [
      "Mix chia seeds, milk and maple syrup.",
      "Wait five minutes and stir again.",
      "Cover and refrigerate for at least two hours.",
      "Wash and slice the strawberries with adult help.",
      "Top the thickened pudding with strawberries."
    ]
  ),

  makeRecipe(
    "egg-breakfast-muffin",
    "Egg Breakfast Muffin",
    "🥚",
    "Breakfast",
    "American",
    "15 minutes",
    [
      "1 English muffin",
      "1 egg",
      "1 slice cheddar cheese",
      "1 teaspoon butter"
    ],
    [
      "Wash your hands and gather your ingredients.",
      "Ask an adult to split and toast the English muffin.",
      "Ask an adult to cook the egg until fully set.",
      "Place the cooked egg and cheese inside the muffin.",
      "Let cool slightly and enjoy."
    ]
  ),

  makeRecipe(
    "avocado-toast",
    "Avocado Toast",
    "🥑",
    "Breakfast",
    "American",
    "10 minutes",
    [
      "1 slice whole-grain bread",
      "1/2 ripe avocado",
      "3 cherry tomatoes",
      "A squeeze of lemon juice"
    ],
    [
      "Wash your hands and rinse the tomatoes.",
      "Ask an adult to toast the bread.",
      "Ask an adult to cut and remove the avocado pit.",
      "Mash the avocado with lemon juice.",
      "Spread on toast and add quartered tomatoes."
    ]
  ),

  // ============================================
  // 🥪 LUNCH
  // ============================================

  makeRecipe(
    "banana-sandwich",
    "Banana Sandwich",
    "🍌",
    "Lunch",
    "American",
    "5 minutes",
    [
      "2 slices bread",
      "1 banana",
      "2 tablespoons sunflower seed butter"
    ],
    [
      "Wash your hands.",
      "Spread sunflower seed butter on the bread.",
      "Ask an adult to slice the banana.",
      "Arrange banana slices on the bread.",
      "Close the sandwich and enjoy."
    ]
  ),

  makeRecipe(
    "quesadillas",
    "Cheesy Quesadillas",
    "🧀",
    "Lunch",
    "Mexican",
    "10 minutes",
    [
      "2 tortillas",
      "1/2 cup shredded cheese",
      "2 tablespoons salsa"
    ],
    [
      "Place cheese between two tortillas.",
      "Ask an adult to heat a pan.",
      "Cook until the cheese melts and both sides are golden.",
      "Let cool slightly.",
      "Cut into wedges with adult help and serve with salsa."
    ]
  ),

  makeRecipe(
    "mini-sandwiches",
    "Mini Sandwiches",
    "🥪",
    "Lunch",
    "British",
    "10 minutes",
    [
      "4 slices bread",
      "2 slices cheese",
      "Lettuce",
      "Sliced cucumber"
    ],
    [
      "Wash your hands and rinse the vegetables.",
      "Layer cheese, lettuce and cucumber on bread.",
      "Add the remaining bread slices.",
      "Ask an adult to cut each sandwich into small squares.",
      "Arrange on a plate."
    ]
  ),

  makeRecipe(
    "grilled-cheese",
    "Grilled Cheese",
    "🧀",
    "Lunch",
    "American",
    "10 minutes",
    [
      "2 slices bread",
      "2 slices cheese",
      "1 teaspoon butter"
    ],
    [
      "Spread butter on the outside of each bread slice.",
      "Place cheese between the slices.",
      "Ask an adult to cook the sandwich in a pan.",
      "Flip carefully and cook until golden and melted.",
      "Cool slightly before eating."
    ]
  ),

  makeRecipe(
    "pita-pizza",
    "Pita Pizza",
    "🍕",
    "Lunch",
    "Italian",
    "15 minutes",
    [
      "1 pita bread",
      "2 tablespoons pizza sauce",
      "1/4 cup mozzarella",
      "Vegetable toppings"
    ],
    [
      "Ask an adult to preheat the oven to 375°F.",
      "Spread pizza sauce on the pita.",
      "Sprinkle cheese and add toppings.",
      "Ask an adult to bake for 8–10 minutes until hot and melted.",
      "Cool slightly before eating."
    ]
  ),

  makeRecipe(
    "chicken-wrap",
    "Chicken Wrap",
    "🌯",
    "Lunch",
    "American",
    "10 minutes",
    [
      "1 tortilla",
      "1/2 cup fully cooked chicken",
      "Lettuce",
      "2 tablespoons ranch dressing"
    ],
    [
      "Wash your hands and rinse the lettuce.",
      "Use fully cooked, safely stored chicken.",
      "Place chicken and lettuce on the tortilla.",
      "Add ranch dressing.",
      "Roll tightly and enjoy."
    ]
  ),

  makeRecipe(
    "turkey-sandwich",
    "Turkey Sandwich",
    "🥪",
    "Lunch",
    "American",
    "5 minutes",
    [
      "2 slices bread",
      "2 slices ready-to-eat turkey",
      "1 slice cheese",
      "Lettuce"
    ],
    [
      "Wash your hands.",
      "Place turkey and cheese on bread.",
      "Add washed lettuce.",
      "Close the sandwich.",
      "Serve immediately."
    ]
  ),

  makeRecipe(
    "bean-burrito",
    "Bean Burrito",
    "🌯",
    "Lunch",
    "Mexican",
    "10 minutes",
    [
      "1 tortilla",
      "1/2 cup canned beans, drained",
      "1/4 cup shredded cheese",
      "2 tablespoons salsa"
    ],
    [
      "Drain and rinse the beans.",
      "Ask an adult to heat the beans until steaming hot.",
      "Place beans, cheese and salsa on the tortilla.",
      "Fold the sides and roll into a burrito.",
      "Let cool slightly before eating."
    ]
  ),

  makeRecipe(
    "greek-pita",
    "Greek Pita Pocket",
    "🥙",
    "Lunch",
    "Greek",
    "10 minutes",
    [
      "1 pita pocket",
      "1/2 cup fully cooked chicken",
      "Cucumber",
      "Tomato",
      "2 tablespoons tzatziki"
    ],
    [
      "Wash your hands and vegetables.",
      "Ask an adult to dice the cucumber and tomato.",
      "Prepare the fully cooked, safely stored chicken.",
      "Fill the pita with chicken and vegetables.",
      "Add tzatziki sauce and enjoy."
    ]
  ),

  makeRecipe(
    "pizza-bagels",
    "Pizza Bagels",
    "🥯",
    "Lunch",
    "American",
    "15 minutes",
    [
      "2 mini bagels",
      "1/4 cup pizza sauce",
      "1/2 cup mozzarella",
      "Pepperoni, optional"
    ],
    [
      "Ask an adult to preheat the oven to 375°F.",
      "Split the bagels and place on a baking tray.",
      "Add pizza sauce, cheese and optional pepperoni.",
      "Ask an adult to bake for 8–10 minutes until heated through.",
      "Let cool slightly before serving."
    ]
  ),

  makeRecipe(
    "caprese-sandwich",
    "Caprese Sandwich",
    "🥪",
    "Lunch",
    "Italian",
    "10 minutes",
    [
      "2 slices bread",
      "2 slices fresh mozzarella",
      "1 small tomato",
      "2 basil leaves",
      "1 teaspoon olive oil"
    ],
    [
      "Wash your hands and rinse the tomato and basil.",
      "Ask an adult to slice the tomato.",
      "Place mozzarella and tomato on one bread slice.",
      "Add basil and a drizzle of olive oil.",
      "Close the sandwich and enjoy."
    ]
  ),

  makeRecipe(
    "veggie-quesadilla",
    "Veggie Quesadilla",
    "🌽",
    "Lunch",
    "Mexican",
    "15 minutes",
    [
      "2 tortillas",
      "1/2 cup shredded cheese",
      "1/4 cup cooked corn",
      "1/4 cup finely diced bell pepper",
      "2 tablespoons salsa"
    ],
    [
      "Wash your hands and rinse the bell pepper.",
      "Ask an adult to dice the pepper into small pieces.",
      "Place cheese, corn and pepper between the tortillas.",
      "Ask an adult to cook in a pan until the cheese melts and both sides are golden.",
      "Cool slightly, cut into wedges and serve with salsa."
    ]
  ),

  // ============================================
  // 🍝 DINNER
  // ============================================

  makeRecipe(
    "pizza",
    "Homemade Pizza",
    "🍕",
    "Dinner",
    "Italian",
    "25 minutes",
    [
      "1 ready-made pizza base",
      "1/2 cup pizza sauce",
      "1 cup mozzarella",
      "Favorite toppings"
    ],
    [
      "Ask an adult to preheat the oven according to the pizza base package.",
      "Place the pizza base on a baking tray.",
      "Spread pizza sauce over the base.",
      "Add cheese and your favorite toppings.",
      "Ask an adult to bake until the crust is golden and the toppings are cooked."
    ]
  ),

  makeRecipe(
    "tacos",
    "Easy Tacos",
    "🌮",
    "Dinner",
    "Mexican",
    "20 minutes",
    [
      "4 taco shells",
      "1 cup fully cooked seasoned ground beef or beans",
      "Lettuce",
      "Shredded cheese",
      "Salsa"
    ],
    [
      "Wash your hands and rinse the lettuce.",
      "Ask an adult to prepare the taco filling and heat it thoroughly.",
      "Arrange the taco shells on plates.",
      "Fill with the cooked filling, lettuce and cheese.",
      "Add salsa and enjoy."
    ]
  ),

  makeRecipe(
    "mac-cheese",
    "Mac and Cheese",
    "🧀",
    "Dinner",
    "American",
    "20 minutes",
    [
      "2 cups macaroni",
      "1 cup shredded cheddar",
      "1/2 cup milk",
      "1 tablespoon butter"
    ],
    [
      "Ask an adult to boil the macaroni according to the package.",
      "Drain the pasta carefully with adult help.",
      "Warm milk and butter in a saucepan.",
      "Stir in cheese until melted.",
      "Combine with macaroni and serve warm."
    ]
  ),

  makeRecipe(
    "spaghetti",
    "Spaghetti with Tomato Sauce",
    "🍝",
    "Dinner",
    "Italian",
    "20 minutes",
    [
      "200 g spaghetti",
      "1 cup tomato pasta sauce",
      "Parmesan cheese"
    ],
    [
      "Ask an adult to boil water.",
      "Cook spaghetti according to the package instructions.",
      "Ask an adult to warm the tomato sauce.",
      "Drain the pasta carefully.",
      "Combine with sauce and sprinkle with Parmesan."
    ]
  ),

  makeRecipe(
    "nachos",
    "Cheesy Nachos",
    "🧀",
    "Dinner",
    "Tex-Mex",
    "15 minutes",
    [
      "2 cups tortilla chips",
      "1/2 cup shredded cheese",
      "1/2 cup canned beans, drained",
      "Salsa"
    ],
    [
      "Ask an adult to preheat the oven to 375°F.",
      "Arrange tortilla chips on a baking tray.",
      "Add drained beans and shredded cheese.",
      "Ask an adult to bake until hot and the cheese is melted.",
      "Serve with salsa after cooling slightly."
    ]
  ),

  makeRecipe(
    "mini-burgers",
    "Mini Burgers",
    "🍔",
    "Dinner",
    "American",
    "25 minutes",
    [
      "4 mini burger buns",
      "4 small burger patties",
      "4 cheese slices",
      "Lettuce"
    ],
    [
      "Wash your hands and rinse the lettuce.",
      "Ask an adult to cook the burger patties thoroughly to a safe temperature.",
      "Place the cooked patties on the buns.",
      "Add cheese and lettuce.",
      "Close the buns and serve."
    ]
  ),

  makeRecipe(
    "baked-pasta",
    "Cheesy Baked Pasta",
    "🍝",
    "Dinner",
    "Italian",
    "30 minutes",
    [
      "2 cups cooked pasta",
      "1 cup tomato sauce",
      "1 cup mozzarella",
      "1/4 cup Parmesan"
    ],
    [
      "Ask an adult to preheat the oven to 375°F.",
      "Combine cooked pasta with tomato sauce.",
      "Transfer to an oven-safe baking dish.",
      "Sprinkle mozzarella and Parmesan on top.",
      "Ask an adult to bake until bubbling and heated through."
    ]
  ),

  makeRecipe(
    "chicken-fried-rice",
    "Chicken Fried Rice",
    "🍚",
    "Dinner",
    "Chinese",
    "20 minutes",
    [
      "2 cups freshly cooked rice",
      "1 cup fully cooked chicken",
      "1/2 cup peas and carrots",
      "1 egg",
      "1 tablespoon soy sauce"
    ],
    [
      "Wash your hands and gather the ingredients.",
      "Ask an adult to cook the egg in a pan until fully set.",
      "Add cooked chicken and vegetables and heat thoroughly.",
      "Stir in freshly cooked rice and soy sauce.",
      "Heat everything until steaming hot and serve."
    ]
  ),

  makeRecipe(
    "teriyaki-chicken-bowl",
    "Teriyaki Chicken Bowl",
    "🍚",
    "Dinner",
    "Japanese",
    "20 minutes",
    [
      "1 cup fully cooked chicken",
      "1 cup cooked rice",
      "1/2 cup broccoli",
      "2 tablespoons teriyaki sauce"
    ],
    [
      "Wash your hands.",
      "Ask an adult to heat the cooked chicken with teriyaki sauce until steaming hot.",
      "Prepare fresh rice and steam the broccoli.",
      "Place rice, chicken and broccoli in a bowl.",
      "Let cool slightly and enjoy."
    ]
  ),

  makeRecipe(
    "chickpea-curry",
    "Creamy Chickpea Curry",
    "🍛",
    "Dinner",
    "Indian",
    "25 minutes",
    [
      "1 can chickpeas, drained",
      "1 cup crushed tomatoes",
      "1/2 cup coconut milk",
      "1 teaspoon mild curry powder",
      "Cooked rice"
    ],
    [
      "Drain and rinse the chickpeas.",
      "Ask an adult to warm the curry powder in a saucepan with a little oil.",
      "Add chickpeas, tomatoes and coconut milk.",
      "Simmer for 15 minutes with adult help.",
      "Serve over cooked rice."
    ]
  ),

  makeRecipe(
    "chicken-noodle-soup",
    "Chicken Noodle Soup",
    "🍜",
    "Dinner",
    "American",
    "25 minutes",
    [
      "1 cup fully cooked shredded chicken",
      "2 cups low-sodium chicken broth",
      "1/2 cup egg noodles",
      "1/2 cup sliced carrots",
      "1/4 cup peas"
    ],
    [
      "Wash your hands and gather your ingredients.",
      "Ask an adult to bring the broth to a boil.",
      "Add carrots and noodles and cook according to the noodle package.",
      "Add cooked chicken and peas and heat until everything is steaming hot.",
      "Let the soup cool to a safe eating temperature."
    ]
  ),

  makeRecipe(
    "pesto-pasta",
    "Pesto Pasta",
    "🌿",
    "Dinner",
    "Italian",
    "20 minutes",
    [
      "2 cups dry pasta",
      "3 tablespoons prepared basil pesto",
      "1/2 cup cherry tomatoes",
      "2 tablespoons grated Parmesan"
    ],
    [
      "Wash your hands and rinse the tomatoes.",
      "Ask an adult to boil and cook the pasta according to the package.",
      "Ask an adult to drain the pasta safely.",
      "Stir in pesto while the pasta is warm.",
      "Add quartered tomatoes and Parmesan, then serve."
    ]
  ),

  // ============================================
  // 🍪 DESSERTS
  // ============================================

  makeRecipe(
    "cookies",
    "Chocolate Chip Cookies",
    "🍪",
    "Desserts",
    "American",
    "25 minutes",
    [
      "1 cup flour",
      "1/4 cup butter",
      "1/3 cup sugar",
      "1 egg",
      "1/2 cup chocolate chips"
    ],
    [
      "Ask an adult to preheat the oven to 350°F.",
      "Mix softened butter and sugar.",
      "Add the egg and flour and mix into a dough.",
      "Stir in the chocolate chips.",
      "Spoon onto a baking tray and bake with adult help until golden and cooked."
    ]
  ),

  makeRecipe(
    "banana-bread",
    "Banana Bread",
    "🍌",
    "Desserts",
    "American",
    "60 minutes",
    [
      "2 ripe bananas",
      "1 cup flour",
      "1/3 cup sugar",
      "1 egg",
      "1/4 cup oil",
      "1 teaspoon baking powder"
    ],
    [
      "Ask an adult to preheat the oven to 350°F.",
      "Mash the bananas.",
      "Mix in egg, oil and sugar.",
      "Stir in flour and baking powder.",
      "Pour into a greased loaf pan and bake with adult help until a toothpick comes out clean."
    ]
  ),

  makeRecipe(
    "chocolate-strawberries",
    "Chocolate Strawberries",
    "🍓",
    "Desserts",
    "American",
    "15 minutes + chilling",
    [
      "10 strawberries",
      "1/2 cup chocolate chips"
    ],
    [
      "Wash and completely dry the strawberries.",
      "Ask an adult to melt chocolate gently.",
      "Dip each strawberry into the chocolate.",
      "Place on a lined tray.",
      "Refrigerate until the chocolate sets."
    ]
  ),

  makeRecipe(
    "cinnamon-donuts",
    "Cinnamon Donuts",
    "🍩",
    "Desserts",
    "American",
    "25 minutes",
    [
      "1 cup flour",
      "1/3 cup sugar",
      "1 teaspoon baking powder",
      "1 egg",
      "1/2 cup milk",
      "1 teaspoon cinnamon"
    ],
    [
      "Ask an adult to preheat the oven to 350°F.",
      "Mix flour, sugar, baking powder and cinnamon.",
      "Add egg and milk and stir.",
      "Spoon batter into a greased donut pan.",
      "Bake with adult help until cooked through."
    ]
  ),

  makeRecipe(
    "brownies",
    "Chocolate Brownies",
    "🍫",
    "Desserts",
    "American",
    "35 minutes",
    [
      "1/2 cup melted butter",
      "1 cup sugar",
      "2 eggs",
      "1/3 cup cocoa powder",
      "1/2 cup flour"
    ],
    [
      "Ask an adult to preheat the oven to 350°F.",
      "Mix cooled melted butter and sugar.",
      "Stir in eggs, cocoa powder and flour.",
      "Pour into a lined baking pan.",
      "Bake with adult help until set and cooked through."
    ]
  ),

  makeRecipe(
    "yogurt-pops",
    "Frozen Yogurt Pops",
    "🍦",
    "Desserts",
    "American",
    "10 minutes + freezing",
    [
      "1 cup yogurt",
      "1/2 cup mashed berries",
      "1 teaspoon honey, optional"
    ],
    [
      "Wash and mash the berries.",
      "Mix berries with yogurt.",
      "Add a little honey if desired.",
      "Spoon into ice-pop molds.",
      "Freeze until completely solid."
    ]
  ),

  makeRecipe(
    "cereal-treats",
    "Crispy Cereal Treats",
    "🍬",
    "Desserts",
    "American",
    "15 minutes + cooling",
    [
      "3 cups crispy rice cereal",
      "2 cups marshmallows",
      "2 tablespoons butter"
    ],
    [
      "Ask an adult to melt butter and marshmallows in a saucepan.",
      "Remove from heat.",
      "Stir in crispy rice cereal.",
      "Press into a lined pan using a spatula.",
      "Let cool and ask an adult to cut into squares."
    ]
  ),

  makeRecipe(
    "mug-cake",
    "Chocolate Mug Cake",
    "🍫",
    "Desserts",
    "American",
    "5 minutes",
    [
      "4 tablespoons flour",
      "2 tablespoons sugar",
      "1 tablespoon cocoa",
      "3 tablespoons milk",
      "1 tablespoon oil",
      "1/4 teaspoon baking powder"
    ],
    [
      "Choose a microwave-safe mug.",
      "Mix all dry ingredients in the mug.",
      "Add milk and oil and stir until smooth.",
      "Ask an adult to microwave in short intervals until the cake is fully cooked.",
      "Let cool before eating."
    ]
  ),

  makeRecipe(
    "banana-split",
    "Banana Split",
    "🍌",
    "Desserts",
    "American",
    "5 minutes",
    [
      "1 banana",
      "2 scoops ice cream",
      "Strawberries",
      "Chocolate sauce"
    ],
    [
      "Wash the strawberries.",
      "Ask an adult to cut the banana lengthwise.",
      "Place banana halves in a bowl.",
      "Add ice cream and strawberries.",
      "Drizzle with chocolate sauce."
    ]
  ),

  makeRecipe(
    "strawberry-shortcake",
    "Strawberry Shortcake",
    "🍰",
    "Desserts",
    "American",
    "10 minutes",
    [
      "2 ready-made shortcakes",
      "1 cup strawberries",
      "1/2 cup whipped cream"
    ],
    [
      "Wash the strawberries.",
      "Ask an adult to slice them.",
      "Place shortcakes on plates.",
      "Add strawberries and whipped cream.",
      "Serve immediately."
    ]
  ),

  makeRecipe(
    "apple-crumble",
    "Apple Crumble",
    "🍎",
    "Desserts",
    "British",
    "40 minutes",
    [
      "2 apples",
      "1/2 cup rolled oats",
      "1/4 cup flour",
      "2 tablespoons brown sugar",
      "2 tablespoons butter",
      "1/2 teaspoon cinnamon"
    ],
    [
      "Ask an adult to preheat the oven to 375°F.",
      "Wash the apples and ask an adult to peel, core and dice them.",
      "Place the apples in a baking dish and sprinkle with cinnamon.",
      "Mix oats, flour, sugar and butter into a crumbly topping.",
      "Spread over the apples and ask an adult to bake for 25–30 minutes until the apples are tender."
    ]
  ),

  // ============================================
  // 🥕 SNACKS
  // ============================================

  makeRecipe(
    "fruit-salad",
    "Colorful Fruit Salad",
    "🍎",
    "Snacks",
    "International",
    "10 minutes",
    [
      "1 apple",
      "1 banana",
      "1 orange",
      "1/2 cup grapes"
    ],
    [
      "Wash all the fruit.",
      "Ask an adult to cut fruit into bite-sized pieces and quarter grapes lengthwise.",
      "Place everything in a bowl.",
      "Gently toss the fruit together.",
      "Serve fresh."
    ]
  ),

  makeRecipe(
    "apple-dippers",
    "Apple Dippers",
    "🍎",
    "Snacks",
    "American",
    "5 minutes",
    [
      "1 apple",
      "2 tablespoons sunflower seed butter",
      "1 tablespoon yogurt"
    ],
    [
      "Wash the apple.",
      "Ask an adult to cut it into thin slices and remove the core.",
      "Mix sunflower seed butter and yogurt for dipping.",
      "Arrange apple slices on a plate.",
      "Dip and enjoy."
    ]
  ),

  makeRecipe(
    "veggie-dippers",
    "Veggie Dippers",
    "🥕",
    "Snacks",
    "International",
    "10 minutes",
    [
      "1 carrot",
      "1/2 cucumber",
      "1/2 cup hummus"
    ],
    [
      "Wash the vegetables.",
      "Ask an adult to cut them into age-appropriate sticks.",
      "Spoon hummus into a small bowl.",
      "Arrange vegetables around the dip.",
      "Enjoy your crunchy snack."
    ]
  ),

  makeRecipe(
    "garlic-bread",
    "Garlic Bread",
    "🥖",
    "Snacks",
    "Italian",
    "15 minutes",
    [
      "1 small baguette",
      "2 tablespoons softened butter",
      "1/2 teaspoon garlic powder",
      "Parsley"
    ],
    [
      "Ask an adult to preheat the oven to 375°F.",
      "Mix butter, garlic powder and parsley.",
      "Ask an adult to slice the baguette.",
      "Spread garlic butter on the slices.",
      "Bake with adult help until golden and hot."
    ]
  ),

  makeRecipe(
    "hummus-pita",
    "Hummus and Pita",
    "🥙",
    "Snacks",
    "Middle Eastern",
    "5 minutes",
    [
      "1 pita bread",
      "1/2 cup hummus",
      "Cucumber slices"
    ],
    [
      "Wash your hands and the cucumber.",
      "Ask an adult to slice the cucumber.",
      "Cut the pita into small triangles.",
      "Spoon hummus into a bowl.",
      "Serve the pita and cucumber with hummus."
    ]
  ),

  makeRecipe(
    "potato-wedges",
    "Crispy Potato Wedges",
    "🥔",
    "Snacks",
    "American",
    "35 minutes",
    [
      "2 potatoes",
      "1 tablespoon olive oil",
      "1/2 teaspoon paprika",
      "1/4 teaspoon garlic powder"
    ],
    [
      "Ask an adult to preheat the oven to 425°F.",
      "Wash and scrub the potatoes.",
      "Ask an adult to cut them into wedges.",
      "Toss with oil and seasonings.",
      "Bake with adult help for 25–30 minutes until tender and golden."
    ]
  ),

  makeRecipe(
    "chocolate-energy-bites",
    "Chocolate Energy Bites",
    "🍫",
    "Snacks",
    "American",
    "15 minutes + chilling",
    [
      "1 cup rolled oats",
      "1/2 cup sunflower seed butter",
      "2 tablespoons honey",
      "2 tablespoons mini chocolate chips",
      "1 tablespoon cocoa powder"
    ],
    [
      "Wash your hands and gather the ingredients.",
      "Mix oats, sunflower seed butter, honey and cocoa powder.",
      "Stir in the mini chocolate chips.",
      "Roll into small balls using clean hands.",
      "Refrigerate until firm and store chilled."
    ]
  ),

  makeRecipe(
    "cucumber-sandwiches",
    "Cucumber Sandwiches",
    "🥒",
    "Snacks",
    "British",
    "10 minutes",
    [
      "4 slices soft bread",
      "1/2 cucumber",
      "3 tablespoons cream cheese",
      "A pinch of dried dill"
    ],
    [
      "Wash your hands and rinse the cucumber.",
      "Ask an adult to slice the cucumber thinly.",
      "Mix cream cheese with dill.",
      "Spread the mixture on bread and add cucumber.",
      "Close the sandwiches and ask an adult to cut them into small triangles."
    ]
  ),

  // ============================================
  // 🥤 DRINKS
  // ============================================

  makeRecipe(
    "smoothie",
    "Fruit Smoothie",
    "🥤",
    "Drinks",
    "American",
    "5 minutes",
    [
      "1 banana",
      "1/2 cup berries",
      "1 cup milk",
      "1/2 cup yogurt"
    ],
    [
      "Wash your hands and rinse the berries.",
      "Peel the banana.",
      "Place all ingredients in a blender.",
      "Ask an adult to blend until smooth.",
      "Pour into glasses and enjoy."
    ]
  ),

  makeRecipe(
    "strawberry-milkshake",
    "Strawberry Milkshake",
    "🍓",
    "Drinks",
    "American",
    "5 minutes",
    [
      "1 cup strawberries",
      "1 cup milk",
      "1 scoop vanilla ice cream"
    ],
    [
      "Wash the strawberries and remove their tops with adult help.",
      "Add strawberries, milk and ice cream to a blender.",
      "Ask an adult to blend until smooth.",
      "Pour into a glass and enjoy."
    ]
  ),

  makeRecipe(
    "chocolate-milkshake",
    "Chocolate Milkshake",
    "🍫",
    "Drinks",
    "American",
    "5 minutes",
    [
      "1 cup milk",
      "1 scoop vanilla ice cream",
      "2 tablespoons chocolate syrup"
    ],
    [
      "Pour milk into the blender.",
      "Add ice cream and chocolate syrup.",
      "Ask an adult to blend until smooth.",
      "Pour into a glass and enjoy."
    ]
  ),

  makeRecipe(
    "vanilla-milkshake",
    "Vanilla Milkshake",
    "🥛",
    "Drinks",
    "American",
    "5 minutes",
    [
      "1 cup milk",
      "2 scoops vanilla ice cream",
      "1/4 teaspoon vanilla extract"
    ],
    [
      "Add milk to a blender.",
      "Add vanilla ice cream and vanilla extract.",
      "Ask an adult to blend until creamy.",
      "Pour into a glass and enjoy."
    ]
  ),

  makeRecipe(
    "cookies-cream-milkshake",
    "Cookies and Cream Milkshake",
    "🍪",
    "Drinks",
    "American",
    "5 minutes",
    [
      "1 cup milk",
      "2 scoops vanilla ice cream",
      "2 chocolate sandwich cookies"
    ],
    [
      "Place milk and ice cream in a blender.",
      "Break the cookies into pieces.",
      "Add cookies to the blender.",
      "Ask an adult to blend until smooth.",
      "Serve chilled."
    ]
  ),

  makeRecipe(
    "banana-milkshake",
    "Banana Milkshake",
    "🍌",
    "Drinks",
    "American",
    "5 minutes",
    [
      "1 banana",
      "1 cup milk",
      "1 scoop vanilla ice cream"
    ],
    [
      "Peel the banana.",
      "Add banana, milk and ice cream to the blender.",
      "Ask an adult to blend until smooth.",
      "Pour into a glass and enjoy."
    ]
  ),

  makeRecipe(
    "blueberry-milkshake",
    "Blueberry Milkshake",
    "🫐",
    "Drinks",
    "American",
    "5 minutes",
    [
      "1/2 cup blueberries",
      "1 cup milk",
      "1 scoop vanilla ice cream"
    ],
    [
      "Wash the blueberries.",
      "Add blueberries, milk and ice cream to a blender.",
      "Ask an adult to blend until smooth.",
      "Pour into a glass and enjoy."
    ]
  ),

  makeRecipe(
    "mango-milkshake",
    "Mango Milkshake",
    "🥭",
    "Drinks",
    "American",
    "5 minutes",
    [
      "1 cup ripe mango pieces",
      "1 cup milk",
      "1 scoop vanilla ice cream"
    ],
    [
      "Ask an adult to peel and cut the mango.",
      "Add mango, milk and ice cream to a blender.",
      "Ask an adult to blend until smooth.",
      "Pour into a glass and enjoy."
    ]
  ),

  makeRecipe(
    "raspberry-milkshake",
    "Raspberry Milkshake",
    "🍇",
    "Drinks",
    "American",
    "5 minutes",
    [
      "1/2 cup raspberries",
      "1 cup milk",
      "1 scoop vanilla ice cream"
    ],
    [
      "Wash the raspberries.",
      "Add raspberries, milk and ice cream to a blender.",
      "Ask an adult to blend until smooth.",
      "Pour into a glass and enjoy."
    ]
  ),

  makeRecipe(
    "peach-smoothie",
    "Peach Smoothie",
    "🍑",
    "Drinks",
    "American",
    "5 minutes",
    [
      "1 cup sliced peaches",
      "1/2 cup yogurt",
      "1/2 cup milk"
    ],
    [
      "Wash the peaches and ask an adult to remove the pits and slice them.",
      "Add peaches, yogurt and milk to a blender.",
      "Ask an adult to blend until smooth.",
      "Pour into a glass and enjoy."
    ]
  ),

  makeRecipe(
    "mango-lassi",
    "Mango Lassi",
    "🥭",
    "Drinks",
    "Indian",
    "5 minutes",
    [
      "1 cup ripe mango",
      "1/2 cup plain yogurt",
      "1/2 cup milk",
      "1 teaspoon honey, optional"
    ],
    [
      "Ask an adult to peel and cut the mango.",
      "Add mango, yogurt and milk to a blender.",
      "Ask an adult to blend until smooth.",
      "Add a little honey if desired.",
      "Serve chilled."
    ]
  ),

  makeRecipe(
    "watermelon-lemonade",
    "Watermelon Lemonade",
    "🍉",
    "Drinks",
    "American",
    "10 minutes",
    [
      "2 cups seedless watermelon cubes",
      "1/4 cup lemon juice",
      "1 cup cold water",
      "1 teaspoon sugar, optional",
      "Ice cubes"
    ],
    [
      "Wash your hands and ask an adult to cut the watermelon.",
      "Remove any visible seeds.",
      "Place watermelon, lemon juice and water in a blender.",
      "Ask an adult to blend until smooth.",
      "Taste, sweeten if desired and serve over ice."
    ]
  )

];
