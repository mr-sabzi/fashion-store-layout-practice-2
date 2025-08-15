import Img from "../../atom/img/Img";
import Span from "../../atom/span/Span";

export default function PopularProductsC({ data }) {
    console.log(data);

    return (
        <div className="w-[78.33%] gap-4 flex justify-between">
            {data.map((item, index) => (
                <div className="w-[150px] text-center overflow-hidden whitespace-nowrap" key={index}>
                    <div className={`w-full h-[150px] rounded-full flex justify-center items-center bg-white ${index === 0 && "bg-gradient-to-r from-[#b5cb5d] to-[#7f6439]"} ${index === 1 && "bg-gradient-to-r from-[#c5c3c3] to-[#c10404]"} ${index === 2 && "bg-gradient-to-r from-[#c0c1be] to-[#b5992a]"} ${index === 3 && "bg-gradient-to-r from-[#abb0a6] to-[#8f482f]"} ${index === 4 && "bg-gradient-to-r from-[#a09287] to-[#3e3e3e]"} ${index === 5 && "bg-gradient-to-r from-[#d8766e] to-[#191617]"}`}>
                        <Img src={item.thumbnail} />
                    </div>
                    <Span classname={`w-full font-vazir text-black font-normal text-[18px] whitespace-nowrap ${item.title.length > 20 && "animate-scroll"}`}>{item.title}</Span>
                </div>

            ))}
        </div>
    )
}