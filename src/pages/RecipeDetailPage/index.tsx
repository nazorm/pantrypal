import { Frown, Loader, ArrowLeft, PlayCircle, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useGetRecipeById } from '../../services/useRecipeInstruction';
import vegetableImage from '../../assets/vegetable.jpg';
import { extractIngredients, extractInstructions } from '../PopularRecipes/constants';


export const RecipeDetailPage = () => {
    const { id } = useParams();

    const { data, isPending, isError, error } = useGetRecipeById(id);

    if (isPending) {
        return (
            <div className='flex justify-center items-center h-[400px] w-full'>
                <div className='flex items-center text-amber-800'>
                    <Loader className='mr-2 animate-spin' /> Loading...
                </div>
            </div>
        )
    }

    if (isError) {
        console.error(`lookup for meal ${id} failed`, error);
    }

    const recipe = data?.meals && data.meals.length > 0 ? data.meals[0] : null;

    if (recipe === null) {
        return (
            <section className='w-full flex justify-center items-center'>
                <section className='w-3/4 md:h-[700px] items-center flex justify-center'>
                    <div className='flex flex-col items-center justify-center p-6 text-center'>
                        <Frown className='w-20 h-20 mb-2 text-amber-700' />
                        <p className='font-semibold'>
                            {isError
                                ? 'Something went wrong loading this recipe,'
                                : 'No recipe information at this time,'}
                            <br />
                            <span className='text-amber-800 underline'>
                                <Link to={'/popular-recipes'}>
                                    check out other recipes
                                </Link>
                            </span>
                        </p>
                    </div>
                </section>
            </section>
        )
    }

    const ingredients = extractIngredients(recipe);
    const instructions = extractInstructions(recipe);
    const tags = recipe.strTags?.split(',').map((tag) => tag.trim()).filter(Boolean) ?? [];

    return (
        <article className='w-full max-w-6xl mx-auto pb-20'>
            <Link
                to={'/popular-recipes'}
                className='inline-flex items-center gap-1 text-sm text-gray-500 hover:text-amber-800 transition-colors mb-6'
            >
                <ArrowLeft className='w-4 h-4' /> Back to recipes
            </Link>

            {/* hero: image with the title sitting on a dark scrim */}
            <header className='relative rounded-2xl overflow-hidden shadow-lg h-[320px] md:h-[440px]'>
                <img
                    className='absolute inset-0 w-full h-full object-cover'
                    src={recipe.strMealThumb ?? vegetableImage}
                    alt={recipe.strMeal}
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent' />
                <div className='absolute bottom-0 left-0 p-6 md:p-10'>
                    <div className='flex flex-wrap gap-2 mb-3'>
                        <span className='bg-amber-700 text-white text-xs font-semibold uppercase tracking-wide rounded-full px-3 py-1'>
                            {recipe.strCategory}
                        </span>
                        <span className='bg-white/90 text-gray-800 text-xs font-semibold uppercase tracking-wide rounded-full px-3 py-1'>
                            {recipe.strArea}
                        </span>
                    </div>
                    <h1 className='font-display text-white text-4xl md:text-6xl font-semibold drop-shadow-lg'>
                        {recipe.strMeal}
                    </h1>
                </div>
            </header>

            <div className='flex flex-wrap items-center gap-3 mt-6'>
                {recipe.strYoutube && (
                    <a
                        href={recipe.strYoutube}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition-colors'
                    >
                        <PlayCircle className='w-4 h-4' /> Watch the video
                    </a>
                )}
                {recipe.strSource && (
                    <a
                        href={recipe.strSource}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:border-amber-700 hover:text-amber-800 transition-colors'
                    >
                        <ExternalLink className='w-4 h-4' /> Original recipe
                    </a>
                )}
                {tags.map((tag) => (
                    <span key={tag} className='text-sm text-gray-500 italic'>#{tag}</span>
                ))}
            </div>

            {/* ingredients rail + directions, stacked on mobile */}
            <div className='grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 mt-10 items-start'>
                <aside className='bg-white rounded-2xl shadow-sm p-6 lg:sticky lg:top-6'>
                    <h2 className='font-heading text-2xl font-semibold tracking-tight text-amber-800 mb-1'>Ingredients</h2>
                    <p className='text-xs uppercase tracking-widest text-gray-400 mb-5'>
                        {ingredients.length} items
                    </p>
                    <ul className='divide-y divide-gray-100'>
                        {ingredients.map((ingredient, idx) => (
                            <li key={idx} className='flex justify-between gap-4 py-2.5'>
                                <span className='text-gray-800'>{ingredient.name}</span>
                                <span className='text-gray-400 text-sm text-right shrink-0'>
                                    {ingredient.measure}
                                </span>
                            </li>
                        ))}
                    </ul>
                </aside>

                <section>
                    <h2 className='font-heading text-2xl font-semibold tracking-tight text-amber-800 mb-6'>Directions</h2>
                    <ol className='space-y-5'>
                        {instructions.map((step, index) => (
                            <li key={index} className='flex gap-4'>
                                <span className='shrink-0 w-8 h-8 rounded-full bg-amber-700 text-white flex items-center justify-center text-sm font-semibold'>
                                    {index + 1}
                                </span>
                                <p className='text-gray-700 leading-relaxed pt-1'>{step}</p>
                            </li>
                        ))}
                    </ol>
                </section>
            </div>
        </article>
    )
};
