import {useState, useContext} from "react";
import {Link} from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

const Header = () =>{
  const [isLogin, setIsLogin] = useState('Login');
       const isOnline = useOnlineStatus();

       const data = useContext(UserContext);
      //  console.log(data, 'context data');
      
       const cartItems = useSelector((store)=> store.cart.items)
      //  console.log(cartItems, 'cart items')

    return (
        <div className="flex justify-between shadow-lg">
          <div className="header__logo">
                   <img className="w-24 h-24" src="https://as2.ftcdn.net/v2/jpg/22/53/89/05/1000_F_2253890546_yZqCX5h8J9bUp1d3YP26vraSl5nvDTYV.jpg"/>
          </div>
          <div className="flex align-items-center">
            <ul className="flex p-4 m-4">
              <li className="px-4">Online Status: {isOnline ? "✅" : "🔴"}</li>
              <li className="px-4"><Link to="/">Home</Link></li>
              <li className="px-4"><Link to="/about">About</Link></li>
              <li className="px-4"><Link to="/contact">Contact</Link></li>
              <li className="px-4"><Link to="/cart">Cart ({cartItems.length} items)</Link></li>
              <button className="px-4" onClick={() => setIsLogin(isLogin === 'Login' ? 'Logout' : 'Login')}>
                {isLogin}
              </button>
            </ul>
          </div>
        </div>
    );
}

export default Header;