import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ProductCaption } from "../component/ui/organism/ProductCaption/ProductCaption";
import { api } from "../services/api";
import ProductTabs from "../component/ui/molecules/ProductTabs/DataProductTabs";
import ProductsTab from "../component/ui/organism/productstab/ProductsTab";
import DataProductTabs from "../component/ui/molecules/ProductTabs/DataProductTabs";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsDeatails } from "../features/product/productSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch =useDispatch()
  const [product, setProduct] = useState();
  const {productDeatails}=useSelector((store)=>store.product)
  console.log(productDeatails);
  
  useEffect(() => {
    dispatch(fetchProductsDeatails(id))
  }, [id]);
  return (
    <div>
      <ProductCaption data={productDeatails.data} />
      <ProductsTab />


    </div>
  );
}
