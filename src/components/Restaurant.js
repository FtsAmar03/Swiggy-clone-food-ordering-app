import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "./Shimmer";

export default function Restaurant(){

    const [RestData,setRestData]=useState([]);


    useEffect(()=>{

        

    async function fetchData(){
        
       const response = await fetch("/api/restaurants");
       if (!response.ok) {
       throw new Error("Failed to fetch restaurants");
        }
        const data = await response.json();
      const cards = data?.data?.cards || [];
      const restaurantCard = cards.find(
                (item) => item?.card?.card?.gridElements?.infoWithStyle?.restaurants
            );
        const restaurants =
                restaurantCard?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
      setRestData(restaurants);

    }
     fetchData();
    },[])

    // console.log(RestData);

    //Shimmer Effect
    if(RestData.length==0)
        return <Shimmer></Shimmer>

    return(
        <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">

            {
                RestData.map((restInfo)=><RestCard key={restInfo.info.id} restInfo={restInfo}></RestCard>)
            }

        </div>
    )
}