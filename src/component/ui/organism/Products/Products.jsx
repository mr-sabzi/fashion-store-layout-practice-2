

import HeaderProducts from "../../molecules/headerProducts/headerProducts";
import { useSelector } from "react-redux";
import MainProducts from "../../molecules/MainProducts/MainProducts";
import { useState } from "react";
import { Pagination } from "../../molecules/Pagination/Pagination";

export default function Products() {
  const { loading, product, error } = useSelector((state) => state.product);
  const [currentPage, setcurrentPage] = useState(1);
  const [postsPerPage] = useState(20);

  const lastPostIndex = currentPage * postsPerPage;
  const firstPostIndex = lastPostIndex - postsPerPage;

  const PopularProduct = [...product].sort((a, b) => b.rating - a.rating);
  const currentPosts = PopularProduct.slice(firstPostIndex, lastPostIndex);

  if (loading) return <h1>loading...</h1>;
  if (error === "Network Error") return navigate("/d");
  if (error === "Request failed with status code 404") return navigate("/f");

  return (
    <div className="w-full flex flex-col items-center">
      <HeaderProducts />
      <MainProducts data={currentPosts} />
      <Pagination
        totalPosts={PopularProduct.length}
        postsPerPage={postsPerPage}
        setcurrentPage={setcurrentPage}
      />
    </div>
  );
}
