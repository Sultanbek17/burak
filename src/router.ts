import express from "express";
const router = express.Router();
import memberController from "./controllers/member.controllers";

// REACT
// memberController objectimizdagi login methodiga jonatadi
router.post("/login", memberController.login);
router.post("/signup", memberController.signup);

export default router; 