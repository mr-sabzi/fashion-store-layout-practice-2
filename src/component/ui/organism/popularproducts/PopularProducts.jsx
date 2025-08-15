import { useSelector } from "react-redux";
import PopularProductsC from "../../molecules/popularproductC/PopularProductsC";
import H1 from "../../atom/h1/H1";
import { useNavigate } from "react-router-dom";
export default function PopularProducts({data}) {
    const { loading, error } = useSelector((state) => state.product)
    const navigate = useNavigate()
    if (loading) return <h1>loading...</h1>
    if (error === "Network Error" ) return navigate('/d')
    if (error === "Request failed with status code 404") return navigate('/f')
    return (
        <div className="flex flex-col items-center w-full gap-10">
            <H1 classname="font-vazir text-[34px] text-[#000000E5] font-normal">محصولات محبوب</H1>

            <PopularProductsC data={data} />

        </div>
    )
}