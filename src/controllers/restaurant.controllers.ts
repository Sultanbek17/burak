import { Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/Member.service";
import { LoginInput, MemberInput } from "../libs/types/member";
import { MemberType } from "../libs/enums/member.enum";

const restaurantController: T = {};
// DEFINE of goHOME page
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log("goHome");
        res.render("home");  // goes to views -> home.ejs
        // send | json | redirect | end | render
    } catch (err) {
        console.log("Error goHome:", err);
    }
};

restaurantController.getLogin = (req: Request, res: Response) => {
    try {
        console.log("getLogin");
        res.render("login");  // goes to views -> login.ejs
    } catch (err) {
        console.log("Error Login:", err);
    }
};

restaurantController.getSignup = (req: Request, res: Response) => {
    try {
        console.log("getSignup");
        res.render("signup");  // goes to views -> signup.ejs
    } catch (err) {
        console.log("Error Signup:", err);
    }
};

// DEFINE
restaurantController.processSignup = async (req: Request, res: Response) => {
    // agar biz bu yerda TRY va CATCH ni ishlatmasak, error sodir bolgan paytta backend buzilib ketadi
    // error sodir bolganda ham TRY bizga backendni run qilib beradi
    // yani TRY serverimizni toxtatib qoymaydi
    // shunda buzilib ketganda qanday buziladi? error bilan blok bolib qoladimi?
    try {
        console.log("1 - +++ MemberController ishladi +++");

        const newMember: MemberInput = req.body; // Frontenddan kelayotgan input uchun variable ochib saqlayabmiz
        console.log("req.body: ", req.body);  // qanday input kelayotganini chiqaramiz
        newMember.memberType = MemberType.RESTAURANT; // hozir signup Adminkada bolgani uchun RESTAURANT deb belgilaymiz

        console.log("2 - Modelga kirish");
        // endi Modelga kirish
        // MemberService modeldan yangi object hozil qilyabmiz
        const memberService = new MemberService();

        // memberService objectimizni processSignup methodini chaqirib,
        // unga yuqoridagi newMember ni argument sifatida pass qilib,
        // natijani kutib resultga tenglayabmiz
        const result = await memberService.processSignup(newMember); // CALL
        // SESSIONS

        console.log("6");
        res.send(result);
    } catch (err) {
        console.log("7");
        console.log("Error processSignup:", err);
        res.send(err);
    }
};

restaurantController.processLogin = async (req: Request, res: Response) => {
    try {
        console.log("processLogin");
        console.log("req.body: ", req.body);
        const input: LoginInput = req.body;

        const memberService = new MemberService();
        const result = await memberService.processLogin(input);
        // SESSIONS


        res.send(result);
    } catch (err) {
        console.log("Error processLogin:", err);
        res.send(err);
    }
};



export default restaurantController;
