import React from "react";

export const Pagination = ({ totalPosts, postsPerPage, setcurrentPage }) => {
  let pages = [];
  for (let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++) {
    pages.push(i);
  }

  return (
    <div className="flex gap-2 mt-5">
      {pages.map((page, index) => (
        <button
          key={index}
          onClick={() => setcurrentPage(page)}
          className="px-3 py-1 border rounded hover:bg-gray-200"
        >
          {page}
        </button>
      ))}
    </div>
  );
};
