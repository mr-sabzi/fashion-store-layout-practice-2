import React, { useState, useEffect } from "react";
import Img from "../../atom/img/Img";

export default function ProductCaptionRight({ data }) {
  const [image, setImage] = useState(""); 


  useEffect(() => {
    if (data?.data?.images?.length > 0) {
      setImage(data.data.images[0]);
    }
  }, [data]);

  const images = data?.data?.images || [];

  return (
    <div className="w-[40%] h-[100%] flex flex-col justify-between">

      <div className="w-[100%] h-[75%] shadow-shadow3">
        {image && <Img src={image} classname="w-full h-full border-2 rounded" />}
      </div>

   
      <div className="w-[100%] h-[20%] flex justify-around">
        {images.map((img) => (
          <div

            className="w-[20%] h-[100%] border-2 rounded cursor-pointer"
            onClick={() => setImage(img)}
          >
            <Img src={img} classname="w-[100%] h-[100%] shadow-shadow3" />
          </div>
        ))}
      </div>
    </div>
  );
}
