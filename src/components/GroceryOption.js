import { GrocerGridCard } from "../Utils/Grocery"
import GroceryCard from "./GroceryCard"
export default function GroceryOption(){

    return(
        <div className="mt-20 w-[80%] container mx-auto">
               <h1 className="text-2xl font-bold">Shop Groceries on instamart </h1>
               <div className="w-full flex flex-nowrap overflow-x-auto gap-4 pb-4">
                   {
                      GrocerGridCard.map((foodData)=><GroceryCard key={foodData.id} foodData={foodData}></GroceryCard>)
                   }
               </div>
               </div>
    )
}