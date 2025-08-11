import Icon from "../../atom/icon/Icon";
import Img from "../../atom/img/Img";
import Input from "../../atom/input/Input";
import { useNavigate } from "react-router-dom";
export default function HeroBaner() {
    const navigate = useNavigate()
    return (
        <div className="w-full h-full bg-hero-baner bg-no-repeat bg-contain relative">
            <div className="flex items-center justify-end gap-2 absolute w-[66.319%] h-[130px] bg-white bottom-[-8%] rounded-[10px] left-[15%] shadow-shadow2 p-[40px]">
                <Input onChange={()=>navigate('/searchproduct')} classname="outline-none font-Iraniansans text-[#00000099] font-normal w-full text-right"  placholder="محصول مورد نظر خود را جستجو کنید... " />
                <Icon name="search" />
            </div>
        </div>
    )
}