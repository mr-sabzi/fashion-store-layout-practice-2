import HeaderProducts from "../../molecules/headerProducts/headerProducts";
import { useSelector } from "react-redux";
import MainProducts from "../../molecules/MainProducts/MainProducts";
export default function Products() {
    const { loading, product, error } = useSelector((state) => state.product)


    const PopularProduct = [...product].sort((a, b) => b.rating - a.rating)
    if (loading) return <h1>loading...</h1>
    if (error === "Network Error" ) return navigate('/d')
    if (error === "Request failed with status code 404") return navigate('/f')
  return (
    <>
      <div className="w-full flex flex-col items-center">
        <HeaderProducts />
        <MainProducts data={PopularProduct}/>
      </div>
    </>
  );
}
