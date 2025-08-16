import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ProductCaption } from "../component/ui/organism/ProductCaption/ProductCaption";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch( `https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);
  return (
    <div>
<ProductCaption data={product}/>
    </div>
  );
}