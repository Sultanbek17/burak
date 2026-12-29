import express from "express";
const routerAdmin = express.Router();
import restaurantController from "./controllers/restaurant.controllers";

// Restaurant
routerAdmin.get("/", restaurantController.goHome);
routerAdmin
    .get("/login", restaurantController.getLogin)
    .post("/login", restaurantController.processLogin);
routerAdmin
    .get("/signup", restaurantController.getSignup)
    // restaurantController objectimizdagi processSignup methodiga jonatadi
    .post("/signup", restaurantController.processSignup);

// Product

// User

export default routerAdmin;