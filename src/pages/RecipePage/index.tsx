import React from 'react';
import Rating from '@mui/material/Rating';
import vegetableImage from '../../assets/vegetable.jpg';
import { Utensils, Clock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useGetRecipeInstruction } from '../../services/useRecipeInstruction';
import type { MealDBRecipe } from '../../types/recipeinformation';
import { extractIngredients, extractInstructions } from '../PopularRecipes/constants';









export const RecipePage = () => {
    const { slug, id } = useParams();
    // console.log(import.meta.env.VITE_SPOONACULAR_KEY, 'params');
    //isLoading, error
    // const { data: recipes } = useGetRecipeInstruction({
    //     // apiKey: import.meta.env.VITE_SPOONACULAR_KEY,
    //     // query: slug,
    //     // addRecipeInformation: true,
    //     // addRecipeInstructions: true,
    //     // includeIngredients: true,
    //     // //   number: 5

    // });

    const { data } = useGetRecipeInstruction({ s: slug });


    const recipeList: MealDBRecipe[] | null =
        data?.meals && data.meals.length > 0 ? data.meals : null;




    const recipeInformation: MealDBRecipe | undefined = recipeList?.find((data) => data.idMeal === id);


    // console.log(data?.meals[0], 'recipeInformation');
    // const ingredients = extractIngredients(recipeInformation);

    // const recipeInformation = recipes && recipes.length > 0 ? recipes[0] : null;

    // const instructions = recipeInformation?.analyzedInstructions[0]?.steps || [];
    const ingredients = recipeInformation ? extractIngredients(recipeInformation) : [];
    const instructions = recipeInformation ? extractInstructions(recipeInformation) : [];

    // const instructions = data.analyzedInstructions?.[0]?.steps || [];

    // // build unique ingredients list
    // const ingredients = Array.from(
    //     new Set(
    //         instructions.flatMap((step) =>
    //             step.ingredients.map((ing) => ing.name)
    //         )
    //     )
    // );



    // // build unique ingredients list
    // const ingredients = Array.from(
    //     new Set(
    //         instructions.flatMap((step) =>
    //             step.ingredients.map((ing) => ing.name)
    //         )
    //     )

    // );

    const [rateValue] = React.useState<number | null>(5);

    // const rateValue = Math.round((recipeInformation?.spoonacularScore ? recipeInformation?.spoonacularScore : 0 / 100) * 5);


    return (
        <section className='w-full flex justify-center items-center'>
            <section className='w-3/4'>
                <div className='flex my-8 flex justify-center'>
                    <div className='flex w-1/2 flex justify-between items-center'>
                        <h2 className='italic text-3xl'>{recipeInformation?.strMeal}</h2>
                        <Rating name="read-only" value={rateValue} readOnly />
                    </div >

                </div >
                <section className='flex flex-col justify-center items-center'>
                    <img
                        className='w-[100%] md:w-[50%]'
                        src={recipeInformation?.strMealThumb ?? vegetableImage}
                        alt='recipe-image'
                        title='recipe-image' />
                    {recipeInformation?.strYoutube && (
                        <button className='bg-amber-700 text-white px-4 py-2 rounded-md mt-4 hover:bg-amber-800 transition'>
                            <Link to={recipeInformation?.strYoutube ?? ''} target='_blank' rel='noopener noreferrer'>                        View Video Recipe
                            </Link>
                        </button>
                    )}


                    <section className='flex my-8 w-1/2 py-6 px-4 '>
                        <div className='w-1/2'>
                            <div className='flex justify-center items-center mb-4'>
                                <p className='flex w-[120px] text-sm'>
                                    <Utensils className='mr-2 w-4' /> 2 servings
                                </p>
                                <p className='flex w-[120px] text-sm'>
                                    <Clock className='mr-2 w-4' /> 15 Minutes
                                </p>
                            </div>
                            <h5 className='text-center italic text-2xl mb-4'>INGREDIENTS</h5>

                            <ul className="text-center text-lg">
                                {ingredients.map((ingredient, idx) => (
                                    <li key={idx}>{ingredient?.name} - {ingredient?.measure}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-[0.5px] bg-amber-800 h-auto mx-4"></div>

                        <div className='w-1/2'>
                            <h5 className='text-center italic text-2xl mb-4'>DIRECTIONS</h5>
                            <ol className="list-decimal px-4">
                                {instructions.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                            </ol>
                        </div>
                    </section>
                </section>
            </section >




        </section >
    )

};