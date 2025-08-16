import { useSelector } from "react-redux";
import ShoppingCartContent from "../component/ui/organism/shoppingcartcontent/ShoppingCartContent";

export default function ShoppingCart() {


    return (
        <div className="w-full h-[120vh] bg-[#f1f1f1]">
            <ShoppingCartContent />
        </div>
    )
}