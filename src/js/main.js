/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */
import { getRecipe } from "./api/mealdb.js";
import { analyzeNutrition } from "./api/mealdb.js";
import { getNutritionData } from "./api/mealdb.js";
import { searchProductByName, searchProductByBarcode } from "./api/mealdb.js";
// const areas = getRecipe("api/meals/areas");
// console.log(areas);
// console.log(areas.results);
window.searchWordClick = function (a) {
  // https://nutriplan-api.vercel.app/api/meals/filter?category=Seafood&page=1&limit=25
  // `api/meals/filter?category=${a}&page=1&limit=25`
  getRecipe(`api/meals/filter?category=${a}&page=1&limit=25`).then((meals) => {
    console.log(meals.results);
    const o = meals.results;

    displayAreas(
      ``,
      (i, o) => `<div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${o[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${o[i].thumbnail}"
                  alt="${o[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                  ${o[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                   ${o[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
               ${o[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                                      ${o[i].category}

                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                                     ${o[i].area}

                  </span>
                </div>
              </div>
            </div>
          `,
      "recipes-grid",
      o,
    );
  });
};
window.searchWordAreaClick = function (a) {
  getRecipe(`api/meals/filter?area=${a}&page=1&limit=25`).then((meals) => {
    console.log(meals.results);
    const o = meals.results;

    displayAreas(
      ``,
      (i, o) => `<div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${o[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${o[i].thumbnail}"
                  alt="${o[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                  ${o[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                   ${o[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
               ${o[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                                      ${o[i].category}

                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                                     ${o[i].area}

                  </span>
                </div>
              </div>
            </div>
          `,
      "recipes-grid",
      o,
    );
  });
};
getRecipe("api/meals/areas").then((areas) => {
  //   console.log(areas);
  const o = areas.results;
  displayAreas(
    `
     <button
              class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
            
              >
              All Recipes
            </button>`,
    (i, o) => `
            <button
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
              onclick="searchWordAreaClick('${o[i].name}')"
              >
             
            ${o[i].name}
            </button>
        `,
    "areas",
    areas.results,
  );
});
getRecipe("api/meals/categories").then((categories) => {
  console.log(categories);
  const o = categories.results;

  displayAreas(
    ``,
    (i, o) => `

           <div
              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${o[i].name}"
              onclick="searchWordClick('${o[i].name}')"
              id="recipe"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${o[i].name}</h3>
                </div>
              </div>
            </div>
        `,
    "categories-grid",
    categories.results,
  );
});

getRecipe("api/meals/random?count=25").then((meals) => {
  console.log(meals.results, "random");
  const o = meals.results;

  displayAreas(
    ``,
    (i, o) => `<a
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${o[i].id}"
                onclick="displayMeal('${o[i].id}')"
              
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${o[i].thumbnail}"
                  alt="${o[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                  ${o[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                   ${o[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
               ${o[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                                      ${o[i].category}

                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                                     ${o[i].area}

                  </span>
                </div>
              </div>
            </a>
          `,
    "recipes-grid",
    o,
  );
});

function displayAreas(StartCrtona, innerCartona, idDemo, data) {
  // StartCrtona , innerCartona , idDemo,data
  let cartona = StartCrtona;
  for (let i = 0; i < data?.length; i++) {
    cartona += innerCartona(i, data);
  }
  const areasDiv = (document.getElementById(idDemo).innerHTML = cartona);
  //   console.log(areasDiv);
}
window.search = function (searchWord) {
  console.log(searchWord.value);
  //   var cartona = "";
  //   for (var i = 0; i < contacts.length; i++) {
  //     if (
  //       contacts[i].fullName
  //         .trim()
  //         .toLowerCase()
  //         .includes(searchWord.value.trim().toLowerCase()) ||
  //       contacts[i].phoneNumber
  //         .trim()
  //         .toLowerCase()
  //         .includes(searchWord.value.trim().toLowerCase()) ||
  //       contacts[i].emailAddress
  //         .trim()
  //         .toLowerCase()
  //         .includes(searchWord.value.trim().toLowerCase())
  //     ) {
  //     } else {
  //       cartona = `
  // <p class="alert alert-danger text-center">No meals found</p>

  //         `;
  //     }
  //   }
  getRecipe(`api/meals/search?q=${searchWord.value}&page=1&limit=25`).then(
    (meals) => {
      console.log(meals.results);
      const o = meals.results;

      displayAreas(
        ``,
        (i, o) => `<div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${o[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${o[i].thumbnail}"
                  alt="${o[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                  ${o[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                   ${o[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
               ${o[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                                      ${o[i].category}

                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                                     ${o[i].area}

                  </span>
                </div>
              </div>
            </div>
          `,
        "recipes-grid",
        o,
      );
    },
  );
  //   console.log(searchWord.value);

  //   var contactsContainer = document.getElementById("rowData");
  //   contactsContainer.innerHTML = cartona;
};

