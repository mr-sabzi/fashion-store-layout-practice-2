import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ProductCaption } from "../component/ui/organism/ProductCaption/ProductCaption";
import { api } from "../services/api";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((data) => setProduct(data));
  }, [id]);
  return (
    <div>
      <ProductCaption data={product} />
    </div>
  );
}
