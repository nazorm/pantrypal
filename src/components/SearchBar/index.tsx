import { Search } from 'lucide-react';
import type { ChangeEventHandler } from 'react';

interface Props {
    value?: string;
    placeholder?: string;
    onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
}
export const SearchBar = ({ value, placeholder, onChange }: Props) => {
    return (
        <div className='w-full px-2 bg-gray-100 flex shadow-md rounded-lg items-center'>
            <Search color='black' className='shrink-0' />
            <input
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className='flex-1 min-w-0 text-black p-2 rounded ml-2 placeholder:italic focus:outline-none focus:transparent'
            />




        </div>
    )
}








