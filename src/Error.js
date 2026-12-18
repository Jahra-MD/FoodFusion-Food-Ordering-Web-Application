import { useRouteError } from "react-router-dom";


const Error =() =>{
    const err = useRouteError();
    console.log(err);
    return (
        <div>   OOpss! Something went wrong. {err.data}</div>
    )
}

export default Error;