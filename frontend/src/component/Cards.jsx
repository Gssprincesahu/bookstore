import React from 'react'

function Cards({ item }) {
  return (
    <>

      <div className="mt-4 mx-17 my-3">
        <div className="card bg-base-100 w-92 shadow-xl hover:scale-105 duration-200 ">
          <figure>
            <img
              src={item.image}
              alt="Shoes" />
          </figure>
          <div className="card-body  dark:bg-slate-900 dark:text-white">
            <h2 className="card-title ">
              {item.name}
              <div className="badge badge-secondary ">NEW</div>
            </h2>
            <p>{item.title}</p>
            <div className="card-actions justify-between">
              <div className="badge badge-outline">{item.price}</div>
              <div className="cursor-pointer px-2 py-1 rounded-full border-[2px] badge badge-outline hover:bg-pink-500 hover:text-white p-2 duration-200">Buy Now</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Cards
