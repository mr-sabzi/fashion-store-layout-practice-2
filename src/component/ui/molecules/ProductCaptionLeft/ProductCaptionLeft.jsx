import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addcart } from "../../../../features/shopingcart/cartSlice";
import H1 from "../../atom/h1/H1";
import Span from "../../atom/span/Span";
import P from "../../atom/p/P";
import Icon from "../../atom/icon/Icon";
import Button from "../../atom/button/Button";

const Colors = [
  { code: "#041454", name: "آبی مشکی" },
  { code: "#4d040c", name: "قرمز مشکی" },
  { code: "#000000", name: "مشکی" },
  { code: "#525151", name: "نقره ای" },
];
const Sizes = [41, 40, 39, 38];

export const ProductCaptionLeft = ({ data = {} }) => {

  
  const dispatch = useDispatch();

  const [tabcolor, settabcolor] = useState(Colors[0]);
  const [tabsize, settabsize] = useState(Sizes[0]);
  const [count, setcount] = useState(1);

  const handleAddToCart = () => {
    dispatch(
      addcart({
        ...data,
        color: tabcolor,
        qyn: count,

      })
    );
  };

  const rating = Math.round(data?.rating || 4);
  const totalStars = 5;

  return (
    <>
      {data && (
        <div className="w-[40%] h-[100%]">
          <H1 classname="text-[35px] font-bold ">{data.title}</H1>
          <div className="flex justify-between mt-4 w-[31%] items-center">
            <div className="flex mt-1 justify-between w-[68%] ">
              {[...Array(totalStars)].map((_, i) => (
                <Span key={i} classname="text-lg text-yellow-400 ">
                  {i < rating ? (<Icon name="starP"/>) : (<Icon name="starK"/>) }
                </Span>
              ))}
            </div>
            <Span classname=" text-[14px] text-[#000000BF]">
              (از {data.minimumOrderQuantity} نظر)
            </Span>
          </div>

          <P classname="mt-4 text-[40px] font-semibold ">
            {data.price} تومان
          </P>

          <P classname="mt-5 text-[20px]">
            رنگ : <span >{tabcolor.name}</span>
          </P>
          <div className="flex gap-3 mt-3">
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

          <P classname="mt-5  text-[20px]" >
            سایز : <span >{tabsize}</span>
          </P>
          <div className="flex gap-2 mt-3">
            {Sizes.map((item) => (
              <Button
                onclick={() => settabsize(item)}
                classname={`px-4 py-3 border rounded ${
                  tabsize === item
                    ? "bg-yellow-400 text-white "
                    : "bg-white border-black"
                }`}
              >
                {item}
              </Button>
            ))}
          </div>
          <div className="flex items-end gap-4">
            <Button
              onclick={handleAddToCart}
              classname="mt-16 bg-yellow-400  px-6 py-[15px] gap-[10px] rounded font-vazir text-[21px] font-medium hover:bg-yellow-500 text-white flex justify-end w-[40%] items-center"
            >
              افزودن به سبد خرید <Icon name="addcart2" />
            </Button>

            <div className="mt-6 flex items-center h-[60px]  w-[20%] rounded border-[#00000080] border justify-between">
              <Button
                onclick={() => setcount((a) => ( a - 1))}
                disabled={count == 1}
                classname="w-[29%] h-[100%] border-r border-[#00000080]  hover:bg-gray-300"
              >
                –
              </Button>
              <Span classname="text-lg font-bold">{count}</Span>
              <Button
                onclick={() => setcount((a) => a + 1)} 
                  disabled={count == data.stock}
                classname="w-[29%] h-[100%]  border-l border-[#00000080] hover:bg-gray-300"
              >
                +
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
