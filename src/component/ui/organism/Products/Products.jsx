import HeaderProducts from "../../molecules/headerProducts/headerProducts";
import { useSelector } from "react-redux";
import MainProducts from "../../molecules/MainProducts/MainProducts";
import { useState } from "react";
import { Pagination } from "../../molecules/Pagination/Pagination";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const navigate = useNavigate();
  const { loading, product, error } = useSelector((state) => state.product);

  const [currentPage, setcurrentPage] = useState(1);
  const [postsPerPage] = useState(20);
  const [activ, setactiv] = useState("جدیدترین");

  const lastPostIndex = currentPage * postsPerPage;
  const firstPostIndex = lastPostIndex - postsPerPage;

  const sort = [...product].sort((a, b) => {
    switch (activ) {
      case "جدیدترین":
        return new Date(b.meta.createdAt) - new Date(a.meta.createdAt);

      case "پربازدیدترین":
        return b.rating - a.rating;

      case "ارزان ترین":
        return a.price - b.price;

      case "گران ترین":
        return b.price - a.price;

      case "پرفروش ترین":
        return a.stock - b.stock;

      default:
        return 0;
    }
  });

  const currentPosts = sort.slice(firstPostIndex, lastPostIndex);

  if (loading) return <h1>loading...</h1>;
  if (error === "Network Error") return navigate("/d");
  if (error === "Request failed with status code 404") return navigate("/f");

  return (
    <div className="w-full flex flex-col items-center">
      <HeaderProducts setactiv={setactiv} activ={activ} />
      <MainProducts data={currentPosts} />
      <Pagination
        totalPosts={sort.length}
        postsPerPage={postsPerPage}
          currentPage={currentPage}
        setcurrentPage={setcurrentPage}
      />
    </div>
  );
}
