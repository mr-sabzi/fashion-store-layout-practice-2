import { useEffect } from "react";
import SignUpc from "../component/ui/organism/signupc/SignUpc";

export default function SignUp(){
    useEffect(()=>{
        window.scroll({
            top:130,
            behavior:"smooth"
        })
    },[])
    return(
        <>
            <SignUpc />
        </>
    )
}