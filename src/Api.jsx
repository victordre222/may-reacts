 import React, {useEffect, useState} from "react";

 function Api() {

{
        let [holdData,setHoldData]=useState("");

        useEffect(() =>{
 
             fetch('https://fakestoreapi.com/products/1')
  .then(response => response.json())
  .then(data => console.log(data));
        }

        )
    }
    return (
        <div className= "h-[220px  ] w-[180px] p-2 bg-blue-600">
            <div className="h-[150px] bg-amber-400 rounded-md p-2">
                <img src={holdData.image} className="h-full w-full" />

            </div>
            <h2 className="bg-emerald-600 font-bold"></h2>
            <span className="text-white"></span>

        </div>
    )   
 }

 export default Api