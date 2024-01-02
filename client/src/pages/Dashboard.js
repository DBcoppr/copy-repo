import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "../components/Card/Card";
import CardDetail from "../components/Card/CardDetails";
import Dialog from "../components/Dialog";
import Filter from "../components/Filter/Filter";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import useSearchParamState from "../components/SearchParam";

function Dashboard() {
  const { getSearchParams } = useSearchParamState({
    status: "",
    gender: "",
    query: "",
    page: "1",
  });
  const [fetchedData, setFetchedData] = useState({});
  const [loading, setLoading] = useState(true);
  const [character, setCharacter] = useState({});
  const [open, setOpen] = useState(false);
  let { info, results } = fetchedData;
  const page = getSearchParams("page");
  const gender = getSearchParams("gender");
  const status = getSearchParams("status");
  const query = getSearchParams("query");
  let api = `api/character/?page=${page}&query=${query}&status=${status}&gender=${gender}`;

  useEffect(() => {
    setLoading(true);
    (async function () {
      try {
        const response = await axios.get(api);
        setFetchedData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    })();
  }, [api]);

  const handlSelect = async (id) => {
    try {
      const response = await axios.get(`api/character/details/${id}`);
      setCharacter(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <>Loading...</>;
  }

  if (!results || results.length === 0) {
    return <>No results found.</>;
  }
  return (
    <div className=" h-full p-4 flex justify-center items-center flex-col ">
      <Dialog
        open={open}
        onClick={() => {
          setOpen(!open);
        }}
        className="flex justify-center items-center"
      >
        <CardDetail character={character} />
      </Dialog>
      <SearchBar />
      <div className="  w-full md:w-[90%] lg:w-[90%] xl:w-[80%] flex flex-col md:flex-row gap-4 ">
        <Filter />
        <div className="w-full grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 justify-items-center gap-y-2.5 gap-x-2.5">
          {results.map((item) => {
            return (
              <div
                onClick={() => {
                  handlSelect(item.id);
                  setOpen(!open);
                }}
                className="w-full"
              >
                <Card character={item} />
              </div>
            );
          })}
        </div>
      </div>
      <Pagination {...{ info, page }} />
    </div>
  );
}

export default Dashboard;
