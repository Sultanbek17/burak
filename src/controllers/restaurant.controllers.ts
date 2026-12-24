import { Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/Member.service";

const restaurantController: T = {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        res.end("Home page");
    } catch (err) {
        console.log("Error goHome:", err);
    }
};

restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        res.end("Login page");
    } catch (err) {
        console.log("Error Login:", err);
    }
};

restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        res.end("Signup page");
    } catch (err) {
        console.log("Error Signup:", err);
    }
};

export default restaurantController;
