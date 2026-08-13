import { Frown, Loader } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useGetRecipeInstruction } from '../../services/useRecipeInstruction';
import type { MealDBRecipe } from '../../types/recipeinformation';



export const RecipeSublist = () => {
    const { slug } = useParams();
    const { data: recipes, isPending } = useGetRecipeInstruction({ s: slug });

    const recipeList: MealDBRecipe[] | null =
        recipes?.meals && recipes.meals.length > 0 ? recipes.meals : null;

    if (isPending) {
        return  <div className='flex justify-center items-center h-[400px] w-full'>
            <div className='flex'>
                <Loader className='mr-2' /> Loading...
            </div>
        </div>
    }
    return (
    
        <div className='w-full max-w-6xl mx-auto pb-20'>

            {recipeList === null ? (
                <section className="w-full md:h-[700px] items-center flex justify-center">
                    <div className="flex flex-col items-center justify-center p-6 text-center">
                        <Frown className="w-20 h-20 mb-2 text-amber-700" />
                        <p className='font-semibold'>No recipe information at this time,
                            <br />
                            <span className='text-amber-800 underline'>
                                <Link to={'/popular-recipes'}>
                                    check out other recipes
                                </Link>
                            </span>
                        </p>
                    </div>
                </section>
            ) : (
                <section>
                    <h1 className='font-heading text-2xl font-semibold tracking-tight text-amber-800 mb-6'>
                        {recipeList.length} result{recipeList.length === 1 ? '' : 's'} for &ldquo;{slug}&rdquo;
                    </h1>
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                        {recipeList.map((recipe) => (
                            <Link
                                to={`/recipe/${recipe.idMeal}`}
                                key={recipe.idMeal}
                                className='group bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow'
                            >
                                <div className='relative h-44 overflow-hidden'>
                                    <img
                                        src={recipe.strMealThumb}
                                        alt={recipe.strMeal}
                                        loading='lazy'
                                        className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                                    />
                                    <span className='absolute top-3 right-3 bg-amber-700 text-white text-xs font-semibold rounded-full px-2.5 py-1'>
                                        {recipe.strCategory}
                                    </span>
                                </div>
                                <div className='p-4'>
                                    <h3 className='font-semibold group-hover:text-amber-800 transition-colors'>
                                        {recipe.strMeal}
                                    </h3>
                                    <p className='text-sm text-gray-500 mt-1'>{recipe.strArea}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

        </div>
    )
};



