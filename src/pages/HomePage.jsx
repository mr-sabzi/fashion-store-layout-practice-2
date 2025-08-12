import { useEffect } from "react";
import HeroSection from "../component/ui/organism/herosection/HeroSection";
import LatestProducts from "../component/ui/organism/latestproducts/LatestProducts";
import PopularProducts from "../component/ui/organism/popularproducts/PopularProducts";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/product/productSlice";
export default function HomePage() {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchProducts())
    }, []);
    const store = useSelector((store) => store.shopingcart)
    console.log(store);
    return (
        <>
            <HeroSection />
            <PopularProducts />
            <LatestProducts />
        </>
    )
}