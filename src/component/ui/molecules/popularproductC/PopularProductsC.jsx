import { useRef, useState } from "react";
import Img from "../../atom/img/Img";
import Span from "../../atom/span/Span";
import ColorThief from "colorthief"
export default function PopularProductsC({ data }) {
    const [colors, setColors] = useState({});
    function handleImageLoad(e, index) {
        const img = e.target;
        const colorThief = new ColorThief();
        try {
            const palette = colorThief.getPalette(img, 2);
            setColors((prev) => ({ ...prev, [index]: palette }));
        } catch (err) {
            console.error("ColorThief error:", err);
        }
    }
    return (
        <div className="w-[78.33%] gap-4 flex justify-between">
            {data.map((item, index) => {
                const palette = colors[index];
                const gradient = palette
                    ? `linear-gradient(to right, rgb(${palette[0].join(",")}), rgb(${palette[1].join(",")}))`
                    : "black";
                return (
                    <div key={index} className="w-[150px] text-center overflow-hidden whitespace-nowrap" key={index}>
                        <div className={`w-full h-[150px] rounded-full flex justify-center items-center`} style={{ background: gradient }}>
                            <Img
                                crossOrigin="anonymous"
                                onLoad={(e) => handleImageLoad(e, index)}
                                src={item.thumbnail} />
                        </div>
                        <Span classname={`w-full font-vazir text-black font-normal text-[18px] whitespace-nowrap ${item.title.length > 20 && "animate-scroll"}`}>
                            {item.title}
                        </Span>
                    </div>
                );
            })}
        </div>
    )
}
//?-------------------------------------------------------------------
// import { useState } from "react";
// import Img from "../../atom/img/Img";
// import Span from "../../atom/span/Span";
// import ColorThief from "colorthief";

// export default function PopularProductsC({ data }) {
//     const [colors, setColors] = useState({});

//     function handleImageLoad(e, index) {
//         const img = e.target;
//         const colorThief = new ColorThief();

//         try {
//             // گرفتن پالت ۲ رنگ
//             const palette = colorThief.getPalette(img, 2);
//             // ذخیره رنگ برای هر محصول بر اساس index
//             setColors((prev) => ({ ...prev, [index]: palette }));
//         } catch (err) {
//             console.error("ColorThief error:", err);
//         }
//     }

//     return (
//         <div className="w-[78.33%] gap-4 flex justify-between">
//             {data.map((item, index) => {
//                 const palette = colors[index];
//                 const gradient = palette
//                     ? `linear-gradient(to right, rgb(${palette[0].join(",")}), rgb(${palette[1].join(",")}))`
//                     : "white";

//                 return (
//                     <div className="w-[150px] text-center overflow-hidden whitespace-nowrap"
//                         key={index}>
//                         <div className="w-full h-[150px] rounded-full flex justify-center items-center"
//                             style={{ background: gradient }}>
//                             <Img
//                                 crossOrigin="anonymous"
//                                 onLoad={(e) => handleImageLoad(e, index)}
//                                 src={item.thumbnail} />
//                         </div>
//                         <Span classname={`w-full font-vazir text-black font-normal text-[18px] whitespace-nowrap ${item.title.length > 20 && "animate-scroll"}`}>
//                             {item.title}
//                         </Span>
//                     </div>
//                 );
//             })}
//         </div>
//     );
// }
