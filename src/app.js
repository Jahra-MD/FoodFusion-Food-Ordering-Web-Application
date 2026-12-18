import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import "../index.css";
import About from "./About";
import Contact from "./Contact";
import Error from "./Error";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
// import RestaurantMenu from "./components/RestaurantMenu";
import React, {lazy, Suspense} from "react";
import UserContext from "./utils/UserContext";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Cart from "./components/Cart";
const AppLayout = () =>{
    return (
        <Provider store={appStore}>
          <UserContext.Provider value={{ loggedInUser: "Jahra" }}>
        <div className="app">
            <Header />
            <Outlet />
        </div>
          </UserContext.Provider>
        </Provider>
    );
}

const RestaurantMenu = lazy(() => import("./components/RestaurantMenu"));

const appRouter = createBrowserRouter([
    {  path: "/", element: <AppLayout />, 

        children: [
            {path: "/", element: <Body /> },
            { path: "/about", element: <About /> },
            { path: "/contact", element: <Contact /> },
            { path: "/cart", element: <Cart /> },
            { path: 'restaurant/:resId', element: <Suspense fallback="Loading..."><RestaurantMenu /></Suspense> }
        ],
        errorElement: <Error /> }
])

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);