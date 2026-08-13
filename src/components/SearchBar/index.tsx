import { Search } from 'lucide-react';
import type { ChangeEventHandler } from 'react';

interface Props {
    value?: string;
    placeholder?: string;
    onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
}
export const SearchBar = ({ value, placeholder, onChange }: Props) => {
    return (
        <div className='w-[180px] md:w-[200px] lg:w-[300px] px-2 bg-gray-100 flex shadow-md rounded-lg flex items-center'>
            <Search color='black'/>
            <input
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className='w-1/2 md:w-3/4 lg:w-full md:w-3/4 text-black p-2 rounded ml-2 placeholder:italic focus:outline-none focus:transparent'
            />




        </div>
    )
}








