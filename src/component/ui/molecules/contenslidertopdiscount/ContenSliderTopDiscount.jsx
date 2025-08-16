import { Link } from "react-router-dom"
import H1 from "../../atom/h1/H1"
import Icon from "../../atom/icon/Icon"
import P from "../../atom/p/P"
import Span from "../../atom/span/Span"

function ContenSliderTopDiscount() {
    return (
        <div className="flex flex-col items-end justify-evenly w-[13%] h-full ml-[20px] p-[10px]">
            <Link tp="/product">
            <Span classname="font-vazir font-normal text-[24px] absolute text-[#000000CC] top-[2%] left-[3%]">بیشتر</Span> 
            </Link>
            <Icon name="percent" />
            <H1 classname="text-right font-bold text-[50px] font-BYagutBold">تخفیفات ویژه</H1>
            <Link to="/product">
                <P classname="font-normal font-vazir text-[#000000CC] text-[24px]" >مشاهده همه</P>
            </Link>
        </div>
    )
}

export default ContenSliderTopDiscount