window.displayMeal = async function (idMeal, Arr) {
  console.log(idMeal, "idMeal");
  // getRecipe(`api/meals/${idMeal}`).then((meal) => {
  const meal = await getRecipe(`api/meals/${idMeal}`);
  const mealDetails = meal.result;

  // Store current meal details for log functionality
  currentMealDetails = mealDetails;

  // Show meal details section
  const mealsSection = document.getElementById("meals-section");
  const mealsHeader = mealsSection.querySelector(
    "[id='meal-categories-section'], [id='all-recipes-section']",
  );
  const mealDetailsDiv = document.getElementById("meal-details");

  // Hide search filters and recipes grid
  const searchFilters = document.getElementById("search-filters-section");
  const mealCategories = document.getElementById("meal-categories-section");
  const allRecipes = document.getElementById("all-recipes-section");

  if (searchFilters) searchFilters.style.display = "none";
  if (mealCategories) mealCategories.style.display = "none";
  if (allRecipes) allRecipes.style.display = "none";
  if (mealDetailsDiv) mealDetailsDiv.style.display = "block";
  // console.log(meal.result, "meal");
  // const mealDetails = meal.result;
  const informatinMeal = `
     <div class="relative h-80 md:h-96" id="meal-Desc">
              <img
                src="${mealDetails.thumbnail}"
                alt="${mealDetails.name}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${mealDetails.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${mealDetails.area}</span
                  >
${
  mealDetails.tags?.length
    ? mealDetails.tags.map(
        (tag) => `
        <span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">
          ${tag}
        </span>
      `,
      )
    : // .join("")
      ""
}

                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  Teriyaki Chicken Casserole
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>`;
  const Ingredients = mealDetails.ingredients
    .map(
      (i) => `
    <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
      <input
        type="checkbox"
        class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
      />
      <span class="text-gray-700">
        <span class="font-medium text-gray-900">${i.measure}</span>
        ${i.ingredient}
      </span>
    </div>
  `,
    )
    .join("");

  const instructions = mealDetails.instructions
    .map(
      (instruct, index) => `   <div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                      ${index + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                      ${instruct}
                    </p>
                  </div>`,
    )
    .join("");
  document.getElementById("Ingredientslen").innerHTML =
    "" + mealDetails.ingredients.length + "items";
  document.getElementById("contagrad").innerHTML = Ingredients;
  document.getElementById("Instructionscont").innerHTML = instructions;
  document.getElementById("meal-information").innerHTML = informatinMeal;
  document.getElementsByTagName("iframe")[0].src = mealDetails.youtube;
  const ingredientsForNutrition = mealDetails.ingredients.map(function (i) {
    return i.measure + " " + i.ingredient;
  });

  const nutritionData = await analyzeNutrition(ingredientsForNutrition);

  // Store nutrition data for log functionality
  nutritionDataForLog = nutritionData;

  console.log(nutritionData, "nutritionData");
  /*
//   perServing
// : 
// calories
// : 
// 930
// carbs
// : 
// 124
// cholesterol
// : 
// 54
// fat
// : 
// 48
// fiber
// : 
// 8
// protein
// : 
// 10
// saturatedFat
// : 
// 16
// sodium
// : 
// 170
// sugar
// : 
// 47
// [[Prototype]]
// : 
// Object
// recipeName
// : 
// "Untitled Recipe"
// servings
// : 
// 4
// totalWeight
// : 
// 794
*/
  /**totals
: 
calories
: 
3719
carbs
: 
497
cholesterol
: 
215
fat
: 
191
fiber
: 
30
protein
: 
39
saturatedFat
: 
64
sodium
: 
680
sugar
: 
187
[[Prototype]]
: 
Object
[[Prototype]]
: 
Object
success
: 
true
[[Prototype]]
: 
Object */
  document.getElementById("NutritionFacts").innerHTML = `
    <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${nutritionData.data.perServing.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${nutritionData.data.totals.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutritionData.data.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: ${Math.round(
                          (nutritionData.data.perServing.protein /
                            nutritionData.data.totals.protein) *
                            100,
                        )}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutritionData.data.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                    style="width: ${Math.round(
                      (nutritionData.data.perServing.carbs /
                        nutritionData.data.totals.carbs) *
                        100,
                    )}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutritionData.data.perServing.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                          style="width: ${Math.round(
                            (nutritionData.data.perServing.fat /
                              nutritionData.data.totals.fat) *
                              100,
                          )}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutritionData.data.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                         style="width: ${Math.round(
                           (nutritionData.data.perServing.fiber /
                             nutritionData.data.totals.fiber) *
                             100,
                         )}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutritionData.data.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                         style="width: ${Math.round(
                           (nutritionData.data.perServing.sugar /
                             nutritionData.data.totals.sugar) *
                             100,
                         )}%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>`;

  // });
  // console.log(Arr, "Arr");

  // const meal = Arr.filter((m) => m.id === idMeal);
};

