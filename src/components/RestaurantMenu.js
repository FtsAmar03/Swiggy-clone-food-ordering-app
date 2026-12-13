import { useEffect,useState } from "react";
import { useParams, Link } from "react-router";
import { useDispatch,useSelector } from "react-redux";
import { setMenu } from "../Store/CartSlicer";
import MenuCard from "./MenuCard";


export default function RestaurantMenu(){
    let {id}=useParams();
    console.log(id);
    const dispatch=useDispatch();
    const [selected,setSelected]=useState([]);

    const RestData=useSelector(
        (state)=>state.restaurantsslice.menusById[id] || []
    );

    useEffect(()=>{

        if(RestData.length>0) return;
         async function fetchData(){
        const response = await fetch(`/api/menu?restaurantId=${id}`);
        const data = await response.json();

      const tempData=data?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

      const filterData=tempData.filter((items)=>'title' in items?.card?.card)
      
      dispatch(setMenu({id, menu:filterData}));

    }
     fetchData();
    },[id, RestData.length,dispatch])
   
    console.log(RestData);

    return(
        <div>

            <div className="w-[80%] mx-auto mt-20 mb-20">
                <Link to={`/city/delhi/${id}/search`}>
                <p className="w-full text-center py-4 bg-gray-200 text-2xl">Search for Dishes</p>
                </Link>
            </div>

            <div className="w-[80%] mx-auto mt-20 mb-20">
            <button className={`text-2xl py-2 px-8 mr-4 border rounded-2xl ${selected=='veg'? "bg-green-600" : "bg-gray-300"}`}onClick={()=>setSelected(selected==='veg'?null:'veg')}>Veg</button>
            <button className={`text-2xl py-2 px-4 border rounded-2xl ${selected=='nonveg'? "bg-red-600":"bg-gray-300"} `} onClick={()=>setSelected(selected==='nonveg'?null:'nonveg')}>Non veg</button>
            </div>
        <div className="w-[80%] mx-auto mt-20 ">
            {
                RestData.map((menuItems)=><MenuCard key={menuItems?.card?.card?.title} menuItems={menuItems?.card?.card} foodselected={selected}></MenuCard>)
            }
        </div>
        </div>
    )

}