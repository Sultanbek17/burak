import MemberModel from "../schema/Member.model";
import { LoginInput, Member, MemberInput } from "../libs/types/member";
import Errors, { HttpCode, Message } from "../libs/Errors";
import { MemberType } from "../libs/enums/member.enum";
import * as bcrypt from "bcryptjs";

class MemberService {
    private readonly memberModel;

    constructor() {
        this.memberModel = MemberModel;
    }
    // ***********   SPA   ******************

    public async signup(input: MemberInput): Promise<Member> {
        // Salting hackers
        console.log("before:", input.memberPassword);
        const salt = await bcrypt.genSalt();

        input.memberPassword = await bcrypt.hash(input.memberPassword, salt);
        console.log("after:", input.memberPassword);

        try {
            const result = await this.memberModel.create(input);
            result.memberPassword = "";
            return result.toJSON();
        } catch (err) {
            console.error("Error, model:signup", err);
            throw new Errors(HttpCode.BAD_REQUEST, Message.USED_NICK_PHONE);
        }
    }

    public async login(input: LoginInput): Promise<Member> {
        // TODO consider member status later
        const member = await this.memberModel
            .findOne(
                { memberNick: input.memberNick },     // FILTER
                { memberNick: 1, memberPassword: 1 }  // PROJECTION (majburlash)
                // bu databasedan maxviy majburiy malumotlarni chaqirib olish
            )
            .exec();
        if (!member) throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK);

        const isMatch = await bcrypt.compare(
            input.memberPassword,
            member.memberPassword
        );
        console.log("input.memberPassword: ", input.memberPassword);
        console.log("member.memberPassword: ", member.memberPassword);

        if (!isMatch) {
            throw new Errors(HttpCode.UNAUTHORIZED, Message.WRONG_PASSWORD);
        }
        return await this.memberModel.findById(member._id).lean().exec();
    }

    // ***********   BSSR   ******************
    public async processSignup(input: MemberInput): Promise<Member> {
        console.log("3 - +++ MemberServiceModel ishladi +++");

        const exist = await this.memberModel
            .findOne({ memberType: MemberType.RESTAURANT })
            .exec();
        console.log("+++ MemberSchemaModel ishladi +++");
        console.log(!!exist); // !! mavjud bolsa true qaytaradi
        // console.log(exist);
        if (exist) throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);

        console.log("4");
        // Salting hackers
        console.log("before:", input.memberPassword);
        const salt = await bcrypt.genSalt();
        input.memberPassword = await bcrypt.hash(input.memberPassword, salt);
        console.log("after:", input.memberPassword);

        try {
            const result = await this.memberModel.create(input);
            result.memberPassword = "";

            console.log("5");
            return result;
        } catch (err) {
            throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILED);
        }
    }

    public async processLogin(input: LoginInput): Promise<Member> {
        const member = await this.memberModel
            .findOne(
                { memberNick: input.memberNick },     // FILTER
                { memberNick: 1, memberPassword: 1 }  // PROJECTION (majburlash)
                // bu databasedan maxviy malumotlarni chaqirib olish
            )
            .exec();
        if (!member) throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK);

        const isMatch = await bcrypt.compare(
            input.memberPassword,
            member.memberPassword
        );
        console.log("input.memberPassword: ", input.memberPassword);
        console.log("member.memberPassword: ", member.memberPassword);


        // const isMatch = input.memberPassword === member.memberPassword;
        // console.log("isMatch:", isMatch);
        if (!isMatch) {
            throw new Errors(HttpCode.UNAUTHORIZED, Message.WRONG_PASSWORD);
        }

        // Schema Model, hammasi togri bolganda memberni toliq malumotlarni qabul qilamiz
        // const result = await this.memberModel.findById(member._id).exec();
        // console.log("result: ", result);
        // return result;
        return await this.memberModel.findById(member._id).exec();
    }
}

export default MemberService;
