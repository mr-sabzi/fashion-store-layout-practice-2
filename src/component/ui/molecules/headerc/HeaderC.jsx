import { Link } from "react-router-dom";
import Icon from "../../atom/icon/Icon";
import Ul from "../../atom/ul/Ul";
import Li from "../../atom/li/Li";
import Span from "../../atom/span/Span";
import Button from "../../atom/button/Button"
import { useSelector } from "react-redux";
export default function HeaderC() {
    const store= useSelector((store)=>store.shopingcart.cart).length
    return (
        <div className="w-[90%] flex justify-between flex-row-reverse">
            <div className="flex items-center gap-[55px]">
                <Ul classname="flex flex-row-reverse gap-[30px] font-vazir text-[20px]">
                    <Link to="/"><Li>صفحه اصلی</Li></Link>
                    <Link to="/product"><Li>محصولات</Li></Link>
                    <Link to="/"><Li>فروش ویژه</Li></Link>
                    <Link to="/"><Li>درباره ما</Li></Link>
                </Ul>
                <Icon name="logo" />
            </div>
            <div className="flex items-center gap-[20px]">


                <Link to="/shoppingcart">
                    <div className="relative">
                        <Icon name="cart" />
                        <Span classname="px-[8px] bg-yellowc rounded-full absolute top-[-10px] right-[-10px]">{store}</Span>
                    </div>
                </Link>
                <div>
                    <Link to="/signup">
                        <Button classname="w-[212px] flex gap-[5px] font-semiboldtext-black justify-center border border-yellowc rounded-[10px] p-[10px]">
                            <Span classname="font-vazir text-[18px]">ورود / ثبت نام</Span>
                            <Icon name="login" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}