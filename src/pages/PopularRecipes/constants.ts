import type { MealDBRecipe } from "../../types/recipeinformation";

/**
 * list.php?a=list advertises 195 areas, but only these 15 return any meals on
 * the free tier — the rest give back `meals: null`. Ordered by how many
 * recipes each one has, so the best-stocked cuisines come first.
 */
export const cuisineAreas = [
    'Chinese',
    'Jamaican',
    'Canadian',
    'Italian',
    'Australian',
    'Algerian',
    'Japanese',
    'Croatian',
    'Egyptian',
    'Greek',
    'Irish',
    'Malaysian',
    'Mexican',
    'Moroccan',
    'Kenyan',
];

export type Ingredient = {
    name: string;
    measure: string;
};


export  function extractIngredients(meal: MealDBRecipe): Ingredient[] {
    const ingredients: Ingredient[] = [];

    for (let i = 1; i <= 20; i++) {
        const name = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];

        if (name && name.trim()) {
            ingredients.push({
                name,
                measure: measure || "",
            });
        }
    }

    return ingredients;
}

export function extractInstructions(meal: MealDBRecipe): string[] {
  if (!meal.strInstructions) return [];

  // Normalize line breaks
  const text = meal.strInstructions.replace(/\r\n/g, "\n");

  // Split by step numbers like "1 ", "2 ", etc.
  let steps = text
    .split(/\n?\d+\s+/g) // matches "1 ", "2 ", possibly with a preceding newline
    .map(step => step.trim())
    .filter(Boolean);

  // Fallback if splitting fails (e.g. some meals have no numbers)
  if (steps.length <= 1) {
    steps = text
      .split(/\. (?=[A-Z])/g)
      .map(step => step.trim())
      .filter(Boolean);
  }

  return steps;
}