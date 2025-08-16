import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addcart } from "../../../../features/shopingcart/cartSlice";
import H1 from "../../atom/h1/H1";
import Span from "../../atom/span/Span";
import P from "../../atom/p/P";
import Icon from "../../atom/icon/Icon";

const Colors = [
  { code: "#041454", name: "آبی مشکی" },
  { code: "#4d040c", name: "قرمز مشکی" },
  { code: "#000000", name: "مشکی" },
  { code: "#525151", name: "نقره ای" },
];
const Sizes = [41, 40, 39, 38];

export const ProductCaptionLeft = ({ data }) => {
  const dispatch = useDispatch();

  const [tabcolor, settabcolor] = useState(Colors[0]);
  const [tabsize, settabsize] = useState(Sizes[0]);
    const [count, setcount] = useState(1); 

  const handleAddToCart = () => {
    dispatch(
      addcart({
        ...data.data,
        color: tabcolor,
          qyn: count,  
      })
    );
  };

  const rating = Math.round(data?.data?.rating || 4);
  const totalStars = 5;

  return (
    <>
      {data && (
        <div className="w-[40%] h-[100%]">
          <H1 classname="text-[28px] font-bold">{data.data.title}</H1>

          <Span className="text-gray-500 text-sm">
            (از {data.data.minimumOrderQuantity} نظر)
          </Span>

          <div className="flex mt-1">
            {[...Array(totalStars)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-lg">
                {i < rating ? "★" : "☆"}
              </span>
            ))}
          </div>

          <P classname="mt-5 text-xl font-semibold ">
            {data.data.price} تومان
          </P>

          <P classname="mt-5">
            رنگ کفش: <span className="font-bold">{tabcolor.name}</span>
          </P>
          <div className="mt-2 flex gap-3">
            {Colors.map((item) => (
              <div
                onClick={() => settabcolor(item)}
                className="w-[30px] h-[30px] rounded-full cursor-pointer  flex items-center justify-center relative "
                style={{ backgroundColor: item.code }}
              >
                {tabcolor.code === item.code && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon name="TIK" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <P classname="mt-5">
            سایز کفش: <span className="font-bold">{tabsize}</span>
          </P>
          <div className="mt-2 flex gap-2">
            {Sizes.map((item) => (
              <button
                onClick={() => settabsize(item)}
                className={`px-3 py-1 border rounded ${
                  tabsize === item
                    ? "bg-yellow-400 text-white "
                    : "bg-white border-black"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            onClick={handleAddToCart}
            className="mt-6 bg-yellow-400 px-6 py-2 rounded font-bold hover:bg-yellow-500 text-white flex justify-between w-[40%] items-center"
          >
            افزودن به سبد خرید <Icon name="addcart2" />
          </button>

          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={() => setcount((a) => Math.max(1, a - 1))}
              className="px-3 py-1 border rounded bg-gray-200 hover:bg-gray-300"
            >
              –
            </button>
            <span className="font-bold text-lg">{count}</span>
            <button
              onClick={() => setcount((a) => a + 1)}
              className="px-3 py-1 border rounded bg-gray-200 hover:bg-gray-300"
            >
              +
            </button>
          </div>
        </div>
      )}
    </>
  );
};
