import React from 'react';
import banner from "../../public/Banner.jpg";
function Banner() {
    return (
        <>
            <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row ">
                <div className="w-full order-2 md:order-1 mt-6 md:w-1/2  md:mt-32 ">
                    <div className='space-y-6'>
                        <h1 className="text-4xl font-bold py">Hello, welcomes here to learn something{" "}
                            <span className='text-pink-500'>new everyday!!!</span></h1>

                        <p className='text-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut vitae repellendus alias quidem nam, consectetur porro necessitatibus, eius expedita explicabo dolore debitis quod. Nam voluptatum ipsa asperiores et ad labore.
                        </p>
                        <label className="input validator w-full">
                            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                </g>
                            </svg>
                            <input type="email" placeholder="mail@site.com" required />
                        </label>
                        <div className="validator-hint hidden">Enter valid email address</div>
                    </div>
                    <button className="bg-pink-500 text-white rounded-lg font-bold w-28 h-9 cursor-pointer shadow-lg">Secondary</button>
                </div>
                <div className="w-full  md:w-1/2 order-1 mt-28 px-25">
                    <img src={banner} />
                </div>
            </div>
            
        </>
    );
}

export default Banner;