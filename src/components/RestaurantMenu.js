import Shimmer from './Shimmer';
import { useParams } from 'react-router-dom';
import useRestaurantMenu from '../utils/useRestaurantMenu';
import MenuCategory from './MenuCategory';
import { useState } from 'react';

const RestaurantMenu = () => {
    const { id } = useParams();
    console.log(id);
    const menu = useRestaurantMenu(1);
    const [showItems, setShowItems] = useState(null);
   if(!menu){
    return <Shimmer />;
   } else {
  return (
    <div className="text-center">
        <h1 className="text-2xl font-bold">Restaurant Menu</h1>
        <p className="text-lg font-semibold">Welcome to our restaurant!</p>
        {menu.ingredients?.map((category, index) => (
          // controlled component
          <MenuCategory data ={category} key={index} showItems={index === showItems ? true : false} setShowItems={()=>setShowItems(index)} />
        ))}
      </div>
  )
}
}

export default RestaurantMenu
