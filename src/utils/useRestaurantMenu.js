import { useEffect, useState } from "react";

const useRestaurantMenu = (restaurantId) => {
    const [resInfo, setresInfo] = useState(null);
        useEffect(() => {
            fetchMenu();
        },[])

    const fetchMenu = async () => {
    try {
        const data = await fetch(
            `https://dummyjson.com/recipes/${restaurantId}`
        );

        const jsonData = await data.json();
        console.log(jsonData);
        setresInfo(jsonData);
    } catch (error) {
        console.error(error);
    }
   };

    return resInfo;
}

export default useRestaurantMenu;