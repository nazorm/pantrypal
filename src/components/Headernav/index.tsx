import { useEffect, useState } from 'react';
import { SearchBar } from '../SearchBar';
import { Link, useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useDebounce } from '../../utils/constants';

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/popular-recipes', label: 'Popular🔥' },
    { to: '/pantry', label: 'My Pantry' },
    { to: '/about', label: 'About' },
];

export const Headernav = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const currentPath = location.pathname;
    const [searchValue, setSearchValue] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const debouncedSearch = useDebounce(searchValue, 1500);

    useEffect(() => {
        if (debouncedSearch) {
            navigate(`/recipe-sublist/${debouncedSearch}`);
            setSearchValue('')
        }
    }, [debouncedSearch, navigate]);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [currentPath]);

    const searchBar = (
        <SearchBar
            value={searchValue}
            placeholder='bouillabaisse...'
            onChange={(event) => setSearchValue(event.target.value)}
        />
    );

    return (
        <header className='w-full md:w-[80%] bg-white absolute left-0 md:left-[10%] bottom-0 mx-auto text-white rounded-lg shadow-md z-20'>
            <div className='flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4 h-15 px-4'>
                <h3>
                    <Link
                        to="/"
                        className="text-[20px] text-black font-bold"
                    >
                        PantryPal
                    </Link>
                </h3>

                <nav className='hidden md:block md:justify-self-center'>
                    <ul className='flex space-x-4'>
                        {navLinks.map((link) => (
                            <li
                                key={link.to}
                                className='hover:text-amber-800 cursor-pointer text-black font-light'
                            >
                                <Link to={link.to}>{link.label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className='hidden md:flex justify-end items-center w-full'>
                    {currentPath === '/' ? (
                        <p className='text-black hover:text-amber-800'>
                            <Link to={'/pantry'}>Get Started</Link>
                        </p>
                    ) : (
                        <div className='w-full max-w-[300px]'>{searchBar}</div>
                    )}
                </div>

                {/* below md the links collapse behind this toggle */}
                <button
                    type='button'
                    onClick={() => setIsMenuOpen((open) => !open)}
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    className='md:hidden text-black p-1'
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* drawer floats below the bar so opening it never resizes the header */}
            {isMenuOpen && (
                <div className='md:hidden absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-md p-4 space-y-4'>
                    {currentPath !== '/' && searchBar}
                    <nav>
                        <ul className='space-y-1'>
                            {navLinks.map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className='block py-2 text-black font-light hover:text-amber-800'
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    {currentPath === '/' && (
                        <Link
                            to={'/pantry'}
                            className='block text-center bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition-colors'
                        >
                            Get Started
                        </Link>
                    )}
                </div>
            )}
        </header>
    )
}
