import React from "react";
import { useActiveTab } from "../../../../context/activetabproductdeatails/ActiveTabProductDeatails";
import Button from "../../atom/button/Button";
const btnstabs = [
  { typetabs: "des", text: "توضیحات" },
  { typetabs: "items", text: "مشخصات " },
  { typetabs: "rewies", text: "نظرات" },
];
function BtnActiveTab() {
  const { activeHead, setactiveHead } = useActiveTab();
  console.log(activeHead);
  return (
    <div className="border-b ">
      <div className="flex  justify-between w-[38%]">
        {btnstabs.map((item) => (
          <Button
            classname={` py-2  text-[28px] font-bold ${
              activeHead === item.typetabs
                ? "border-b-2 border-[#F0C400]  text-[#F0C400]"
                : ""
            }`}
            onclick={() => setactiveHead(item.typetabs)}
          >
            {item.text}
          </Button>
        ))}
      </div>
    </div>
  );
}

export default BtnActiveTab;
