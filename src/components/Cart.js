import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../utils/cartSlice";


const Cart =()=>{
     const cartItems = useSelector((store)=> store.cart.items)
       console.log(cartItems, 'cart items')

    const dispatch = useDispatch();

    const handleItem =()=>{
        dispatch(clearCart())
    }
    return (
        <div className="text-center m-4 p-4">
           {/* <h1> Cart</h1> */}
            <button className="p-2 m-2 rounded-lg bg-black text-white" onClick={handleItem}>Clear Cart</button>
           {cartItems.map((items, index) =>
            <div className="w-6/12 m-auto " key={index}> {items} 
            </div>
           )}

           {cartItems.length === 0 &&
            <h1>Cart is empty. Please add the items</h1>}

        </div>
    )

}

export default Cart;