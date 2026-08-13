import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X, Loader, Frown, ChefHat } from 'lucide-react';
import {
    useGetIngredientList,
    useGetMealsByIngredients,
} from '../../services/useRecipeInstruction';

const STORAGE_KEY = 'pantrypal:pantry';

const readStoredPantry = (): string[] => {
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('could not read the saved pantry', error);
        return [];
    }
};

export const PantryPage = () => {
    const [pantry, setPantry] = useState<string[]>(readStoredPantry);
    const [input, setInput] = useState('');
    const [requireAll, setRequireAll] = useState(false);

    // keep the pantry around between visits — it describes a real kitchen
    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pantry));
        } catch (error) {
            console.error('could not save the pantry', error);
        }
    }, [pantry]);

    const { data: ingredientData } = useGetIngredientList();
    const suggestions = useMemo(
        () => ingredientData?.meals?.map((item) => item.strIngredient) ?? [],
        [ingredientData]
    );

    const { matches, isPending, isError, error } = useGetMealsByIngredients(pantry);

    if (isError) {
        console.error('pantry ingredient lookup failed', error);
    }

    const addIngredient = () => {
        const value = input.trim();
        if (!value) return;
        // case-insensitive dedupe so "Rice" and "rice" don't both land
        const alreadyAdded = pantry.some(
            (item) => item.toLowerCase() === value.toLowerCase()
        );
        if (!alreadyAdded) {
            setPantry([...pantry, value]);
        }
        setInput('');
    };

    const removeIngredient = (ingredient: string) => {
        setPantry(pantry.filter((item) => item !== ingredient));
    };

    const visibleMatches = requireAll
        ? matches.filter((match) => match.matched.length === pantry.length)
        : matches;

    return (
        <div className='w-full max-w-6xl mx-auto pb-20'>
            <header className='mb-8'>
                <h1 className='font-display text-4xl md:text-5xl font-semibold'>
                    What&apos;s in your kitchen?
                </h1>
                <p className='text-gray-500 mt-2'>
                    List what you have on hand and we&apos;ll find something to cook.
                </p>
            </header>

            {/* ingredient entry */}
            <div className='bg-white rounded-2xl shadow-sm p-6'>
                <div className='flex gap-2'>
                    <input
                        type='text'
                        value={input}
                        list='pantry-ingredient-options'
                        onChange={(event) => setInput(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.preventDefault();
                                addIngredient();
                            }
                        }}
                        placeholder='Chicken, rice, tomatoes...'
                        className='flex-1 bg-gray-100 text-black p-3 rounded-lg placeholder:italic focus:outline-none focus:ring-2 focus:ring-amber-700/40'
                    />
                    <datalist id='pantry-ingredient-options'>
                        {suggestions.map((ingredient) => (
                            <option key={ingredient} value={ingredient} />
                        ))}
                    </datalist>
                    <button
                        type='button'
                        onClick={addIngredient}
                        disabled={!input.trim()}
                        className='inline-flex items-center gap-1 bg-amber-700 text-white px-5 rounded-lg hover:bg-amber-800 disabled:opacity-40 disabled:hover:bg-amber-700 transition-colors'
                    >
                        <Plus className='w-4 h-4' /> Add
                    </button>
                </div>

                {pantry.length > 0 && (
                    <div className='flex flex-wrap gap-2 mt-4'>
                        {pantry.map((ingredient) => (
                            <span
                                key={ingredient}
                                className='inline-flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-full pl-3 pr-2 py-1 text-sm'
                            >
                                {ingredient}
                                <button
                                    type='button'
                                    onClick={() => removeIngredient(ingredient)}
                                    aria-label={`Remove ${ingredient}`}
                                    className='hover:text-red-600 transition-colors'
                                >
                                    <X className='w-4 h-4' />
                                </button>
                            </span>
                        ))}
                        <button
                            type='button'
                            onClick={() => setPantry([])}
                            className='text-sm text-gray-400 hover:text-red-600 ml-2 transition-colors'
                        >
                            Clear all
                        </button>
                    </div>
                )}
            </div>

            {/* results */}
            {pantry.length === 0 ? (
                <div className='flex flex-col items-center justify-center text-center py-24 text-gray-400'>
                    <ChefHat className='w-16 h-16 mb-3' />
                    <p>Add an ingredient above to see what you can make.</p>
                </div>
            ) : isPending ? (
                <div className='flex justify-center items-center h-[300px]'>
                    <div className='flex items-center text-amber-800'>
                        <Loader className='mr-2 animate-spin' /> Finding recipes...
                    </div>
                </div>
            ) : (
                <section className='mt-10'>
                    <div className='flex flex-wrap items-center justify-between gap-4 mb-6'>
                        <h2 className='font-heading text-2xl font-semibold tracking-tight text-amber-800'>
                            {visibleMatches.length} recipe{visibleMatches.length === 1 ? '' : 's'} you can make
                        </h2>
                        {pantry.length > 1 && (
                            <label className='flex items-center gap-2 text-sm text-gray-600 cursor-pointer'>
                                <input
                                    type='checkbox'
                                    checked={requireAll}
                                    onChange={(event) => setRequireAll(event.target.checked)}
                                    className='accent-amber-700'
                                />
                                Only recipes using all {pantry.length} ingredients
                            </label>
                        )}
                    </div>

                    {visibleMatches.length === 0 ? (
                        <div className='flex flex-col items-center justify-center text-center p-6 py-20'>
                            <Frown className='w-20 h-20 mb-2 text-amber-700' />
                            <p className='font-semibold'>
                                Nothing matches that combination.
                                <br />
                                <span className='text-gray-500 font-normal'>
                                    Try removing an ingredient
                                    {requireAll && ', or untick the "all ingredients" filter'}.
                                </span>
                            </p>
                        </div>
                    ) : (
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                            {visibleMatches.map(({ meal, matched }) => (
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
                                            {matched.length}/{pantry.length}
                                        </span>
                                    </div>
                                    <div className='p-4'>
                                        <h3 className='font-semibold group-hover:text-amber-800 transition-colors'>
                                            {meal.strMeal}
                                        </h3>
                                        <p className='text-sm text-gray-500 mt-1'>
                                            Uses {matched.join(', ')}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>
            )}
        </div>
    )
};
