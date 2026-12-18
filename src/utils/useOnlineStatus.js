import { useState, useEffect } from "react";

const useOnlineStatus = () =>{
    //check if the user is online or offline
    const [onlineStatus,setOnlineStatus] = useState(true)
    useEffect(()=>{
        window.addEventListener("online", ()=>{
            setOnlineStatus(true);
        });
        window.addEventListener("offline", ()=>{
            setOnlineStatus(false);
        });

    },[])

    return onlineStatus;

}

export default useOnlineStatus;