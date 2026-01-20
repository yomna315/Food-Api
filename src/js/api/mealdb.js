export async function getRecipe(searchWord) {
  //   const result = await fetch(
  //     `https://nutriplan-api.vercel.app/api/${searchWord}`,
  //   );
  //   const result = await fetch(
  //     `https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25`,
  //   );
  //     const result = await fetch(
  //     `https://www.themealdb.com/api/json/v1/1/${searchWord}`,
  //   );
  const result = await fetch(`https://nutriplan-api.vercel.app/${searchWord}`);
  const data = await result.json();
  //   console.log(data.results);
  return data;
  //   display(data.results);
}
// getRecipe("api/meals/areas");
export async function analyzeNutrition(ingredients) {
  const response = await fetch(
    "https://nutriplan-api.vercel.app/api/nutrition/analyze",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "TgRoR4wxQuQvzCuY9AZmByeHxZH9FdltS5yo2ZiG",
      },
      body: JSON.stringify({
        ingredients: ingredients,
      }),
    },
  );

  const data = await response.json();
  // console.log(data);
  return data;
}

export async function getNutritionData(mealName, ingredients) {
  const res = await fetch(
    "https://nutriplan-api.vercel.app/api/nutrition/analyze",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "YOUR_USDA_API_KEY",
      },
      body: JSON.stringify({
        recipeName: mealName,
        servings: 1,
        ingredients: ingredients,
      }),
    },
  );

  const data = await res.json();
  return data.data.perServing;
}

// Product Search Functions
export async function searchProductByName(productName) {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${encodeURIComponent(productName)}&page=1&limit=25`,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error searching product:", error);
    return { results: [] };
  }
}

export async function searchProductByBarcode(barcode) {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error looking up barcode:", error);
    return { result: null };
  }
}
