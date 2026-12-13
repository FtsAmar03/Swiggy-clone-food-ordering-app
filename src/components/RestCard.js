import {Link} from "react-router";

export default function RestCard({restInfo}){


    return (
      <Link to={"/city/delhi/"+restInfo?.info?.id}>
        <div className="max-w-70 mb-2 transform duration-200 transition hover:scale-95" >
        <img className="w-70 h-45 object-cover rounded-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+restInfo.info.cloudinaryImageId}></img>
        <div className="w-[95%] mx-auto mt">
        <div className="font-bold text-xl">{restInfo?.info?.name}</div>
        <div className="flex items-center gap-2">
         <span className="flex items-center justify-center w-5 h-5 rounded-full bg-green-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="white"
              className="w-3 h-3"
              aria-hidden="true"
            >
              <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.15 1 5.85L10 14.9l-5.25 2.8 1-5.85L1.5 7.7l5.9-.9L10 1.5z" />
            </svg>
          </span>
        <span className="text-lg  font-bold">{restInfo?.info?.avgRating}</span>
        
        <span className="text-lg ">{restInfo?.info?.sla?.slaString}</span>
        </div>

        <div className="text-gray-600 text-xl mt-1 overflow-hidden h-7" >{restInfo?.info?.cuisines.join(" ")}</div>
        </div>

        </div>
        </Link>
    )
}