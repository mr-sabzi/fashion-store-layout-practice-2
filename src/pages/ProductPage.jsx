import { useEffect } from "react";
import { fetchProducts } from "../features/product/productSlice";
import { useDispatch } from "react-redux";
import Products from "../component/ui/organism/Products/Products";

export default function ProductPage() {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchProducts())
    }, []);

    return (
        <>
            <Products />
        </>
    )
}