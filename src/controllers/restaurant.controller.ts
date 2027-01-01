import { Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/Member.Service";
import { MemberInput, LoginInput } from "../libs/types/member"
import { MemberType } from "../libs/enums/member.enum";


const memberService = new MemberService();

const restaurantController: T = {};
restaurantController.goHome = (req: Request, res: Response) => {
  try {
    console.log('goHome')
    // LOGIC
    // SERVICE MODEL
    // ...
    res.send("Home Page");
    // send | json | redirect | end | render
  } catch (err) {
    console.log("Error, goHome:", err);
  }
};

restaurantController.getSignup = (req: Request, res: Response) => {
  try {
        console.log('getSignup')

    res.send("Signup Page");
  } catch (err) {
    console.log("Error, getSignup:", err);
  }
};

restaurantController.getLogin = (req: Request, res: Response) => {
  try {
        console.log('getLogin')

    res.send("Login Page");
  } catch (err) {
    console.log("Error, getLogin:", err);
        res.send("err")
  }
};



restaurantController.processSignup = async (req: Request, res: Response) => {
  try {
    console.log("processSignup");
    // console.log("body:", req.body);

    const newMember: MemberInput = req.body;
    newMember.memberType = MemberType.RESTAURANT;
    const result = await memberService.processSignup(newMember);
    // TODO: SESSIONS

    res.send(result);
  } catch (err) {
    console.log("Error, processSignup:", err);
    res.send(err)
  }
};

restaurantController.processLogin = async (req: Request, res: Response) => {
  try {
    console.log("processLogin");
    const input: LoginInput = req.body;

    const result = await memberService.processLogin(input);
    // TODO: SESSIONS

    res.send(result);
  } catch (err) {
    console.log("Error, processLogin:", err);
    res.send(err)
  }
};




export default restaurantController; //Qaytarilayotgan qiymatni olsa boladi