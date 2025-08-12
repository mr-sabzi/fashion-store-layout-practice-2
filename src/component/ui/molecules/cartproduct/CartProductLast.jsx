import { useDispatch, useSelector } from "react-redux";
import Button from "../../atom/button/Button";
import H1 from "../../atom/h1/H1";
import Icon from "../../atom/icon/Icon";
import Img from "../../atom/img/Img";
import P from "../../atom/p/P";
import Span from "../../atom/span/Span";
import { addcart } from "../../../../features/shopingcart/cartSlice";
import store from "../../../../app/store";
export default function CartProductLast({ data }) {
    const dispatch = useDispatch()
    // console.log(store);
    
    return (
        <div className="w-[1100px] flex flex-col gap-4 ">
            <div className="w-full flex items-center justify-between p-[10px]">
                <Button classname="font-vazir text-[#000000CC] font-normal text-[20px]" >بیشتر</Button>
                <H1 classname="font-vazir text-[34px] text-[#000000E5] font-medium">محصولات محبوب</H1>
            </div>
            <div className="flex gap-4 w-full">
                {data.map((item, index) => (
                    <div key={index} className="h-[280px] w-[253px] justify-between flex flex-col bg-white rounded-[13px] overflow-hidden shadow-shadow3 p-4">
                        <Img classname="h-[170px]" src={item.thumbnail} />
                        <P>{item.title}</P>
                        <div className="flex justify-between">
                            <Span>${item.price}</Span>
                            <Button onclick={() => dispatch(addcart(item))}><Icon name="addcart" /></Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}