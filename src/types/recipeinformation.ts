// export type RecipeInformationType = {
//   id: number;
//   image: string;
//   imageType: string;
//   title: string;
//   readyInMinutes: number;
//   servings: number;
//   sourceUrl: string;
//   vegetarian: boolean;
//   vegan: boolean;
//   glutenFree: boolean;
//   dairyFree: boolean;
//   veryHealthy: boolean;
//   cheap: boolean;
//   veryPopular: boolean;
//   sustainable: boolean;
//   lowFodmap: boolean;
//   weightWatcherSmartPoints: number;
//   gaps: string;
//   preparationMinutes: number;
//   cookingMinutes: number;
//   aggregateLikes: number;
//   healthScore: number;
//   creditsText: string;
//   license: null;
//   sourceName: string;
//   pricePerServing: number;
//   summary: string;
//   cuisines: string[];
//   dishTypes: string[];
//   diets: string[];
//   occasions: [];
//   analyzedInstructions: {
//     name: string;
//     steps: {
//       number: number;
//       step: string;
//       ingredients: {
//         id: number;
//         name: string;
//         localizedName: string;
//         image: string;
//       }[];
//       equipment: {
//         id: number;
//         name: string;
//         localizedName: string;
//         image: string;
//       }[];
//       length: {
//         number: number;
//         unit: string;
//       };
//     }[];
//   }[];
//   spoonacularScore: number;
//   spoonacularSourceUrl: string;
// };



// export type RecipeInformationType ={
//  meals: [
//     {
//       "idMeal": "52771",
//       "strMeal": "Spicy Arrabiata Penne",
//       "strDrinkAlternate": null,
//       "strCategory": "Vegetarian",
//       "strArea": "Italian",
//       "strInstructions": "Bring a large pot of water to a boil...",
//       "strMealThumb": "https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg",
//       "strTags": "Pasta,Curry",
//       "strYoutube": "https://www.youtube.com/watch?v=1IszT_guI08",
//       "strIngredient1": "penne rigate",
//       "strIngredient2": "olive oil",
//       "strIngredient3": "garlic",
//       "...": "...",
//       "strMeasure1": "1 pound",
//       "strMeasure2": "1/4 cup",
//       "strMeasure3": "3 cloves"
//       strSource: string,
//       strImageSource: string,
//       strCreativeCommonsConfirmed: string,
//       dateModified: string
//     }
//   ]
// }
export type RecipeInformationType = {
    meals: MealDBRecipe[];
}

// filter.php returns a trimmed-down meal: just enough to render a card
export type FilteredMeal = {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
};

export type FilteredMealsType = {
    meals: FilteredMeal[] | null;
};

// list.php?i=list — the canonical ingredient names the filter endpoint accepts
export type IngredientListItem = {
    idIngredient: string;
    strIngredient: string;
    strDescription: string | null;
    strType: string | null;
};

export type IngredientListType = {
    meals: IngredientListItem[] | null;
};

export type MealDBRecipe = {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string;
  strSource: string | null;
  strImageSource: string | null;
  strCreativeCommonsConfirmed: string | null;
  dateModified: string | null;

  // Catch all strIngredientN and strMeasureN
  [key: `strIngredient${number}`]: string | null | undefined;
  [key: `strMeasure${number}`]: string | null | undefined;
};