import { useSelector } from "react-redux"
import H1 from "../../atom/h1/H1"
import TravelC from "../../molecules/travellC/TravelC"

function TravelCategory() {
    const { loading, product, error } = useSelector((store) => store.product)
    if (loading) return <H1>loading ...</H1>
    if (error) return <H1>error</H1>
    return (
        <div className="w-[78.33%] ">
            <H1 classname="font-medium font-vazir text-[48px] text-center m-[10px]">!با اینا سفرت به راهه</H1>
            <div className="flex flex-wrap gap-[12px]">
                {product.slice(0, 8).map((item, index) => (
                    <TravelC {...item} index={index} />
                ))}
            </div>
        </div>
    )
}

export default TravelCategory
