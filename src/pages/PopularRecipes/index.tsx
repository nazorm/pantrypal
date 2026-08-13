import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader, Frown } from 'lucide-react';
import { cuisineAreas } from './constants';
import { useGetMealsByArea } from '../../services/useRecipeInstruction';

export const PopularRecipes = () => {
    const [area, setArea] = useState(cuisineAreas[0]);

    const alphabet = Array.from({ length: 26 }, (_, i) =>
        String.fromCharCode(97 + i) // 97 = 'a'
    );

    const { data, isPending, isError, error } = useGetMealsByArea(area);

    if (isError) {
        console.error(`could not load ${area} recipes`, error);
    }

    const meals = data?.meals ?? [];

    return (
        <div className='w-full max-w-6xl mx-auto pb-20'>
            <header className='mb-8'>
                <h1 className='font-display text-4xl md:text-5xl font-semibold'>
                    Popular Recipes
                </h1>
                <p className='text-gray-500 mt-2'>
                    Pick a cuisine, or jump in at any letter of the alphabet.
                </p>
            </header>
         {/* keeps the name-search browse path available */}
            <section className='bg-white rounded-2xl shadow-sm p-6 mb-10'>
                <h2 className='text-xs uppercase tracking-widest text-gray-400 mb-4'>
                    Browse by letter
                </h2>
                <div className='flex flex-wrap gap-2'>
                    {alphabet.map((letter) => (
                        <Link
                            key={letter}
                            to={`/recipe-sublist/${letter}`}
                            className='w-9 h-9 flex items-center justify-center bg-amber-50 text-amber-900 border border-amber-200 rounded-full text-sm font-semibold hover:bg-amber-700 hover:text-white hover:border-amber-700 transition-colors'
                        >
                            {letter.toUpperCase()}
                        </Link>
                    ))}
                </div>
            </section>

            {/* cuisine picker */}
            <section className='bg-white rounded-2xl shadow-sm p-6'>
                <h2 className='text-xs uppercase tracking-widest text-gray-400 mb-4'>
                    Browse by cuisine
                </h2>
                <div className='flex flex-wrap gap-2'>
                    {cuisineAreas.map((cuisine) => (
                        <button
                            key={cuisine}
                            type='button'
                            onClick={() => setArea(cuisine)}
                            className={`rounded-full px-4 py-1.5 text-sm font-semibold border transition-colors ${
                                cuisine === area
                                    ? 'bg-amber-700 text-white border-amber-700'
                                    : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
                            }`}
                        >
                            {cuisine}
                        </button>
                    ))}
                </div>
            </section>

           

            {/* meals for the selected cuisine */}
            {isPending ? (
                <div className='flex justify-center items-center h-[300px]'>
                    <div className='flex items-center text-amber-800'>
                        <Loader className='mr-2 animate-spin' /> Loading {area} recipes...
                    </div>
                </div>
            ) : meals.length === 0 ? (
                <div className='flex flex-col items-center justify-center text-center p-6 py-20'>
                    <Frown className='w-20 h-20 mb-2 text-amber-700' />
                    <p className='font-semibold'>
                        {isError
                            ? `Something went wrong loading ${area} recipes.`
                            : `No ${area} recipes right now.`}
                        <br />
                        <span className='text-gray-500 font-normal'>
                            Try another cuisine above.
                        </span>
                    </p>
                </div>
            ) : (
                <section className='mt-10'>
                    <h2 className='font-heading text-2xl font-semibold tracking-tight text-amber-800 mb-6'>
                        {meals.length} {area} recipe{meals.length === 1 ? '' : 's'}
                    </h2>
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                        {meals.map((meal) => (
                            <Link
                                key={meal.idMeal}
                                to={`/recipe/${meal.idMeal}`}
                                className='group bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow'
                            >
                                <div className='relative h-44 overflow-hidden'>
                                    <img
                                        src={meal.strMealThumb}
                                        alt={meal.strMeal}
                                        loading='lazy'
                                        className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                                    />
                                    <span className='absolute top-3 right-3 bg-amber-700 text-white text-xs font-semibold rounded-full px-2.5 py-1'>
                                        {area}
                                    </span>
                                </div>
                                <div className='p-4'>
                                    <h3 className='font-semibold group-hover:text-amber-800 transition-colors'>
                                        {meal.strMeal}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

   
          
        </div>
    )
}
