
export const RestaurantCard = ({ resObj }) =>{
    return (
        <div className="m-4 p-4 w-50 bg-gray-100 rounded-lg hover:bg-gray-200 transition duration-300 ease-in-out transform hover:scale-105">
            <img  src={
                    "https://media-assets.swiggy.com/swiggy/image/upload/" +
                    resObj?.info?.cloudinaryImageId
                } width="200" height="150" alt="Restaurant" />
            <h3 className="text-lg font-bold py-4">{resObj?.info?.name}</h3>
            <h4 className="text-md text-gray-600">{resObj?.info?.cuisines?.join(", ")}</h4>
            <h4 className="text-md font-semibold">{resObj?.info?.avgRating} stars</h4>
            <h4 className="text-md">${resObj?.info?.costForTwo}</h4>
            <h4 className="text-md">Delivery in {resObj?.info?.sla?.deliveryTime} minutes</h4>
        </div>
    );
}


// Higher order Componen
// input - restaurantCard
// output - restaurantCard Promoted
const withPromotedLabel = (RestaurantCard) => {
    return (props) =>{
        return (
            <div> 
                <label className='absolute bg-black text-white m-1 p-2 rounded-lg '>Promoted</label>
                <RestaurantCard {...props} />
            </div>
        )

    }
} 

export { withPromotedLabel };