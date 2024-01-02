import { Option, Select } from "@material-tailwind/react";
import React from "react";
import useSearchParamState from "../SearchParam";

function Filter({}) {
  const { setSearchParams, getSearchParams } = useSearchParamState();
  let status = getSearchParams("status");
  let gender = getSearchParams("gender");

  return (
    <div className="flex flex-col gap-6 ">
      <Select
        variant="standard"
        label="Select Status"
        onChange={(item) => {
          setSearchParams("status", item);
          setSearchParams("page", 1);
        }}
        value={status}
      >
        <Option value="alive">Alive</Option>
        <Option value="dead">Dead</Option>
        <Option value="unknown">Unknown</Option>
      </Select>
      <Select
        variant="standard"
        label="Select Gender"
        onChange={(item) => {
          setSearchParams("gender", item);
          setSearchParams("page", 1);
        }}
        value={gender}
      >
        <Option value="Female">Female </Option>
        <Option value="Male">Male</Option>
        <Option value="Genderless">Genderless</Option>
        <Option value="Unknown">Unknown</Option>
      </Select>
    </div>
  );
}

export default Filter;
