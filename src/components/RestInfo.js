
import {addItems,IncrementItems,DecrementItems} from "../Store/CartSlicer";
import { useDispatch, useSelector } from "react-redux";

export default function RestInfo({restData}){

   
    
    const dispatch=useDispatch();
    const items=useSelector(state=>state.cartsslice.items);

    const element=items.find(item=>item.id===restData.id);

    const count = element? element.quantity:0;

    function handleAdditem(){

        dispatch(addItems(restData));
    }

    function handleIncrementItems(){
        
        dispatch(IncrementItems(restData));
    }

    function handleDecrementItems(){

        dispatch(DecrementItems(restData));
    }

    return(
        <>
          <div className="w-full flex justify-between mb-2 pb-2">
            <div className="w-[70%]">
                <p className="text-2xl text-gray-700 font-semibold mb-1">{restData?.name}</p>
                <p className="text-xl">{"₹"+ ("defaultPrice" in restData? restData?.defaultPrice/100:restData?.price/100)}</p>
                <span className="text-green-700">{restData?.ratings?.aggregatedRating?.rating}</span>
                <span>{"("+restData?.ratings?.aggregatedRating?.ratingCountV2+")"}</span>
                <p>
                    {restData?.description}
                </p>
            </div>
            <div className="w-[20%] relative h-42">
                <img className="w-60 h-36 object-cover rounded-3xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restData?.imageId}></img>
                {
                    count===0?(<button className="text-2xl absolute bottom-1 left-20 rounded-xl text-green-600 px-6 py-2 shadow-md border-white  bg-white" onClick={()=>handleAdditem()}>ADD</button>):(<div className="flex gap-2 text-2xl text-green-600 px-6 py-2 shadow-md border-white  bg-white absolute bottom-1 left-20">
                        <button onClick={()=>handleDecrementItems()}>-</button>
                        <span>{count}</span>
                        <button onClick={()=>handleIncrementItems()}>+</button>
                    </div>)
                }
                
            </div>

          </div>
          <hr className="mb-6 mt-2"></hr>
          </>
    )
}