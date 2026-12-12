var meals = [
  {
    name: "Koshari",
    description: "Rice, lentils and pasta with tomato sauce and crispy onions",
    image: "./images/koshari.jpg",
    rating: 4.8,
    reviews: 250,
    prepTime: "20 min",
    cookTime: "45 min",
    servings: "4 people",
    difficulty: "Medium",
    cuisine: "Egyptian",
    ingredients: ["1 cup rice", "1 cup brown lentils", "1 cup small pasta", "2 cups tomato sauce", "2 large onions"],
    instructions: ["Boil the lentils until half cooked.", "Add the rice and cook together.", "Boil the pasta.", "Fry the onions until crispy.", "Layer everything and add the sauce."],
    nutrition: { Calories: "620 kcal", Protein: "22g", Carbs: "110g", Fat: "10g" },
    tips: ["Fry the onions on medium heat.", "Use the onion oil in the rice."]
  },
  {
    name: "Molokhia",
    description: "Green soup with garlic and coriander, served with rice",
    image: "./images/molokhia.jpg",
    rating: 4.7,
    reviews: 198,
    prepTime: "15 min",
    cookTime: "30 min",
    servings: "4 people",
    difficulty: "Easy",
    cuisine: "Egyptian",
    ingredients: ["400g chopped molokhia", "4 cups chicken broth", "6 garlic cloves", "1 tbsp dry coriander", "2 tbsp ghee"],
    instructions: ["Boil the broth.", "Add the molokhia and stir.", "Fry the garlic and coriander in ghee.", "Pour it over the molokhia."],
    nutrition: { Calories: "210 kcal", Protein: "9g", Carbs: "14g", Fat: "13g" },
    tips: ["Don't cover the pot, so it stays together."]
  },
  {
    name: "Macarona Bechamel",
    description: "Baked pasta with minced meat and creamy bechamel",
    image: "./images/bechamel.jpg",
    rating: 4.9,
    reviews: 312,
    prepTime: "30 min",
    cookTime: "40 min",
    servings: "6 people",
    difficulty: "Medium",
    cuisine: "Egyptian",
    ingredients: ["500g penne", "400g minced meat", "4 cups milk", "4 tbsp flour", "4 tbsp butter"],
    instructions: ["Boil the pasta.", "Cook the meat with onion.", "Make the bechamel.", "Layer pasta, meat and bechamel.", "Bake until golden."],
    nutrition: { Calories: "720 kcal", Protein: "32g", Carbs: "70g", Fat: "34g" },
    tips: ["Let it rest 15 minutes before cutting."]
  }
];

var currentIndex = -1;

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function displayList(id, items) {
  var html = "";
  for (var i = 0; i < items.length; i++) {
    html += `<li>${items[i]}</li>`;
  }
  document.getElementById(id).innerHTML = html;
}

function displayNutrition(nutrition) {
  var html = "";
  for (var key in nutrition) {
    html += `<li class="d-flex justify-content-between border-bottom py-2">
      <span>${key}</span>
      <strong>${nutrition[key]}</strong>
    </li>`;
  }
  document.getElementById("nutritionList").innerHTML = html;
}

function displayMeal(meal) {
  var image = document.getElementById("mealImage");
  image.src = meal.image;
  image.alt = meal.name;

  setText("mealName", meal.name);
  setText("mealDescription", meal.description);
  setText("mealRating", meal.rating);
  setText("mealReviews", meal.reviews);
  setText("prepTime", meal.prepTime);
  setText("cookTime", meal.cookTime);
  setText("servings", meal.servings);
  setText("difficulty", meal.difficulty);
  setText("cuisine", meal.cuisine);

  displayList("ingredientsList", meal.ingredients);
  displayList("instructionsList", meal.instructions);
  displayList("tipsList", meal.tips);
  displayNutrition(meal.nutrition);

  
  var totalTime = parseInt(meal.prepTime) + parseInt(meal.cookTime);
  document.getElementById("timeWarning").classList.toggle("d-none", totalTime <= 45);
}

function showRandomMeal() {
  var newIndex = Math.floor(Math.random() * meals.length);

  
  while (newIndex === currentIndex) {
    newIndex = Math.floor(Math.random() * meals.length);
  }

  currentIndex = newIndex;
  displayMeal(meals[currentIndex]);
}

document.getElementById("tryAnother").onclick = showRandomMeal;

showRandomMeal();
