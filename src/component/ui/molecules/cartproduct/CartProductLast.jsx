import { useDispatch } from "react-redux";
import Button from "../../atom/button/Button";
import H1 from "../../atom/h1/H1";
import Icon from "../../atom/icon/Icon";
import Img from "../../atom/img/Img";
import P from "../../atom/p/P";
import Span from "../../atom/span/Span";
import { addcart } from "../../../../features/shopingcart/cartSlice";
import { Link } from "react-router-dom";
export default function CartProductLast({ data , title}) {
    const dispatch = useDispatch()
    
    return (
        <div className="w-[78.33%] flex flex-col gap-4 ">
            <div className="w-full flex items-center justify-between p-[10px]">
                <Button classname="font-vazir text-[#000000CC] font-normal text-[20px]" >بیشتر</Button>
                <H1 classname="font-vazir text-[34px] text-[#000000E5] font-medium">{title} </H1>
            </div>
            <div className="flex w-full justify-center gap-4">
                {data.map((item, index) => (
                              
                    <div key={index} className="whitespace-nowrap h-[280px] w-[185px] justify-between flex flex-col bg-white rounded-[13px] overflow-hidden shadow-shadow3 p-4">
                      <Link key={item.id} to={`/product/${item.id}`} className="w-[100%] flex flex-col justify-between h-[100%]">
                      <Img classname="h-[170px]" src={item.thumbnail} />
                        <P classname={`whitespace-nowrap ${item.title.length > 20 && "animate-scroll"}`}>{item.title}</P>
                        <div className="flex justify-between">
                            <Span>${item.price}</Span>
                            <Button onclick={() => dispatch(addcart(item))}><Icon name="addcart" /></Button>
                        </div>
                        </Link>  
                    </div>
                ))}
            </div>
        </div>
    )
}