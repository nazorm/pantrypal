import  { useEffect, useState} from 'react';
import { SearchBar } from '../SearchBar';
import { Link, useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { useDebounce } from '../../utils/constants';





export const Headernav = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const currentPath = location.pathname;
    const [searchValue, setSearchValue] = useState('');
    const debouncedSearch = useDebounce(searchValue, 1500);

    useEffect(() => {
        if (debouncedSearch) {
            navigate(`/recipe-sublist/${debouncedSearch}`);
            setSearchValue('')
        }
    }, [debouncedSearch, navigate]);




    return (
        <header className='w-[100%] md:w-[80%] bg-white absolute left-[0%] md:left-[10%] bottom-[0] mx-auto h-15 text-white flex items-center justify-around rounded-lg shadow-md px-4'>
            <h3>
                <Link
                    to="/"
                    className="text-[20px] text-black font-bold"
                >
                    PantryPal
                </Link>
            </h3>
            <nav >
                <ul className='flex space-x-4 '>
                    <li className='hover:text-amber-800 italic cursor-pointer text-black font-light'>
                        <Link to={'/'}>
                            Home
                        </Link>
                    </li>
                    <li className='hover:text-amber-800 cursor-pointer text-black font-light'>
                        <Link to={'/popular-recipes'}>
                            Popular🔥
                        </Link>
                    </li>
                    <li className='hover:text-amber-800 cursor-pointer text-black font-light'>
                        <Link to={'/pantry'}>
                            My Pantry
                        </Link>
                    </li>
                    <li className='hover:text-amber-800 cursor-pointer text-black font-light'>
                        <Link to={'/about'}>
                            About
                        </Link>
                    </li>
                </ul>
            </nav>
            {currentPath !== '/' && (<div className='w-[30%] self-center'>
                <SearchBar value={searchValue} placeholder='bouillabaisse...'
                    onChange={(event) => setSearchValue(event.target.value)}
                />
                </div>)
            }

            {currentPath === '/' && (<div className='self-center'>
                <p className='text-black'>
                    <Link to={'/pantry'}>
                        Get Started
                    </Link>
                </p>
            </div>)
            }

        </header>
    )
}