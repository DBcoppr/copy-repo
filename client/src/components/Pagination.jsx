import React, { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";
import useSearchParamState from "./SearchParam";

const Pagination = ({ info, page }) => {
  const { setSearchParams } = useSearchParamState();

  let pageChange = (data) => {
    setSearchParams("page", data.selected + 1);
  };

  const [width, setWidth] = useState(window.innerWidth);
  const updateDimensions = () => {
    setWidth(window.innerWidth);
  };
  useEffect(() => {
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  return (
    <>
      <ReactPaginate
        className="flex my-4 gap-4 "
        nextLabel="Next"
        forcePage={page === 1 ? 0 : page - 1}
        previousLabel="Prev"
        previousClassName={`btn btn-primary ${page == 1 && "text-gray-500 "}`}
        nextClassName={`btn btn-primary ${
          page == info?.pages && "text-gray-500"
        }`}
        activeClassName="active rounded-sm text-white px-2 bg-[#1B1B1B]"
        marginPagesDisplayed={width < 576 ? 1 : 2}
        pageRangeDisplayed={width < 576 ? 1 : 2}
        pageCount={info?.pages}
        onPageChange={pageChange}
        pageClassName="page-item"
        pageLinkClassName="page-link"
      />
    </>
  );
};

export default Pagination;
