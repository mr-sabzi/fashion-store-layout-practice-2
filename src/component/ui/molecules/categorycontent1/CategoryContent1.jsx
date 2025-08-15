import Button from "../../atom/button/Button";
import Img from "../../atom/img/Img";
import P from "../../atom/p/P";

export default function CategoryContent1({img, text, index}){
    return(
        <div className={`w-[50%] text-white h-[100%] flex rounded-[30px] ${index === 0 && "bg-gradient-to-l from-[#001936] to-[#36485E]"} ${index === 1 && "bg-gradient-to-l from-[#2B4627] to-[#345428D6]"} items-center justify-between p-6`}>
            <div>
                <Img src={img} />
            </div>
            <div className="flex flex-col items-end justify-center h-full text-right">
                <P classname="font-BSinaBold text-[20px]">{text}</P>
                <Button classname="w-[95px] my-5 text-[20px] font-bold bg-[#66666685] rounded-[30px] font-BYekan px-[17px]">مشاهده</Button>
            </div>
        </div>
    )
}