function getTodayMeals() {
  const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
  const today = new Date().toDateString();
  return foodLog.filter((meal) => meal.date === today);
}
function addMealToFoodLog(meal) {
  let foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
  const today = new Date().toDateString();

  const mealObject = {
    id: Date.now(),
    name: meal.name,
    calories: meal.calories,
    protein: meal.protein,
    carbs: meal.carbs,
    fat: meal.fat,
    image: meal.image,
    servings: meal.servings,
    date: today,
    timestamp: new Date().toISOString(),
    type: meal.type || "Recipe",
  };

  foodLog.push(mealObject);
  localStorage.setItem("foodLog", JSON.stringify(foodLog));
  renderFoodLog();

  if (typeof Swal !== "undefined") {
    Swal.fire({
      icon: "success",
      title: "Meal Added!",
      text: meal.name + " added to your food log",
      timer: 1500,
      showConfirmButton: false,
    });
  } else {
    alert("✅ " + meal.name + " added to your food log");
  }
}

// Render food log items
function renderFoodLog() {
  const list = document.getElementById("logged-items-list");
  const todayMeals = getTodayMeals();

  const countHeader = document.querySelector("h4.text-sm.font-semibold");
  if (countHeader) {
    countHeader.textContent = "Logged Items (" + todayMeals.length + ")";
  }

  const clearBtn = document.getElementById("clear-foodlog");
  if (clearBtn) {
    if (todayMeals.length > 0) {
      clearBtn.style.display = "inline-block";
    } else {
      clearBtn.style.display = "none";
    }
  }

  // Empty state
  if (todayMeals.length === 0) {
    list.innerHTML =
      '<div class="text-center py-8 text-gray-500"><i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i><p class="font-medium">No meals logged today</p><p class="text-sm">Add meals from the Meals page or scan products</p></div>';
    updateProgress([]);
    renderWeeklyOverview();
    return;
  }

  // Build HTML for each meal
  let html = "";
  for (let i = 0; i < todayMeals.length; i++) {
    const meal = todayMeals[i];
    html += buildMealCard(meal);
  }

  list.innerHTML = html;
  updateProgress(todayMeals);
  renderWeeklyOverview();
}

