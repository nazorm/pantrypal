import { useEffect, useState } from 'react';
import { Check, XCircleIcon } from 'lucide-react';
import { useDebounce } from '../../utils/constants';


export const RecipeIngredientPage = () => {
    const [input, setInput] = useState('');
    const [isCheckVisible, setIsCheckVisible] = useState(false);
    const debouncedInput = useDebounce(input, 500);
    const [ingredientList, setIngredientList] = useState<string[] | []>([])

    useEffect(() => {
        if (debouncedInput) {
            setIsCheckVisible(true)
        }
    }, [debouncedInput]);

    const handleAddIngredient = () => {
        if (ingredientList.includes(debouncedInput)) {
            return
        } else {
            const newList = [...ingredientList, debouncedInput];
            setIngredientList(newList);
            setInput('')
            setIsCheckVisible(false)
        }

    }

    const handleDelete = (ingredient: string) => {
        const newList = ingredientList.filter((data) => data !== ingredient);
        setIngredientList(newList);
    }
    return (
        <section className='w-full border flex justify-center items-center'>
            <section className='w-3/4 my-8 '>
                <div className='w-full'>
                    <div className='w-[3/4] px-2 bg-gray-100 flex shadow-md rounded-lg flex items-center'>
                        <input
                            type="text"
                            value={input}
                            
                            onChange={(event) => { setInput(event.target.value) }}
                            placeholder={'Enter Ingredients...'}
                            className='w-1/2 md:w-3/4 lg:w-full md:w-3/4 text-black p-2 rounded placeholder:italic focus:outline-none focus:transparent'
                        />
                        {isCheckVisible && (
                            <Check color='black' onClick={handleAddIngredient} />
                        )}

                    </div>

                    {ingredientList.length > 0 && (
                        <div className=''>
                            <ul className="text-start text-lg mt-8 shadow-md p-4 rounded-lg">
                                {ingredientList.map((ingredient) => (
                                    <li key={ingredient} className='flex justify-between'>
                                        {ingredient}
                                        <XCircleIcon color='red' onClick={() => handleDelete(ingredient)} />
                                    </li>

                                ))}
                            </ul>
                        </div>
                    )}

                </div>
            </section>
        </section>
    )
}