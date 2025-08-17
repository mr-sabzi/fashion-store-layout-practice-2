import Img from "../../atom/img/Img";
import P from "../../atom/p/P";
import Span from "../../atom/span/Span";

export default function FooterC(){
    return(
        <div className="w-full text-white font-vazir ">
            <div className="flex items-center justify-between pr-[5px] p-y[10px]">
                <div className="w-[85%] h-[1px] bg-white1/4 justify-center font-semibold"></div>
                <P classname="  text-[26px] ">درباره <Span classname="text-yellowc">آکو اسپورت</Span></P>
            </div>
            <div className="flex justify-between my-[20px] flex-row-reverse items-center p-[4px] border-b border-white1/4 pb-[40px]">
                <P classname="w-[55%] font-medium text-[20px] text-right justify-start flex items-start">
                    فروشگاه آکو اسپرت افتخار عرضه حضوری و مجازی محصولات متنوع کوهنوردی طبیعت گردی و لوازم آفرود با قیمت بسیار مناسب کیفیت مطلوب و فراهم سازی بستری مطمئن جهت خرید آسان و با رضایت و اطمینان خاطر کامل مشتریان عزیز این مجموعه را در کارنامه خود دارد.
                </P>
                
                <div className="flex gap-4 ml-[20px]">
                    <Img src="src/assets/images/wr.png" />
                    <Img src="src/assets/images/wr2.png" />
                    <Img src="src/assets/images/wr3.png" />
                </div>
                
            </div>
            <P classname="flex items-center justify-center text-right rtl text-[26px] font-vazir font-normal text-whit2/3">تمامی حقوق برای Ako Sport محفوظ است.</P>
        </div>
    )
}