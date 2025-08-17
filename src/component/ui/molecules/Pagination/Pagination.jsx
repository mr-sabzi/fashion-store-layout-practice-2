import React from "react";

export const Pagination = ({ totalPosts, postsPerPage, currentPage, setcurrentPage }) => {
  let pages = [];
  for (let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++) {
    pages.push(i);
  }

  return (
    <div className="flex gap-2 mt-5 mb-8">
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => setcurrentPage(page)}
          className={`px-3 py-1 rounded transition 
            ${currentPage === page 
              ? "bg-[#FFB800] text-white" 
              : "border border-black hover:bg-gray-200"
            }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
};
