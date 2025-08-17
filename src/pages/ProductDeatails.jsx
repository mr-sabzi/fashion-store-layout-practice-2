import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ProductCaption } from "../component/ui/organism/ProductCaption/ProductCaption";
import { api } from "../services/api";
import ProductTabs from "../component/ui/molecules/ProductTabs/DataProductTabs";
import ProductsTab from "../component/ui/organism/productstab/ProductsTab";
import DataProductTabs from "../component/ui/molecules/ProductTabs/DataProductTabs";
import { fetchProducts, fetchProductsDeatails } from "../features/product/productSlice";
import { useSelector } from "react-redux";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState();
  const {productDeatails}=useSelector((store)=>store.product)
  console.log(productDeatails);
  
  useEffect(() => {
    api.get(`/products/${id}`)
      .then((data) => setProduct(data));
  }, [id]);
  return (
    <div>
      <ProductCaption data={product} />
      <ProductsTab />


    </div>
  );
}
