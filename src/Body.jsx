import { useState } from "react";

export default function Body(){
  const [count,setCount]= useState(0);
    return(
        <>
        <section className="flex h-150 pl-40 pt-20 md:1/2 w-screen min-h-screen">
          <section>
             <img src="shoes1.jpg" alt=""  className="h-120 w-110 rounded"/>
          </section>
            <section className="ml-30 mt-5 w-90">
                <p className="text-gray-600 font-bold mt-15">SNEAKER COMPANY</p>
              <h1 className="text-4xl font-bold mt-5">Fall Limited Edition Sneakers</h1>
              <p className="mt-10 text-gray-500">These low-profile sneakers are your perfect casual wear
                comparison:Featuring a durable rubber outer scale, they'll
                withstand everything the weather can offer
              </p>
              
              <section className=" flex mt-5 gap-5 items-center font-bold">
                <h3 className=" flex text-3xl font-semibold ">$125.00</h3>
                <p className="text-white bg-black rounded w-10 items-center h-6 justify-center">50%</p>
              </section>

              <p className="text-gray-500 font-bold"><del>$250.00</del></p>

              <section className="flex mt-7 gap-5">
                <section className="flex bg-gray-200 w-60 rounded w-35">
                  <button onClick={()=>setCount(count + 1)} className="text-orange-500 font-bold text-3xl">+</button>
                  <h1 className="ml-10 mt-3 font-bold">{count}</h1>
                  <button onClick={()=>setCount(count - 1)} className="text-orange-500 font-bold text-3xl ml-10">-</button>
                </section>
                <button className="bg-orange-500 rounded h-12 w-200 font-bold">
                  Add to cart
                </button>
              </section>
            </section>
        </section>
          
        </>
    )
}