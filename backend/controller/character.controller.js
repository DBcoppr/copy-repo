import axios from "axios";
import { errorHandler } from "../utils/error.js";

export const getCharacter = async (req, res, next) => {
  try {
    const { status, page, gender, query } = req.query;
    const apiUrl = `https://rickandmortyapi.com/api/character/?page=${
      page || ""
    }&name=${query || ""}&status=${status || ""}&gender=${gender || ""}`;
    const response = await axios.get(apiUrl);

    if (!response.data || response.data.results.length === 0) {
      return next(errorHandler(404, "Character not found!"));
    }
    res.status(200).json(response.data);
  } catch (error) {
    next(error);
  }
};

export const getCharacterDetails = async (req, res, next) => {
  try {
    const { id } = req.params;
    let api = `https://rickandmortyapi.com/api/character/${parseInt(id)}`;

    const response = await axios.get(api);
    if (!response.data) {
      return next(errorHandler(404, "Character not found!"));
    }
    res.status(200).json(response.data);
  } catch (error) {
    next(error);
  }
};
