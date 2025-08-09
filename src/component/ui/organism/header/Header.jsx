import { useLocation } from "react-router-dom";
import HeaderC from "../../molecules/headerc/HeaderC";

export default function Header() {
    const location = useLocation()
    console.log(location);
    return (
        <>
            <div className={`w-full h-[75px] bg-goldc1 top-0 ${location.pathname === "/" ? "" : "hidden"}`}>
            </div>
            <div className={`w-full ${location.pathname === "/" ? "h-[100px]" : "h-[149px]"} ${location.pathname === "/login"|| location.pathname === "/signup" ? "hidden" : "flex"} relative flex items-center justify-center ${location.pathname === "/" ? "" : "shadow-boxshadow1"} `}>
                <HeaderC />
            </div>
        </>
    )
}