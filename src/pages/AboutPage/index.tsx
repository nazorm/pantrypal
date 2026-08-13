import { Link } from 'react-router-dom';
import { ChefHat, Globe, Search, ArrowRight } from 'lucide-react';
import vegetableImage from '../../assets/vegetable.jpg';

const features = [
    {
        icon: ChefHat,
        title: 'Cook what you have',
        body: 'List the ingredients sitting in your kitchen and we will show you every recipe you can already make — ranked by how many of them it uses, so nothing goes to waste.',
    },
    {
        icon: Globe,
        title: 'Browse by cuisine',
        body: 'Wander through 15 cuisines, from Jamaican and Chinese to Kenyan and Croatian. Pick a cuisine and every recipe we hold for it is one tap away.',
    },
    {
        icon: Search,
        title: 'Search by name',
        body: 'Know what you are after? Search any dish by name, or start from a letter of the alphabet and see where it takes you.',
    },
];

export const AboutPage = () => {
    return (
        <article className='w-full max-w-6xl mx-auto pb-20'>
            <header className='relative rounded-2xl overflow-hidden shadow-lg h-[280px] md:h-[360px]'>
                <img
                    className='absolute inset-0 w-full h-full object-cover'
                    src={vegetableImage}
                    alt='Fresh vegetables on a counter'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent' />
                <div className='absolute bottom-0 left-0 p-6 md:p-10'>
                    <p className='font-heading text-sm font-semibold uppercase tracking-widest text-amber-200 mb-2'>About</p>
                    <h1 className='font-display text-white text-4xl md:text-6xl font-semibold drop-shadow-lg'>
                        PantryPal
                    </h1>
                </div>
            </header>

            <section className='mt-10 max-w-3xl'>
                <p className='text-xl text-gray-700 leading-relaxed'>
                    Most recipe sites start with the dish and send you to the shop.
                    PantryPal starts with your kitchen. Tell it what you already have,
                    and it finds the meals you can cook tonight, no extra trip, no
                    half-used bag of something wilting in the drawer.
                </p>
            </section>

            <section className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-10'>
                {features.map((feature) => (
                    <div key={feature.title} className='bg-white rounded-2xl shadow-sm p-6'>
                        <feature.icon className='w-8 h-8 text-amber-700 mb-3' />
                        <h2 className='font-semibold text-lg mb-2'>{feature.title}</h2>
                        <p className='text-gray-600 leading-relaxed'>{feature.body}</p>
                    </div>
                ))}
            </section>

            <section className='bg-white rounded-2xl shadow-sm p-6 md:p-8 mt-10'>
                <h2 className='font-heading text-2xl font-semibold tracking-tight text-amber-800 mb-4'>
                    Where the recipes come from
                </h2>
                <div className='max-w-3xl space-y-4 text-gray-700 leading-relaxed'>
                    <p>
                        Every recipe, photo and ingredient list on PantryPal comes from{' '}
                        <a
                            href='https://www.themealdb.com/'
                            target='_blank'
                            rel='noopener noreferrer'
                            className='text-amber-800 underline hover:text-amber-900'
                        >
                            TheMealDB
                        </a>
                        , an open, community-maintained recipe database.
                    </p>
                    {/* <p>
                        It is worth being upfront about the size of it: the free tier we
                        run on holds a few hundred recipes across 15 cuisines. That is
                        plenty for a weeknight, but you will find gaps — if a dish you
                        love is missing, it is missing from the database rather than
                        hidden somewhere in the app.
                    </p> */}
                </div>
            </section>

            <section className='mt-10 flex flex-col items-start gap-4'>
                <h2 className='font-display text-3xl font-semibold'>
                    Hungry yet?
                </h2>
                <Link
                    to='/pantry'
                    className='group inline-flex items-center gap-2 bg-amber-700 text-white px-6 py-3 rounded-lg hover:bg-amber-800 transition-colors'
                >
                    Start with what you have
                    <ArrowRight className='w-4 h-4 transition-transform group-hover:translate-x-1' />
                </Link>
            </section>
        </article>
    )
}
