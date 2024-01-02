import express from "express";
import {
  getCharacter,
  getCharacterDetails,
} from "../controller/character.controller.js";

const router = express.Router();

router.get("/", getCharacter);
router.get("/details/:id", getCharacterDetails);

export default router;
