import { useState } from "react";
import Button from "../../atom/button/Button";
import P from "../../atom/p/P";
import H2 from "../../atom/h2/H2";
import ProductsTab from "../../organism/productstab/ProductsTab";
import { useActiveTab } from "../../../../context/activetabproductdeatails/ActiveTabProductDeatails";
import { useSelector } from "react-redux";



export default function DataProductTabs() {
  const { activeHead } = useActiveTab()
  console.log(activeHead);
  const { productDeatails } = useSelector((store) => store.product)
  console.log(productDeatails);
  
  return (
    <>
      <div className="w-full rtl">

        {activeHead == "des" && (
          <div className="w-full h-full">
            <H2 classname="font-bold text-[32px]">{productDeatails?.data?.title}</H2>
            <P classname="text-[32px]">{productDeatails?.data?.description}</P>
          </div>
        )}
        {activeHead === "items" && <P>a</P>}
        {activeHead === "reviews" && <P>a</P>}
      </div>
    </>
  );
}
