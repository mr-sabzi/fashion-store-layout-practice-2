import { useEffect } from "react";
import HeroSection from "../component/ui/organism/herosection/HeroSection";
import LatestProducts from "../component/ui/organism/latestproducts/LatestProducts";
import PopularProducts from "../component/ui/organism/popularproducts/PopularProducts";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/product/productSlice";
import Category1 from "../component/ui/organism/category1/Category1";
import SliderTopDiscount from "../component/ui/organism/slidertopdiscount/SliderTopDiscount";
import TravelCategory from "../component/ui/organism/Travelcategory/TravelCategory";
import Category2 from "../component/ui/organism/category2/Category2";
import PapulerBrand from "../component/ui/organism/papulerbrand/PapulerBrand";
import Icon from "../component/ui/atom/icon/Icon";
export default function HomePage() {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchProducts())
    }, []);
    const { product } = useSelector((store) => store.product);
    const LastestProduct = [...product].sort((a, b) => b.id - a.id).slice(0, 6);

    const PopularProduct = [...product].sort((a, b) => b.rating - a.rating).slice(0, 6)
    const ourSuggestion = [...product].sort((a, b) => b.stock - a.stock).slice(0, 6)
    return (
        <div className="flex items-center flex-col gap-[80px]">
            <HeroSection />
            <PopularProducts data={PopularProduct} />
            <LatestProducts title="جدیدترین محصولات" data={LastestProduct} />
            <Category1 />
            <SliderTopDiscount />
            <TravelCategory />
            <LatestProducts title="پرفروش ترین محصولات " data={PopularProduct} />
            <Category2 />
            <LatestProducts title="پیشنهاد ما " data={ourSuggestion} />
            <PapulerBrand />

        </div>
    )
}