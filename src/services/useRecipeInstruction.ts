import axios from "axios";
import { buildQueryString } from "../utils/helper";
import { useQueries, useQuery } from "@tanstack/react-query";
import type {
  FilteredMeal,
  FilteredMealsType,
  IngredientListType,
  RecipeInformationType,
} from "../types/recipeinformation";

// const url_path = "https://api.spoonacular.com/recipes/complexSearch";
//www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata
const url_path = "https://www.themealdb.com/api/json/v1/1/search.php";
//www.themealdb.com/api/json/v1/1/lookup.php?i=52772
const lookup_path = "https://www.themealdb.com/api/json/v1/1/lookup.php";
//www.themealdb.com/api/json/v1/1/filter.php?i=chicken_breast
const filter_path = "https://www.themealdb.com/api/json/v1/1/filter.php";
//www.themealdb.com/api/json/v1/1/list.php?i=list
const list_path = "https://www.themealdb.com/api/json/v1/1/list.php";

// export type RecipeInformation = {
//   data: RecipeInformationType;
// };

const useGetRecipeInstruction = (
  params: Record<string, string | number | boolean | undefined>
) => {
  const querystring = buildQueryString(params);

  return useQuery<RecipeInformationType>({
    queryKey: ["getRecipeInstruction", querystring],
    queryFn: async () => {
      const { data } = await axios.get<RecipeInformationType>(
        `${url_path}?${querystring}`
      );
      return data; // <-- return data directly, which has `meals`
    },
    enabled: !!querystring,
  });
};

const useGetRecipeList = (
  params: Record<string, string | number | boolean | undefined>
) => {
  const querystring = buildQueryString(params);

  return useQuery<RecipeInformationType[]>({
    queryKey: ["getrecipeList", querystring],
    queryFn: async () => {
      const { data } = await axios.get<RecipeInformationType[]>(
        `${url_path}?${querystring}`
      );
      return data; // <-- return data directly, which has `meals`
    },
    enabled: !!querystring,
  });
};

// looks up a single meal by its idMeal, e.g. lookup.php?i=52772
const useGetRecipeById = (id?: string) => {
  const querystring = buildQueryString({ i: id });

  return useQuery<RecipeInformationType>({
    queryKey: ["getRecipeById", querystring],
    queryFn: async () => {
      const { data } = await axios.get<RecipeInformationType>(
        `${lookup_path}?${querystring}`
      );
      return data; // <-- has `meals`, or `meals: null` when the id is unknown
    },
    enabled: !!querystring,
  });
};

// every meal belonging to a cuisine, e.g. filter.php?a=Jamaican
const useGetMealsByArea = (area?: string) => {
  const querystring = buildQueryString({ a: area });

  return useQuery<FilteredMealsType>({
    queryKey: ["getMealsByArea", querystring],
    queryFn: async () => {
      const { data } = await axios.get<FilteredMealsType>(
        `${filter_path}?${querystring}`
      );
      return data;
    },
    enabled: !!querystring,
    staleTime: 1000 * 60 * 60,
  });
};

// the full list of ingredient names the filter endpoint understands
const useGetIngredientList = () => {
  return useQuery<IngredientListType>({
    queryKey: ["getIngredientList"],
    queryFn: async () => {
      const { data } = await axios.get<IngredientListType>(
        `${list_path}?${buildQueryString({ i: "list" })}`
      );
      return data;
    },
    staleTime: Infinity, // this list effectively never changes
  });
};

export type PantryMatch = {
  meal: FilteredMeal;
  matched: string[];
};

/**
 * The free MealDB tier only filters by ONE ingredient per request
 * (filter.php?i=a,b returns null), so we fire one query per pantry item and
 * intersect the results here, which also gives us a match count to rank on.
 */
const useGetMealsByIngredients = (ingredients: string[]) => {
  const results = useQueries({
    queries: ingredients.map((ingredient) => ({
      queryKey: ["mealsByIngredient", ingredient.toLowerCase()],
      queryFn: async () => {
        const { data } = await axios.get<FilteredMealsType>(
          // the API wants underscores rather than spaces, e.g. chicken_breast
          `${filter_path}?${buildQueryString({ i: ingredient.trim().replace(/\s+/g, "_") })}`
        );
        return data;
      },
      staleTime: 1000 * 60 * 60,
    })),
  });

  const isPending = results.some((result) => result.isPending);
  const isError = results.some((result) => result.isError);
  const error = results.find((result) => result.error)?.error ?? null;

  // idMeal -> the meal plus which of my ingredients it uses
  const byMeal = new Map<string, PantryMatch>();

  results.forEach((result, index) => {
    const ingredient = ingredients[index];
    result.data?.meals?.forEach((meal) => {
      const existing = byMeal.get(meal.idMeal);
      if (existing) {
        existing.matched.push(ingredient);
      } else {
        byMeal.set(meal.idMeal, { meal, matched: [ingredient] });
      }
    });
  });

  const matches = Array.from(byMeal.values()).sort(
    (a, b) =>
      b.matched.length - a.matched.length ||
      a.meal.strMeal.localeCompare(b.meal.strMeal)
  );

  return { matches, isPending, isError, error };
};

export {
  useGetRecipeInstruction,
  useGetRecipeList,
  useGetRecipeById,
  useGetMealsByArea,
  useGetIngredientList,
  useGetMealsByIngredients,
};
