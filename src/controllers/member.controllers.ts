import { Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/Member.service";
import { LoginInput, Member, MemberInput } from "../libs/types/member";
import Errors from "../libs/Errors";

const memberService = new MemberService();

const memberController: T = {};
memberController.signup = async (req: Request, res: Response) => {
    try {
        console.log("1 - +++ MemberController ishladi +++");

        const input: MemberInput = req.body; // Frontenddan kelayotgan input uchun variable ochib saqlayabmiz
        // console.log("req.body: ", req.body);  // qanday input kelayotganini chiqaramiz

        const result: Member = await memberService.signup(input); // CALL
        // TODO TOKENS

        console.log("6");
        res.json({ member: result });
    } catch (err) {
        console.log("7");
        console.log("Error signup:", err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standart.code).json(Errors.standart);
    }
};

memberController.login = async (req: Request, res: Response) => {
    try {
        console.log("login");
        console.log("req.body: ", req.body);
        const input: LoginInput = req.body,
            // memberService = new MemberService(),
            result = await memberService.login(input);
        // TODO TOKENS

        res.json({ member: result });
    } catch (err) {
        console.log("Error signup:", err);
        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standart.code).json(Errors.standart);
    }
};


export default memberController;
