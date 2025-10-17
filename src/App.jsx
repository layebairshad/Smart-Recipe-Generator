import React, { useState, useMemo } from "react";

const RecipeGenerator = () => {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [dietaryPrefs, setDietaryPrefs] = useState([]);
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [maxTime, setMaxTime] = useState(120);
  const [servings, setServings] = useState(4);
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [ratings, setRatings] = useState({});
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const availableIngredients = [
    "Chicken",
    "Beef",
    "Salmon",
    "Shrimp",
    "Tofu",
    "Eggs",
    "Rice",
    "Pasta",
    "Quinoa",
    "Bread",
    "Potatoes",
    "Tomatoes",
    "Onions",
    "Garlic",
    "Broccoli",
    "Spinach",
    "Carrots",
    "Bell Peppers",
    "Cheese",
    "Milk",
    "Butter",
    "Cream",
    "Olive Oil",
    "Soy Sauce",
    "Honey",
    "Lemon",
    "Ginger",
  ];

  const recipes = [
    {
      id: 1,
      name: "Classic Chicken Stir-Fry",
      cuisine: "Asian",
      ingredients: [
        "Chicken",
        "Broccoli",
        "Carrots",
        "Soy Sauce",
        "Garlic",
        "Ginger",
        "Rice",
      ],
      time: 25,
      difficulty: "easy",
      servings: 4,
      dietary: ["gluten-free"],
      calories: 420,
      protein: 35,
      steps: [
        "Cut chicken into bite-sized pieces and marinate with soy sauce",
        "Heat oil in a wok over high heat",
        "Stir-fry chicken until golden, about 5 minutes",
        "Add vegetables and cook for 3-4 minutes",
        "Add garlic, ginger, and remaining sauce",
        "Serve over steamed rice",
      ],
      image: "🍜",
    },
    {
      id: 2,
      name: "Mediterranean Salmon",
      cuisine: "Mediterranean",
      ingredients: [
        "Salmon",
        "Lemon",
        "Olive Oil",
        "Garlic",
        "Tomatoes",
        "Spinach",
      ],
      time: 30,
      difficulty: "medium",
      servings: 4,
      dietary: ["gluten-free", "pescatarian"],
      calories: 380,
      protein: 42,
      steps: [
        "Preheat oven to 400°F (200°C)",
        "Season salmon with salt, pepper, and lemon juice",
        "Sauté garlic in olive oil",
        "Add tomatoes and spinach, cook until wilted",
        "Place salmon on vegetable bed",
        "Bake for 15-18 minutes until salmon flakes easily",
      ],
      image: "🐟",
    },
    {
      id: 3,
      name: "Creamy Mushroom Pasta",
      cuisine: "Italian",
      ingredients: ["Pasta", "Butter", "Cream", "Garlic", "Cheese", "Spinach"],
      time: 20,
      difficulty: "easy",
      servings: 4,
      dietary: ["vegetarian"],
      calories: 520,
      protein: 18,
      steps: [
        "Cook pasta according to package directions",
        "Sauté garlic in butter",
        "Add cream and simmer for 3 minutes",
        "Stir in cheese until melted",
        "Add spinach and cooked pasta",
        "Toss until well combined and serve",
      ],
      image: "🍝",
    },
    {
      id: 4,
      name: "Teriyaki Tofu Bowl",
      cuisine: "Asian",
      ingredients: [
        "Tofu",
        "Soy Sauce",
        "Honey",
        "Ginger",
        "Garlic",
        "Broccoli",
        "Rice",
      ],
      time: 35,
      difficulty: "medium",
      servings: 4,
      dietary: ["vegan", "vegetarian"],
      calories: 340,
      protein: 22,
      steps: [
        "Press tofu to remove excess water, cut into cubes",
        "Mix soy sauce, honey, ginger, and garlic for sauce",
        "Pan-fry tofu until crispy on all sides",
        "Steam broccoli until tender-crisp",
        "Pour sauce over tofu and cook for 2 minutes",
        "Serve over rice with broccoli",
      ],
      image: "🥢",
    },
    {
      id: 5,
      name: "Beef Tacos",
      cuisine: "Mexican",
      ingredients: ["Beef", "Onions", "Tomatoes", "Cheese", "Garlic"],
      time: 25,
      difficulty: "easy",
      servings: 4,
      dietary: ["gluten-free"],
      calories: 450,
      protein: 32,
      steps: [
        "Brown ground beef with onions and garlic",
        "Add spices (cumin, chili powder, paprika)",
        "Dice tomatoes and prepare toppings",
        "Warm tortillas in a dry pan",
        "Assemble tacos with beef, tomatoes, and cheese",
        "Serve with your favorite toppings",
      ],
      image: "🌮",
    },
    {
      id: 6,
      name: "Shrimp Scampi",
      cuisine: "Italian",
      ingredients: [
        "Shrimp",
        "Garlic",
        "Butter",
        "Lemon",
        "Pasta",
        "Olive Oil",
      ],
      time: 20,
      difficulty: "easy",
      servings: 4,
      dietary: ["pescatarian"],
      calories: 420,
      protein: 28,
      steps: [
        "Cook pasta until al dente",
        "Sauté garlic in butter and olive oil",
        "Add shrimp and cook until pink, about 3 minutes",
        "Add lemon juice and pasta water",
        "Toss with cooked pasta",
        "Garnish with fresh parsley and serve",
      ],
      image: "🍤",
    },
    {
      id: 7,
      name: "Vegetable Quinoa Bowl",
      cuisine: "Healthy",
      ingredients: [
        "Quinoa",
        "Broccoli",
        "Carrots",
        "Spinach",
        "Olive Oil",
        "Lemon",
      ],
      time: 30,
      difficulty: "easy",
      servings: 4,
      dietary: ["vegan", "vegetarian", "gluten-free"],
      calories: 280,
      protein: 12,
      steps: [
        "Cook quinoa according to package instructions",
        "Roast vegetables with olive oil at 425°F for 20 minutes",
        "Massage spinach with lemon juice",
        "Combine quinoa with roasted vegetables",
        "Add fresh spinach and toss",
        "Drizzle with olive oil and lemon juice",
      ],
      image: "🥗",
    },
    {
      id: 8,
      name: "Classic Omelette",
      cuisine: "French",
      ingredients: ["Eggs", "Cheese", "Butter", "Spinach", "Tomatoes"],
      time: 15,
      difficulty: "easy",
      servings: 2,
      dietary: ["vegetarian", "gluten-free"],
      calories: 320,
      protein: 24,
      steps: [
        "Beat eggs with salt and pepper",
        "Heat butter in a non-stick pan",
        "Pour eggs and cook until edges set",
        "Add cheese, spinach, and tomatoes to one half",
        "Fold omelette in half",
        "Cook for 1 more minute and serve",
      ],
      image: "🍳",
    },
    {
      id: 9,
      name: "Honey Garlic Chicken",
      cuisine: "Asian",
      ingredients: [
        "Chicken",
        "Honey",
        "Soy Sauce",
        "Garlic",
        "Ginger",
        "Rice",
      ],
      time: 35,
      difficulty: "medium",
      servings: 4,
      dietary: ["gluten-free"],
      calories: 460,
      protein: 38,
      steps: [
        "Cut chicken into strips",
        "Mix honey, soy sauce, garlic, and ginger",
        "Marinate chicken for 15 minutes",
        "Pan-fry chicken until cooked through",
        "Reduce marinade to thick sauce",
        "Coat chicken with sauce and serve over rice",
      ],
      image: "🍯",
    },
    {
      id: 10,
      name: "Caprese Salad",
      cuisine: "Italian",
      ingredients: ["Tomatoes", "Cheese", "Olive Oil"],
      time: 10,
      difficulty: "easy",
      servings: 4,
      dietary: ["vegetarian", "gluten-free"],
      calories: 220,
      protein: 12,
      steps: [
        "Slice tomatoes and mozzarella",
        "Arrange alternating slices on a platter",
        "Add fresh basil leaves",
        "Drizzle with olive oil",
        "Season with salt and pepper",
        "Serve immediately",
      ],
      image: "🍅",
    },
    {
      id: 11,
      name: "Beef Stir-Fry",
      cuisine: "Asian",
      ingredients: [
        "Beef",
        "Bell Peppers",
        "Onions",
        "Soy Sauce",
        "Garlic",
        "Rice",
      ],
      time: 25,
      difficulty: "medium",
      servings: 4,
      dietary: ["gluten-free"],
      calories: 480,
      protein: 36,
      steps: [
        "Slice beef thinly against the grain",
        "Heat wok over high heat with oil",
        "Stir-fry beef until browned, remove",
        "Cook vegetables until tender-crisp",
        "Return beef, add sauce",
        "Serve over steamed rice",
      ],
      image: "🥩",
    },
    {
      id: 12,
      name: "Creamy Tomato Soup",
      cuisine: "Comfort",
      ingredients: ["Tomatoes", "Cream", "Onions", "Garlic", "Butter", "Bread"],
      time: 40,
      difficulty: "easy",
      servings: 6,
      dietary: ["vegetarian"],
      calories: 280,
      protein: 8,
      steps: [
        "Sauté onions and garlic in butter",
        "Add tomatoes and simmer for 20 minutes",
        "Blend until smooth",
        "Stir in cream and heat through",
        "Season with salt, pepper, and basil",
        "Serve with crusty bread",
      ],
      image: "🍲",
    },
    {
      id: 13,
      name: "Garlic Butter Shrimp",
      cuisine: "Seafood",
      ingredients: ["Shrimp", "Butter", "Garlic", "Lemon", "Olive Oil"],
      time: 15,
      difficulty: "easy",
      servings: 4,
      dietary: ["gluten-free", "pescatarian"],
      calories: 240,
      protein: 26,
      steps: [
        "Heat butter and olive oil in a pan",
        "Add minced garlic and cook until fragrant",
        "Add shrimp and cook 2-3 minutes per side",
        "Squeeze fresh lemon juice over shrimp",
        "Season with salt and pepper",
        "Garnish with parsley and serve",
      ],
      image: "🦐",
    },
    {
      id: 14,
      name: "Chicken Caesar Wrap",
      cuisine: "American",
      ingredients: ["Chicken", "Cheese", "Garlic", "Bread"],
      time: 20,
      difficulty: "easy",
      servings: 4,
      dietary: [],
      calories: 420,
      protein: 32,
      steps: [
        "Grill or pan-fry chicken until cooked",
        "Slice chicken into strips",
        "Mix dressing with garlic",
        "Warm tortillas briefly",
        "Layer chicken, romaine, cheese, and dressing",
        "Wrap tightly and cut in half",
      ],
      image: "🌯",
    },
    {
      id: 15,
      name: "Veggie Pasta Primavera",
      cuisine: "Italian",
      ingredients: [
        "Pasta",
        "Broccoli",
        "Carrots",
        "Bell Peppers",
        "Garlic",
        "Olive Oil",
        "Cheese",
      ],
      time: 25,
      difficulty: "easy",
      servings: 4,
      dietary: ["vegetarian"],
      calories: 380,
      protein: 14,
      steps: [
        "Cook pasta according to package directions",
        "Blanch vegetables until tender-crisp",
        "Sauté garlic in olive oil",
        "Add vegetables and toss",
        "Mix in cooked pasta",
        "Top with grated cheese and serve",
      ],
      image: "🥦",
    },
    {
      id: 16,
      name: "Baked Lemon Herb Salmon",
      cuisine: "Healthy",
      ingredients: ["Salmon", "Lemon", "Olive Oil", "Garlic"],
      time: 25,
      difficulty: "easy",
      servings: 4,
      dietary: ["gluten-free", "pescatarian"],
      calories: 340,
      protein: 38,
      steps: [
        "Preheat oven to 375°F (190°C)",
        "Place salmon on foil-lined baking sheet",
        "Mix olive oil, lemon juice, and garlic",
        "Brush mixture over salmon",
        "Bake for 15-18 minutes",
        "Serve with lemon wedges",
      ],
      image: "🍋",
    },
    {
      id: 17,
      name: "Spicy Tofu Scramble",
      cuisine: "Healthy",
      ingredients: [
        "Tofu",
        "Onions",
        "Tomatoes",
        "Spinach",
        "Garlic",
        "Olive Oil",
      ],
      time: 20,
      difficulty: "easy",
      servings: 4,
      dietary: ["vegan", "vegetarian", "gluten-free"],
      calories: 220,
      protein: 18,
      steps: [
        "Crumble tofu into bite-sized pieces",
        "Sauté onions and garlic in olive oil",
        "Add tofu and cook until golden",
        "Add tomatoes and spinach",
        "Season with turmeric, cumin, and chili",
        "Cook until vegetables are tender",
      ],
      image: "🌶️",
    },
    {
      id: 18,
      name: "Cheesy Potato Bake",
      cuisine: "Comfort",
      ingredients: [
        "Potatoes",
        "Cheese",
        "Cream",
        "Butter",
        "Garlic",
        "Onions",
      ],
      time: 60,
      difficulty: "medium",
      servings: 6,
      dietary: ["vegetarian", "gluten-free"],
      calories: 420,
      protein: 14,
      steps: [
        "Preheat oven to 350°F (175°C)",
        "Slice potatoes thinly",
        "Layer potatoes with cheese and onions",
        "Mix cream, butter, and garlic",
        "Pour mixture over potatoes",
        "Bake covered for 45 minutes, uncovered for 15",
      ],
      image: "🥔",
    },
    {
      id: 19,
      name: "Honey Ginger Chicken Rice Bowl",
      cuisine: "Asian",
      ingredients: [
        "Chicken",
        "Rice",
        "Honey",
        "Ginger",
        "Soy Sauce",
        "Carrots",
        "Broccoli",
      ],
      time: 35,
      difficulty: "medium",
      servings: 4,
      dietary: ["gluten-free"],
      calories: 460,
      protein: 34,
      steps: [
        "Cook rice according to package",
        "Marinate chicken in honey, ginger, and soy sauce",
        "Pan-fry chicken until cooked through",
        "Steam carrots and broccoli",
        "Slice chicken and arrange over rice",
        "Top with vegetables and drizzle with extra sauce",
      ],
      image: "🍚",
    },
    {
      id: 20,
      name: "Greek-Style Shrimp",
      cuisine: "Mediterranean",
      ingredients: [
        "Shrimp",
        "Tomatoes",
        "Garlic",
        "Olive Oil",
        "Lemon",
        "Cheese",
      ],
      time: 30,
      difficulty: "medium",
      servings: 4,
      dietary: ["gluten-free", "pescatarian"],
      calories: 320,
      protein: 30,
      steps: [
        "Sauté garlic in olive oil",
        "Add tomatoes and simmer for 10 minutes",
        "Add shrimp and cook until pink",
        "Add lemon juice and oregano",
        "Top with crumbled feta cheese",
        "Serve with crusty bread or over rice",
      ],
      image: "🇬🇷",
    },
  ];

  const toggleIngredient = (ingredient) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((i) => i !== ingredient)
        : [...prev, ingredient]
    );
  };

  const toggleDietary = (pref) => {
    setDietaryPrefs((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const toggleSaved = (recipeId) => {
    setSavedRecipes((prev) =>
      prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const setRating = (recipeId, rating) => {
    setRatings((prev) => ({ ...prev, [recipeId]: rating }));
  };

  const matchScore = (recipe) => {
    let score = 0;
    let matchedIngredients = 0;

    recipe.ingredients.forEach((ing) => {
      if (selectedIngredients.includes(ing)) {
        matchedIngredients++;
        score += 10;
      }
    });

    if (selectedIngredients.length > 0) {
      const matchPercentage = matchedIngredients / recipe.ingredients.length;
      score += matchPercentage * 50;
    }

    if (ratings[recipe.id]) {
      score += ratings[recipe.id] * 5;
    }

    if (savedRecipes.includes(recipe.id)) {
      score += 15;
    }

    return score;
  };

  const filteredRecipes = useMemo(() => {
    return recipes
      .filter((recipe) => {
        if (selectedIngredients.length === 0) return true;
        return recipe.ingredients.some((ing) =>
          selectedIngredients.includes(ing)
        );
      })
      .filter((recipe) => {
        if (dietaryPrefs.length === 0) return true;
        return dietaryPrefs.every((pref) => recipe.dietary.includes(pref));
      })
      .filter((recipe) => {
        if (difficultyFilter === "all") return true;
        return recipe.difficulty === difficultyFilter;
      })
      .filter((recipe) => recipe.time <= maxTime)
      .map((recipe) => ({ ...recipe, score: matchScore(recipe) }))
      .sort((a, b) => b.score - a.score);
  }, [
    selectedIngredients,
    dietaryPrefs,
    difficultyFilter,
    maxTime,
    ratings,
    savedRecipes,
  ]);

  const getSubstitutions = (ingredient) => {
    const subs = {
      Chicken: ["Turkey", "Tofu", "Tempeh"],
      Beef: ["Pork", "Lamb", "Plant-based meat"],
      Milk: ["Almond milk", "Oat milk", "Soy milk"],
      Butter: ["Olive oil", "Coconut oil", "Margarine"],
      Eggs: ["Flax eggs", "Chia eggs", "Applesauce"],
      Pasta: ["Zucchini noodles", "Rice noodles", "Quinoa pasta"],
    };
    return subs[ingredient] || [];
  };

  const adjustServings = (recipe, newServings) => {
    const ratio = newServings / recipe.servings;
    return {
      ...recipe,
      servings: newServings,
      calories: Math.round(recipe.calories * ratio),
      protein: Math.round(recipe.protein * ratio),
    };
  };

  const RecipeCard = ({ recipe }) => {
    const adjustedRecipe = adjustServings(recipe, servings);
    const missingIngredients = recipe.ingredients.filter(
      (ing) => !selectedIngredients.includes(ing)
    );

    return (
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="bg-gradient-to-r from-orange-400 to-pink-500 p-6 text-white relative">
          <div className="text-6xl mb-3">{recipe.image}</div>
          <h3 className="text-2xl font-bold mb-2">{recipe.name}</h3>
          <p className="text-orange-100 text-sm">{recipe.cuisine} Cuisine</p>
          <button
            onClick={() => toggleSaved(recipe.id)}
            className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
          >
            <span className="text-2xl">
              {savedRecipes.includes(recipe.id) ? "❤️" : "🤍"}
            </span>
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 flex-wrap">
            <div className="flex items-center gap-1">
              <span>⏱️</span>
              <span>{recipe.time} min</span>
            </div>
            <div className="flex items-center gap-1">
              <span>🏆</span>
              <span className="capitalize">{recipe.difficulty}</span>
            </div>
            <div className="flex items-center gap-1">
              <span>👥</span>
              <span>{adjustedRecipe.servings} servings</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-4">
            <div className="flex justify-around text-center">
              <div>
                <div className="text-2xl mb-1">🔥</div>
                <div className="text-2xl font-bold text-gray-800">
                  {adjustedRecipe.calories}
                </div>
                <div className="text-xs text-gray-600">calories</div>
              </div>
              <div>
                <div className="text-2xl mb-1">💪</div>
                <div className="text-2xl font-bold text-gray-800">
                  {adjustedRecipe.protein}g
                </div>
                <div className="text-xs text-gray-600">protein</div>
              </div>
            </div>
          </div>

          {selectedIngredients.length > 0 && (
            <div className="mb-4">
              <div className="text-sm font-semibold text-gray-700 mb-2">
                Ingredient Match
              </div>
              <div className="flex flex-wrap gap-1">
                {recipe.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className={`text-xs px-2 py-1 rounded-full ${
                      selectedIngredients.includes(ing)
                        ? "bg-green-100 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {ing}
                  </span>
                ))}
              </div>

              {missingIngredients.length > 0 && (
                <div className="mt-3 p-3 bg-yellow-50 rounded-lg">
                  <div className="text-xs font-semibold text-yellow-800 mb-2">
                    💡 Substitutions Available:
                  </div>
                  {missingIngredients.slice(0, 2).map((ing) => {
                    const subs = getSubstitutions(ing);
                    if (subs.length === 0) return null;
                    return (
                      <div key={ing} className="text-xs text-yellow-700 mb-1">
                        <span className="font-medium">{ing}:</span>{" "}
                        {subs.join(", ")}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div className="mb-4">
            <div className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
              <span>📖</span> Instructions
            </div>
            <ol className="text-sm text-gray-600 space-y-2">
              {recipe.steps.map((step, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-semibold text-orange-500 min-w-[20px]">
                    {idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="text-sm text-gray-600">Rate this recipe:</div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(recipe.id, star)}
                  className="transition-transform hover:scale-110 text-xl"
                >
                  {(ratings[recipe.id] || 0) >= star ? "⭐" : "☆"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-6xl">👨‍🍳</span>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Smart Recipe Generator
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Select ingredients and discover delicious recipes tailored to your
            taste
          </p>
        </div>

        {/* Ingredient Selection */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🔍</span>
            <h2 className="text-xl font-bold text-gray-800">
              Select Your Ingredients
            </h2>
          </div>

          <input
            type="text"
            placeholder="Search ingredients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg mb-4 focus:border-orange-400 focus:outline-none"
          />

          <div className="flex flex-wrap gap-2 mb-4">
            {availableIngredients
              .filter((ing) =>
                ing.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((ingredient) => (
                <button
                  key={ingredient}
                  onClick={() => toggleIngredient(ingredient)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                    selectedIngredients.includes(ingredient)
                      ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg transform scale-105"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {ingredient}
                </button>
              ))}
          </div>

          {selectedIngredients.length > 0 && (
            <div className="mt-4 p-4 bg-gradient-to-r from-orange-100 to-pink-100 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-700">
                  Selected: {selectedIngredients.length} ingredients
                </span>
                <button
                  onClick={() => setSelectedIngredients([])}
                  className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                >
                  Clear all
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚙️</span>
              <h2 className="text-xl font-bold text-gray-800">
                Filters & Preferences
              </h2>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              {showFilters ? "Hide" : "Show"} Filters
            </button>
          </div>

          <div
            className={`space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}
          >
            {/* Dietary Preferences */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Dietary Preferences
              </label>
              <div className="flex flex-wrap gap-2">
                {["vegetarian", "vegan", "gluten-free", "pescatarian"].map(
                  (pref) => (
                    <button
                      key={pref}
                      onClick={() => toggleDietary(pref)}
                      className={`px-4 py-2 rounded-full capitalize font-medium transition-all ${
                        dietaryPrefs.includes(pref)
                          ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {pref}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Difficulty Level
              </label>
              <div className="flex gap-2 flex-wrap">
                {["all", "easy", "medium", "hard"].map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setDifficultyFilter(diff)}
                    className={`flex-1 min-w-[80px] px-4 py-2 rounded-lg capitalize font-medium transition-all ${
                      difficultyFilter === diff
                        ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Cooking Time */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Max Cooking Time: {maxTime} minutes
              </label>
              <input
                type="range"
                min="10"
                max="120"
                step="5"
                value={maxTime}
                onChange={(e) => setMaxTime(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>10 min</span>
                <span>120 min</span>
              </div>
            </div>

            {/* Servings Adjustment */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Adjust Servings: {servings}
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setServings(Math.max(1, servings - 1))}
                  className="w-10 h-10 bg-orange-500 text-white rounded-full font-bold text-xl hover:bg-orange-600 transition-colors"
                >
                  −
                </button>
                <div className="flex-1 text-center">
                  <div className="text-3xl font-bold text-gray-800">
                    {servings}
                  </div>
                  <div className="text-sm text-gray-600">people</div>
                </div>
                <button
                  onClick={() => setServings(Math.min(12, servings + 1))}
                  className="w-10 h-10 bg-orange-500 text-white rounded-full font-bold text-xl hover:bg-orange-600 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <div className="bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-2xl font-bold mb-1">
                  {filteredRecipes.length} Recipe
                  {filteredRecipes.length !== 1 ? "s" : ""} Found
                </h2>
                <p className="text-orange-100">
                  {selectedIngredients.length > 0
                    ? `Matching your ${
                        selectedIngredients.length
                      } selected ingredient${
                        selectedIngredients.length !== 1 ? "s" : ""
                      }`
                    : "Showing all available recipes"}
                </p>
              </div>
              {savedRecipes.length > 0 && (
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">❤️</span>
                    <span className="font-semibold">
                      {savedRecipes.length} Saved
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recipe Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl shadow-xl">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              No recipes found
            </h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your filters or selecting different ingredients
            </p>
            <button
              onClick={() => {
                setSelectedIngredients([]);
                setDietaryPrefs([]);
                setDifficultyFilter("all");
                setMaxTime(120);
              }}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 text-center text-gray-600 text-sm pb-8">
          <p className="font-semibold text-lg mb-2">Smart Recipe Generator</p>
          <p>Built by Layeba Irshad</p>
       
          <p className="mt-2 text-xs">
            Features: Ingredient matching • Dietary filters • Nutritional
            info • Recipe ratings • Substitution suggestions
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecipeGenerator;
