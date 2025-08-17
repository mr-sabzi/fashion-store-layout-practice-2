import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ProductCaption } from "../component/ui/organism/ProductCaption/ProductCaption";
import { api } from "../services/api";
import ProductTabs from "../component/ui/molecules/ProductTabs/ProductTabs";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState();

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((data) => setProduct(data));
  }, [id]);
  return (
    <div>
      <ProductCaption data={product} />

      <ProductTabs data={product}/>

    </div>
  );
}
