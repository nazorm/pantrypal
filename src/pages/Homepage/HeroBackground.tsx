import React from 'react';
// import background1 from '../../assets/bg1.mp4';
import background2 from '../../assets/bg2.mp4';
// import background3 from '../../assets/bg3.mp4';



export const HeroBackground = () => {
    return (
        <>
            <video
                loop
                autoPlay
                muted
                playsInline
                className="fixed top-0 left-0 w-full h-full object-cover -z-10"
            >
                <source src={background2} type="video/mp4" />
            </video>
            <div className="fixed top-0 left-0 w-full h-full object-cover -z-10 bg-black/60" >
                <div className="absolute bottom-[20%] left-[5%] max-w-lg">
                    <h1 className="text-white text-4xl md:text-5xl font-extrabold drop-shadow-lg">
                        Cook. Rinse. Repeat.
                    </h1>
                    <p className="text-white text-lg md:text-xl mt-3 drop-shadow">
                        Turn everyday ingredients into delicious moments<br />
                        Cook with joy, creativity, and what’s already in your pantry.
                    </p>
                </div>
            </div>
        </>

    )
}
