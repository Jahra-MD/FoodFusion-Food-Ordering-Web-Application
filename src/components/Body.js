import {RestaurantCard, withPromotedLabel } from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import {Link} from "react-router-dom";

const Body = () =>{
    const [listOfRestaurants, setListOfRestaurants] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    useEffect(() => {
        console.log("useEffect called");
        fetchData();

        return () => {
            console.log("useEffect cleanup");
        }
    },[]);

    const fetchData = async ()=>{
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=16.47568410878292&lng=80.67278578877449&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
        const jsonData = await data.json();
        console.log(jsonData?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setListOfRestaurants(jsonData?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredRestaurants(jsonData?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    }

    if(listOfRestaurants.length === 0){
        return <Shimmer />;
    }

     const RestaurantCardWithPromotedLabel = withPromotedLabel(RestaurantCard);

    return (
        <div className="body"> 
        <div className="filter flex">
            <button className="px-4 py-2 m-4 bg-indigo-400 rounded-lg mouse hover:bg-indigo-600 text-white" 
            onClick={() => {
                const filteredList = listOfRestaurants.filter((restaurant) => restaurant.info.avgRating > 4.0);
                setFilteredRestaurants(filteredList);

            }}>
            Top Rated Restaurants</button>
        </div> 

        <div className="search">
            <input type="text" className="border border-solid border-black m-5" placeholder="Search for restaurants" value= {searchText} onChange={(e) => setSearchText(e.target.value)} />
            <button className="px-4 m-4 bg-green-100 rounded-lg" onClick={() => {
                const filteredList = listOfRestaurants.filter((restaurant) => restaurant.info.name.toLowerCase().includes(searchText.toLowerCase()));
                setFilteredRestaurants(filteredList);
            }}>
                Search
            </button>
        </div>
        <div className="res-container flex flex-wrap">
            {
                filteredRestaurants.map((restaurant) =>(

                    <Link to={`/restaurant/${restaurant.info.id}`} key={restaurant.info.id}>
                        {restaurant.info.avgRating === 4.3
         ? <RestaurantCardWithPromotedLabel resObj = {restaurant} /> : <RestaurantCard resObj = {restaurant} />}
                    </Link>
                ))
            }
          
        </div>
        </div>
    );
}

// let resList = [
//     {   info:{id: 1, cloudinaryImageId: "abcd1234", name: "KFC", cuisines: ["Fast Food"], avgRating: 3.5, costForTwo: "₹500", sla: {deliveryTime: 30}} ,
//         resName: "KFC",
//         cuisine: "Fast Food",
//         rating: 3.5,
//         imageUrl: "https://via.placeholder.com/150"
//     },
//     {   info:{id: 2, cloudinaryImageId: "efgh5678", name: "Burger King", cuisines: ["Fast Food"], avgRating: 4.2, costForTwo: "₹600", sla: {deliveryTime: 35}} ,

//         resName: "Burger King",
//         cuisine: "Fast Food",
//         rating: 4.2,
//         imageUrl: "https://via.placeholder.com/150"
//     },
//     {
//         info: { id: 3, cloudinaryImageId: "ijkl9012", name: "Pizza Hut", cuisines: ["Fast Food"], avgRating: 4.5, costForTwo: "₹700", sla: {deliveryTime: 40} },
//         resName: "Pizza Hut",
//         cuisine: "Fast Food",
//         rating: 4.5,
//         imageUrl: "https://via.placeholder.com/150"
//     }
// ];

export default Body;