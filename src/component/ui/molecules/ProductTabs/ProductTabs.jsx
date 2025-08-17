import { useState } from "react";
import Button from "../../atom/button/Button";
import P from "../../atom/p/P";
import H2 from "../../atom/h2/H2";



export default function ProductTabs({ data }) {
  const [activeHead, setactiveHead] = useState("des");
  console.log(data);
  

  return (
    <>
      {data && (
        <div className="w-full rtl mt-16">
          <div className="flex border-b ">
            <Button
              classname={`px-4 py-2  ${
                activeHead === "des"
                  ? "border-b-2 border-[#F0C400]  text-[#F0C400]"
                  : ""
              }`}
              onclick={() => setactiveHead("des")}
            >
              توضیحات
            </Button>
            <Button
              classname={`px-4 py-2 ${
                activeHead === "items"
                  ? "border-b-2 border-[#F0C400] text-[#F0C400]"
                  : ""
              }`}
              onclick={() => setactiveHead("items")}
            >
              مشخصات
            </Button>
            <Button
              classname={`px-4 py-2 ${
                activeHead === "reviews"
                  ? "border-b-2 border-[#F0C400]  text-[#F0C400]"
                  : ""
              }`}
              onclick={() => setactiveHead("reviews")}
            >
              نظرات
            </Button>
          </div>

          <div className="mt-4">
            {activeHead === "des" && (
              <>
                <H2 classname="font-bold text-[32px]">{data.data.title}</H2>
                <P classname="text-[32px]">{data.data.description}</P>
              </>
            )}
            {activeHead === "items" && <P>a</P>}
            {activeHead === "reviews" && <P>a</P>}
          </div>
        </div>
      )}
    </>
  );
}
