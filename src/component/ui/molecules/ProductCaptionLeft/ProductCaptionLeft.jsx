import React from "react";
import H1 from "../../atom/h1/H1";
import Span from "../../atom/span/Span";
import P from "../../atom/p/P";
const colors =[
  {color:"#ff0000"},
    {color:"blue"},
      {color:"yelow"},
        {color:"green"},
]
export const ProductCaptionLeft = ({ data }) => {
  console.log(data);

  return (
    <>
      {data && (
        <div className="w-[40%] h-[100%] bg-red-400 ">
          <H1 classname="text-[50px] ">{data.data.title}</H1>
          <Span >(از {data.data.minimumOrderQuantity} نظر)</Span><Span>star</Span>
          <P classname="mt-[25px]"> {data.data.price} تومان </P>
          
          <P>رنگ کفش: آبی مشکی</P>
          <div>

              <div className={`bg-[${data.color}] w-[15px] h-[15px]`}></div>

          </div>
        </div>
      )}
    </>
  );
};
