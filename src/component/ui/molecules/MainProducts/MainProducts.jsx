
import Img from "../../atom/img/Img";
import P from "../../atom/p/P";
import Span from "../../atom/span/Span";


export default function MainProducts({ data }) {
        console.log(data);
        
    return(
        <>
        <div className="w-[80%] mt-5">

                        <div className=" gap-10 w-full grid-cols-5  grid">
                            {data.map((item, index) => (
                                <div type={index} className="h-[280px] w-[223px] justify-between flex flex-col bg-white rounded-[13px] overflow-hidden shadow-shadow3 p-4">
                                    <Img classname="h-[170px]" src={item.thumbnail} />
                                    <P>{item.title}</P>
                                    <div className="flex justify-between">
                                        <Span classname="rtl font-vazir  ">{item.price}تومان</Span>
                                    </div>
                                </div>
                            ))}
                        </div>
        </div>
        </>
    )
}