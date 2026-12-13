

export default function GroceryCard({foodData}){

    return(
        <div className="flex flex-col shrink-0 w-40">
        <a href={foodData?.action?.link}>
        <img className="w-full h-40 object-contain" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+foodData?.imageId}/> 
        <h2>{foodData?.action?.text}</h2>
        </a>
        </div>
    )
}