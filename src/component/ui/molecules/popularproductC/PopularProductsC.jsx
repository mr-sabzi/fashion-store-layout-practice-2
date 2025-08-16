import H1 from "../../atom/h1/H1";
import Img from "../../atom/img/Img";
import Span from "../../atom/span/Span";
import { Palette } from "color-thief-react";
export default function PopularProductsC({ data }) {
    return (
        <div className="w-[78.33%] gap-4 flex justify-between" >
            {data.map((item, index) => {
                return (
                    <Palette src={item.thumbnail} crossOrigin="anonymous" format="hex" colorCount={2}>
                        {({ data, loading }) => {
                            if (loading) return <H1>loading ...</H1>
                            const gradient = data ? `linear-gradient(to right ,${data[0]},${data[1]})` : '#000'
                            console.log(gradient);
                            
                            return (
                                <div key={index} className="w-[150px] text-center overflow-hidden whitespace-nowrap">
                                    <div className={`w-full h-[150px] rounded-full flex justify-center items-center`} style={{background:gradient}}>
                                        <Img
                                            crossOrigin="anonymous"
                                            src={item.thumbnail} />
                                    </div>
                                    <Span classname={`w-full font-vazir text-black font-normal text-[18px] whitespace-nowrap ${item.title.length > 20 && "animate-scroll"}`}>
                                        {item.title}
                                    </Span>
                                </div>
                            )
                        }}
                    </Palette>
                );
            })
            }
        </div>
    );
}