function buildMealCard(meal) {
  let imageHtml = "";
  if (meal.image) {
    imageHtml = `
      <img src="${meal.image}" alt=" ${meal.name}" class="w-14 h-14 rounded-xl object-cover">`;
  } else {
    imageHtml =
      '<div class="w-14 h-14 rounded-xl bg-gray-200 flex items-center justify-center text-gray-400"><i class="fa-solid fa-utensils"></i></div>';
  }

  const servings = meal.servings || 1;
  const servingText = servings > 1 ? "s" : "";

  const mealTime = new Date(meal.timestamp || meal.date).toLocaleTimeString();
  const mealType = meal.type || "Recipe";

  const calories = Math.round(parseFloat(meal.calories) || 0);
  const protein = Math.round(parseFloat(meal.protein) || 0);
  const carbs = Math.round(parseFloat(meal.carbs) || 0);
  const fat = Math.round(parseFloat(meal.fat) || 0);

  let card = "";
  card = `<div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
    <div class="flex items-center gap-4">
       ${imageHtml}
      <div>
        <p class="font-semibold text-gray-900">${meal.name} </p>
        <p class="text-sm text-gray-500"> ${servings}  serving ${servingText}  <span class="mx-1">•</span> <span class="text-emerald-600"> ${mealType} </span></p>
        <p class="text-xs text-gray-400 mt-1"> ${mealTime} </p>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <div class="text-right">
        <p class="text-lg font-bold text-emerald-600"> ${calories} </p>
        <p class="text-xs text-gray-500">kcal</p>
      </div>
      <div class="hidden md:flex gap-2 text-xs text-gray-500">
        <span class="px-2 py-1 bg-blue-50 rounded"> ${protein} g P</span>
        <span class="px-2 py-1 bg-amber-50 rounded"> ${carbs} g C</span>
        <span class="px-2 py-1 bg-purple-50 rounded"> ${fat} g F</span>
      </div>
      <button onclick="removeMeal( ${meal.id})" class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    </div>
  </div>`;

  return card;
}

// Remove meal from log
window.removeMeal = function (mealId) {
  const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
  const updatedLog = foodLog.filter((meal) => meal.id !== mealId);
  localStorage.setItem("foodLog", JSON.stringify(updatedLog));
  renderFoodLog();
};

