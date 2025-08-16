import React from "react";
import H1 from "../../atom/h1/H1";
import Span from "../../atom/span/Span";
import P from "../../atom/p/P";
const colors = ["yellowc", "yellowc", "yellowc", "yellowc"];
const sizes = [{c:41,color:"yellowc"}, {c:40,color:"yellowc"}, {c:39,color:"yellowc"}, {c:38,color:"yellowc"}];
export const ProductCaptionLeft = ({ data }) => {
  console.log(data);

  return (
    <>
      {data && (
        <div className="w-[40%] h-[100%] bg-red-400 ">
          <H1 classname="text-[50px] ">{data.data.title}</H1>
          <Span>(از {data.data.minimumOrderQuantity} نظر)</Span>
          <Span>star</Span>
          <P classname="mt-[25px]"> {data.data.price} تومان </P>

          <P classname="mt-[25px]">رنگ کفش: زرد طلایی</P>
          <div className="mt-[10px] flex w-[20%] justify-between">
            {colors.map((item) => (
              <div
                className={`bg-${item} w-[25px] h-[25px] rounded-full`}
              ></div>
            ))}
          </div>
          <P>سایز کفش : 40</P>
          <div className="mt-[10px] flex w-[20%] justify-between">
            {sizes.map((item) => (
              <div className={`bg-${item.color} w-[25px] h-[25px] rounded`}>
                {item.c}
              </div>
            ))}
          </div>

          
        </div>
      )}
    </>
  );
};
