import React from "react";
import Img from "../../atom/img/Img";

export default function ProductCaptionRight({ data }) {
  console.log(data);

  return (
    <>
      {data && (
        <div className="w-[40%] h-[100%] flex flex-col justify-between">
          <div className="w-[100%] h-[75%] shadow-shadow3">
            <Img src={data.data.images[0]} classname="w-full h-full border-2 rounded" />
          </div>
          <div className="w-[100%] h-[20%] flex justify-around">
            {data.data.images.map((img) => (
              <div className="w-[20%] h-[100%] border-2 rounded">
                
                <Img src={img} classname="w-[100%] h-[100%] shadow-shadow3"/>{" "}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