// Clear all food log items
window.clearFoodLog = function () {
  if (confirm("Are you sure you want to clear all logged items?")) {
    localStorage.removeItem("foodLog");
    renderFoodLog();
    if (typeof Swal !== "undefined") {
      Swal.fire({
        icon: "success",
        title: "Cleared!",
        text: "All food log items have been removed",
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      alert("✅ All food log items cleared");
    }
  }
};

// Render weekly overview
function renderWeeklyOverview() {
  const weekContainer = document.getElementById("weekly-overview-container");
  if (!weekContainer) return;

  const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
  const today = new Date();
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Build week days
  let weekDays = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    weekDays.push(date);
  }

  // const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const weekHTML = weekDays
    .map((date, index) => {
      const dateString = date.toDateString();
      const dayMeals = foodLog.filter((meal) => meal.date === dateString);
      const totalCalories = dayMeals.reduce(
        (sum, meal) => sum + (meal.calories || 0),
        0,
      );

      const isToday = dateString === new Date().toDateString();
      const bgClass = isToday ? "bg-indigo-100" : "";

      return `
        <div class="text-center ${bgClass} rounded-xl p-3">
          <p class="text-xs text-gray-500 mb-1">${dayNames[date.getDay()]}</p>
          <p class="text-sm font-medium text-gray-900">${date.getDate()}</p>
          <div class="mt-2 ${totalCalories > 0 ? "text-emerald-600" : "text-gray-300"}">
            <p class="text-lg font-bold">${Math.round(totalCalories)}</p>
            <p class="text-xs">kcal</p>
          </div>
          ${dayMeals.length > 0 ? `<p class="text-xs text-gray-400 mt-1">${dayMeals.length} items</p>` : ""}
        </div>
      `;
    })
    .join("");

  weekContainer.innerHTML = `
    <div class="bg-white rounded-2xl p-6 mb-6 border-2 border-gray-200">
      <h3 class="text-lg font-bold text-gray-900 mb-4">
        <i class="fa-solid fa-calendar-week mr-2 text-indigo-500"></i>
        Weekly Overview
      </h3>
      <div class="grid grid-cols-7 gap-2">
        ${weekHTML}
      </div>
    </div>
  `;
}

// Update nutrition progress
function updateProgress(todayMeals) {
  // Calculate totals
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;

  for (let i = 0; i < todayMeals.length; i++) {
    const meal = todayMeals[i];
    totalCalories += parseFloat(meal.calories) || 0;
    totalProtein += parseFloat(meal.protein) || 0;
    totalCarbs += parseFloat(meal.carbs) || 0;
    totalFat += parseFloat(meal.fat) || 0;
  }

  // Update Calories
  updateProgressBar("Calories", totalCalories, 2000, "kcal");

  // Update Protein
  updateProgressBar("Protein", totalProtein, 50, "g");

  // Update Carbs
  updateProgressBar("Carbs", totalCarbs, 250, "g");

  // Update Fat
  updateProgressBar("Fat", totalFat, 65, "g");
}

function updateProgressBar(label, value, max, unit) {
  const bar = document.querySelector("[data-progress='" + label + "']");
  if (!bar) return;

  let percentage = (value / max) * 100;
  if (percentage > 100) percentage = 100;

  bar.style.width = percentage + "%";

  let parent = bar.parentElement;
  if (!parent) return;

  parent = parent.parentElement;
  if (!parent) return;

  const textEl = parent.querySelector(".text-gray-500");
  if (textEl) {
    const rounded = Math.round(value);
    textEl.textContent = rounded + " / " + max + " " + unit;
  }
}

function setProgress(label, value, max) {
  const percent = Math.min(100, (value / max) * 100);
  const element = document.querySelector('[data-progress="' + label + '"]');
  if (element) {
    element.style.width = "" + percent + "%";
  }
}

// Log meal button handler
let nutritionDataForLog = null;
let currentMealDetails = null;

document.getElementById("log-meal-btn").addEventListener("click", async () => {
  if (!currentMealDetails) {
    if (typeof Swal !== "undefined") {
      Swal.fire("Error", "No meal selected", "error");
    } else {
      alert("❌ No meal selected");
    }
    return;
  }

  const modal = document.getElementById("log-meal-modal");
  if (modal) {
    modal.classList.remove("hidden");
  }
});

// Modal handlers
const cancelBtn = document.getElementById("cancel-log-meal");
if (cancelBtn) {
  cancelBtn.addEventListener("click", () => {
    document.getElementById("log-meal-modal").classList.add("hidden");
  });
}

const confirmBtn = document.getElementById("confirm-log-meal");
if (confirmBtn) {
  confirmBtn.addEventListener("click", () => {
    const servingsInput = document.getElementById("meal-servings");
    const servings = parseFloat(servingsInput?.value || 1);

    if (!nutritionDataForLog || !currentMealDetails) {
      if (typeof Swal !== "undefined") {
        Swal.fire("Error", "Missing meal data", "error");
      } else {
        alert("❌ Missing meal data");
      }
      return;
    }

    const mealObject = {
      id: Date.now(),
      name: currentMealDetails.name,
      servings: servings,
      calories: (nutritionDataForLog.data.perServing.calories || 0) * servings,
      protein: (nutritionDataForLog.data.perServing.protein || 0) * servings,
      carbs: (nutritionDataForLog.data.perServing.carbs || 0) * servings,
      fat: (nutritionDataForLog.data.perServing.fat || 0) * servings,
      date: new Date().toDateString(),
    };

    const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
    foodLog.push(mealObject);
    localStorage.setItem("foodLog", JSON.stringify(foodLog));

    document.getElementById("log-meal-modal").classList.add("hidden");
    if (servingsInput) servingsInput.value = 1;

    renderFoodLog();

    if (typeof Swal !== "undefined") {
      Swal.fire({
        icon: "success",
        title: "Added to Food Log!",
        text: "" + currentMealDetails.name + " (" + servings + " servings)",
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      alert(
        "✅ " + currentMealDetails.name + " added (" + servings + " servings)",
      );
    }
  });
}

// Servings controls
const increaseBtn = document.getElementById("increase-servings");
const decreaseBtn = document.getElementById("decrease-servings");
const servingsInput = document.getElementById("meal-servings");

if (increaseBtn) {
  increaseBtn.addEventListener("click", () => {
    servingsInput.value = (parseFloat(servingsInput.value) + 0.5).toFixed(1);
  });
}

if (decreaseBtn) {
  decreaseBtn.addEventListener("click", () => {
    if (parseFloat(servingsInput.value) > 0.5) {
      servingsInput.value = (parseFloat(servingsInput.value) - 0.5).toFixed(1);
    }
  });
}
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

function showSectionFromHash() {
  const hash = window.location.hash || "#meals";

  // hide all sections
  sections.forEach((sec) => (sec.style.display = "none"));

  // remove active
  navLinks.forEach((link) =>
    link.classList.remove("bg-emerald-50", "text-emerald-700"),
  );

  // find active link
  const activeLink = document.querySelector(`.nav-link[href="${hash}"]`);

  if (!activeLink) return;

  const targetId = activeLink.dataset.target;
  document.getElementById(targetId).style.display = "block";

  activeLink.classList.add("bg-emerald-50", "text-emerald-700");
}
window.addEventListener("load", showSectionFromHash);
window.addEventListener("hashchange", showSectionFromHash);

// Handle back button in meal details
const backToMealsBtn = document.getElementById("back-to-meals-btn");
if (backToMealsBtn) {
  backToMealsBtn.addEventListener("click", (e) => {
    e.preventDefault();
    // Show meals section components again
    const searchFilters = document.getElementById("search-filters-section");
    const mealCategories = document.getElementById("meal-categories-section");
    const allRecipes = document.getElementById("all-recipes-section");
    const mealDetailsDiv = document.getElementById("meal-details");

    if (searchFilters) searchFilters.style.display = "block";
    if (mealCategories) mealCategories.style.display = "block";
    if (allRecipes) allRecipes.style.display = "block";
    if (mealDetailsDiv) mealDetailsDiv.style.display = "none";
  });
}

// =============== PRODUCTS SCANNER FUNCTIONALITY ===============

// Display products grid
function displayProducts(products) {
  const grid = document.getElementById("products-grid");
  const count = document.getElementById("products-count");

  if (!products || !products.length) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-12">
        <i class="fa-solid fa-inbox text-gray-300 text-4xl mb-2"></i>
        <p class="text-gray-500">No products found</p>
      </div>
    `;
    count.textContent = "Showing 0 products";
    return;
  }

  count.textContent = `Showing ${products.length} products`;

  grid.innerHTML = products
    .map(
      (product) => `
      <div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group">
        <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
          ${
            product.image
              ? `<img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />`
              : `<i class="fa-solid fa-image text-gray-300 text-4xl"></i>`
          }
        </div>
        <div class="p-4">
          <h3 class="text-base font-bold text-gray-900 mb-2 line-clamp-2">${product.name}</h3>
          
          ${
            product.nutriScore
              ? `
            <div class="mb-3">
              <span class="inline-block px-3 py-1 bg-${getNutriScoreColor(product.nutriScore)}-100 text-${getNutriScoreColor(product.nutriScore)}-700 text-xs font-bold rounded-full">
                Nutri-Score ${product.nutriScore}
              </span>
            </div>
          `
              : ""
          }
          
          <div class="space-y-2 text-xs mb-3">
            ${
              product.calories
                ? `<p><span class="font-semibold text-gray-900">${product.calories}</span> <span class="text-gray-500">cal</span></p>`
                : ""
            }
            ${
              product.protein
                ? `<p><span class="font-semibold text-blue-600">${product.protein}g</span> <span class="text-gray-500">protein</span></p>`
                : ""
            }
          </div>
          
          <button onclick="addProductToLog('${product.id}', '${product.name}', ${parseFloat(product.calories) || 0}, ${parseFloat(product.protein) || 0}, ${parseFloat(product.carbs) || 0}, ${parseFloat(product.fat) || 0}, '${product.image || ""}')" 
            class="w-full px-3 py-2 bg-emerald-600 text-white text-sm font-semibold rounded-lg hover:bg-emerald-700 transition-all">
            <i class="fa-solid fa-plus mr-1"></i>Add to Log
          </button>
        </div>
      </div>
    `,
    )
    .join("");
}

function getNutriScoreColor(score) {
  const colors = {
    A: "emerald",
    B: "green",
    C: "amber",
    D: "orange",
    E: "red",
  };
  return colors[score] || "gray";
}

// Add product to food log
window.addProductToLog = function (
  productId,
  productName,
  calories,
  protein,
  carbs,
  fat,
  productImage = null,
) {
  const foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
  const today = new Date().toDateString();

  // Ensure numbers are parsed correctly
  const parsedCalories = parseFloat(calories) || 0;
  const parsedProtein = parseFloat(protein) || 0;
  const parsedCarbs = parseFloat(carbs) || 0;
  const parsedFat = parseFloat(fat) || 0;

  foodLog.push({
    id: Date.now(),
    name: productName,
    calories: parsedCalories,
    protein: parsedProtein,
    carbs: parsedCarbs,
    fat: parsedFat,
    date: today,
    timestamp: new Date().toISOString(),
    type: "Product",
    image: productImage || null,
    servings: 1,
  });

  localStorage.setItem("foodLog", JSON.stringify(foodLog));

  if (typeof Swal !== "undefined") {
    Swal.fire({
      icon: "success",
      title: "Added to Food Log!",
      text: "" + productName + " added to your food log",
      timer: 1500,
      showConfirmButton: false,
    });
  } else {
    alert("✅ " + productName + " added to your food log");
  }

  renderFoodLog();
};

// Search product by name
const searchProductBtn = document.getElementById("search-product-btn");
const productSearchInput = document.getElementById("product-search-input");

if (searchProductBtn) {
  searchProductBtn.addEventListener("click", async () => {
    const query = productSearchInput.value.trim();
    if (!query) {
      if (typeof Swal !== "undefined") {
        Swal.fire("Please enter a product name", "", "warning");
      } else {
        alert("⚠️ Please enter a product name");
      }
      return;
    }

    const data = await searchProductByName(query);
    displayProducts(data.results || []);
  });
}

// Search by barcode
const barcodeBtn = document.getElementById("lookup-barcode-btn");
const barcodeInput = document.getElementById("barcode-input");

if (barcodeBtn) {
  barcodeBtn.addEventListener("click", async () => {
    const barcode = barcodeInput.value.trim();
    if (!barcode) {
      if (typeof Swal !== "undefined") {
        Swal.fire("Please enter a barcode number", "", "warning");
      } else {
        alert("⚠️ Please enter a barcode number");
      }
      return;
    }

    const data = await searchProductByBarcode(barcode);
    if (data.result) {
      displayProducts([data.result]);
    } else {
      if (typeof Swal !== "undefined") {
        Swal.fire("Product not found", "", "info");
      } else {
        alert("❌ Product not found");
      }
      displayProducts([]);
    }
  });
}

// Nutri-Score filter
const filterButtons = document.querySelectorAll(".nutri-score-filter");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) =>
      b.classList.remove("bg-emerald-600", "text-white"),
    );
    btn.classList.add("bg-emerald-600", "text-white");
  });
});

// Initialize food log on page load
window.addEventListener("DOMContentLoaded", () => {
  renderFoodLog();

  const foodlogDate = document.getElementById("foodlog-date");
  if (foodlogDate) {
    const today = new Date();
    foodlogDate.textContent = today.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  // Add Clear All button listener
  const clearBtn = document.getElementById("clear-foodlog");
  if (clearBtn) {
    clearBtn.addEventListener("click", clearFoodLog);
  }
});
