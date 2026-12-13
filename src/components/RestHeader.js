import { useSelector } from "react-redux";
import {Link} from "react-router";

export default function RestHeader(){


    const counter=useSelector(state=>state?.cartsslice?.count);

    return(
        <div className="container w-[80%] mx-auto py-4 px-8 bg-gray-200 text-5xl flex justify-between itmes-center">
        <div className="text-orange-600 font-bold">
            <p>Swiggy</p>
        </div>
        <div>
            <Link to="/Checkout" >
           <p>Cart {`${counter}`}</p>
           </Link>
        </div>
        </div>
    )
}