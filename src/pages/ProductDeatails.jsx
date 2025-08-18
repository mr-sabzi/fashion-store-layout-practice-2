import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ProductCaption } from "../component/ui/organism/ProductCaption/ProductCaption";
import ProductsTab from "../component/ui/organism/productstab/ProductsTab";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsDeatails, fetchsmilarProductsDeatails } from "../features/product/productSlice";
import SmilarProduct from "../component/ui/organism/SmilarProooduct/SmilarProduct";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch()
  const { productDeatails, productsmilarDeatails } = useSelector((store) => store.product)


  useEffect(() => {
        if (id) {
      dispatch(fetchProductsDeatails(id));
    }

  }, [id]); 
    useEffect(() => {
    if (productDeatails.category) {
      dispatch(fetchsmilarProductsDeatails(productDeatails.category));
    }
  }, [id ,productDeatails.category]);
  return (
    <div>
      <ProductCaption data={productDeatails} />
      <ProductsTab />
      <SmilarProduct title="پیشنهاد ما " data={productsmilarDeatails?.slice(0, 6) || []} />

    </div>
  );
}
