import { useSelector } from "react-redux"

export default function Checkout(){
 
   const items= useSelector(state=>state.cartsslice.items);
    return(
        <div>

        {
            items.map(value=><div key={value.id} className="text-5xl">{value.name}</div>)
        }

        </div>
    )
}