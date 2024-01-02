import React from "react";

function Card({ character }) {
  const statusColor = {
    Alive: "bg-green-800",
    Dead: "bg-red-800",
    unknown: "bg-gray-700",
  };

  if (!character) return <>data didnt exist</>;
  return (
    <div className="flex h-full bg-mildBlack w-full rounded-md text-white">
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
        <div>
          <p className="text-gray-500">Last known location:</p>
          <h2>{character.location.name}</h2>
        </div>
      </div>
    </div>
  );
}

export default Card;
