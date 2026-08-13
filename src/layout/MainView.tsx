import React, { memo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Headernav } from '../components/Headernav';


interface Props {
    children: React.ReactNode;
}

export const MainView = memo((props: Props) => {
    const routePath = useLocation();
    const onTop = () => {
        window.scrollTo(0, 0);
    };
    useEffect(() => {
        onTop();
    }, [routePath]);
    return (
        <section className='w-full min-h-screen overflow-x-hidden'>
            <div className='w-[92%] md:w-[90%] m-auto relative h-[120px] bg-transparent'>
                  <Headernav />
            </div>

            <section className="m-auto p-4 md:p-8">{props.children}</section>
        </section>
    )
});



