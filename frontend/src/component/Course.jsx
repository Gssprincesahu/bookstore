import React from 'react'
import Cards from './Cards'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from "axios"
export default function course() {

    const [book,setBook] = useState([]);
    useEffect(() => {
        const getBook = async()=>{
            try{
              const res = await axios.get("http://localhost:4000/book");
              console.log(res.data)
              setBook(res.data)
            } catch (error) {
                console.log(error);
            }
        };
        getBook();
    },[]);
    return (
        <>
            <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
                <div className="mt-24 items-center justify-center text-center">
                    <h1 className="text-2xl font-semibold md:text-4xl">
                        We're delighted to have you {" "}
                        <span className='text-pink-500'>Here! :)</span>
                    </h1>
                    <p className='mt-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta iusto doloremque fugit error maiores totam voluptatibus tempore voluptates! Recusandae nobis assumenda ad blanditiis mollitia ex deserunt ullam hic voluptas! Beatae?
                    </p>
                    <Link to="/">
                        <button className='mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>
                            Back
                        </button>
                    </Link>
                </div>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-4">
                    {
                        book.map((item) => (
                            <Cards key={item.id} item={item} />
                        ))
                    }
                </div>
            </div>
        </>
    )
}
