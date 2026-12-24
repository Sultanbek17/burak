import { Request, Response } from "express";
import { T } from "../libs/types/common";

const memberController: T = {};
memberController.goHome = (req: Request, res: Response) => {
    try {
        res.end("Home page");
    } catch (err) {
        console.log("Error goHome:", err);
    }
};

memberController.getLogin = (req: Request, res: Response) => {
    try {
        res.end("Login page");
    } catch (err) {
        console.log("Error Login:", err);
    }
};

memberController.getSignup = (req: Request, res: Response) => {
    try {
        res.end("Signup page");
    } catch (err) {
        console.log("Error Signup:", err);
    }
};

export default memberController;
