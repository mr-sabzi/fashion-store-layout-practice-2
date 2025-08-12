import CartProductf from "../../molecules/cartproduct/CartProductLast";
import { useSelector } from "react-redux";
export default function LatestProducts() {
    const { loading, product, error } = useSelector((store) => store.product);
    const PopularProduct = [...product].sort((a, b) => b.id - a.id).slice(0, 6);
    console.log(PopularProduct);
    if (loading) return <h1>loading...</h1>
    if (error === "Network Error") return navigate('/d')
    if (error === "Request failed with status code 404") return navigate('/f')
    return (
        <div className="flex w-full justify-center items-center">
            <CartProductf data={PopularProduct}/>
        </div>
    )
}