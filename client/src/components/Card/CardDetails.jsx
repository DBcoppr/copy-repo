import React, { useEffect, useState } from "react";
import axios from "axios";
import { Spinner } from "@material-tailwind/react";

function CardDetail({ character }) {
  const statusColor = {
    Alive: "bg-green-800",
    Dead: "bg-red-800",
    unknown: "bg-gray-700",
  };

  if (!character || !character.name)
    return (
      <>
        <Spinner className="h-12 w-12" />
      </>
    );
  return (
    <div className="flex bg-mildBlack w-full rounded-md text-white">
      <div className="w-[40%]">
        <img
          src={character.image}
          alt="charimg"
          className="w-full object-cover rounded-l-md h-full"
        />
      </div>

      <div className="flex-grow p-5">
        <h1 className=" font-bold text-xl md:text-2xl 2xl:text-3xl">
          {character.name}
        </h1>
        <div className="flex mb-3 pt-[5px] ">
          <span className="pr-1.5">{character.status}</span>
          <div
            className={`w-2 h-2 rounded-full self-center ${
              statusColor[character.status]
            }`}
          ></div>
          <span className="pl-2">{character.species}</span>
        </div>
        <div className="flex mb-2.5">
          <p className="pr-3 text-gray-500">Origin:</p>
          <h2>{character.origin.name}</h2>
        </div>
        <div className="flex mb-2.5">
          <p className="pr-3 text-gray-500">Gender:</p>
          <h2>{character.gender}</h2>
        </div>
        <div>
          <p className="text-gray-500">Last known location:</p>
          <h2>{character.location.name}</h2>
        </div>
      </div>
    </div>
  );
}

export default CardDetail;
