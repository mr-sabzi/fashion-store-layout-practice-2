import { useNavigate } from "react-router-dom";
import CartProductf from "../../molecules/cartproduct/CartProductLast";
import { useSelector } from "react-redux";
export default function LatestProducts({title, data}) {
    const { loading, error } = useSelector((store) => store.product);
    const navigate = useNavigate(
        
    )
    if (loading) return <h1>loading...</h1>
    if (error === "Network Error") return navigate('/d')
    if (error === "Request failed with status code 404") return navigate('/f')
    return (
        <div className="flex items-center justify-center w-full">
            <CartProductf data={data} title={title}/>
        </div>
    )
}