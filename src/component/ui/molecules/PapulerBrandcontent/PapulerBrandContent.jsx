import H1 from "../../atom/h1/H1"
import Img from "../../atom/img/Img"

function PapulerBrandContent({imgs}) {
    return (
        <div className="flex flex-col justify-center gap-2">
            <H1 classname="font-medium font-vazir text-center text-[#000000E5] text-[40px] ">محبوب ترین برند ها</H1>
            <div className="flex items-center w-full">
                {imgs.map((item)=>(
                    <Img classname="w-1/5" src={item} />
                ))}
            </div>
        </div>
    )
}

export default PapulerBrandContent
