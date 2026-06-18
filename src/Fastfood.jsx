import React, { useEffect, useState } from "react";

function Fastfood(){

    let[placeData,setplaceData]=useState([])
    useEffect(()=>{
                   
             fetch('https://food-backend-3xb1.onrender.com/restaurants')
  .then(response => response.json())
  .then(data => setplaceData(data)); 

    
} ,[] )   
return (
    <div className="h-minscreen w-full bg-black grid grid-cols-3 gap-2.5">
        {
            placeData.length !=0?
            placeData.map((item)=>(
            <div>

         <div className="h-[250px] bg-blue-500 rounded-md">
            <img src={item.image} className="h-full w-full" />

        </div>

        <h1 className="text-3x1 font-bold text-white">{item.name}</h1>
        <h1 className="text-white font-bold mt-[10px] whitespace-nowrap overflow-hidden text-ellipsis text-white">{item.address}</h1>
        <span className="text-white fold-bold">{item.food_types}</span>
        <h1 className="text-white">{item.description}</h1>
        <h1 className="text-white">{item.opening_time}</h1>
        <h1 className="text-white">{item.closing_time}</h1>
        <h1 className="text-white">{item.rating}</h1>


            </div>
            ))
            :
            <p>Loading</p>   
        }
    </div>


)

}

export default Fastfood
