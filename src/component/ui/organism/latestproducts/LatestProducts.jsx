import { useNavigate } from "react-router-dom";
import CartProductf from "../../molecules/cartproduct/CartProductLast";
import { useSelector } from "react-redux";
import H1 from "../../atom/h1/H1";
import SmilarProduct from "../../molecules/smilarproduct/SmilarProduct";
import CartProductLast from "../../molecules/cartproduct/CartProductLast";
export default function LatestProducts({title, data}) {
    const { loading, error } = useSelector((store) => store.product);
    const navigate = useNavigate(
        
    )
    if (loading) return <H1>loading...</H1>
    if (error) return <H1>{error}</H1>
    return (
        <div className="flex items-center justify-center my-[60px] w-full">
            <CartProductLast title={title} data={data}/>
        </div>
    )
}