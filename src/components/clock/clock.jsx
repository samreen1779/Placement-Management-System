import { useEffect } from "react";

useEffect(()=>{
    const timer = setInterval(()=>{

    },1000);
    return ()=>{
        clearInterval(timer);
    }
})