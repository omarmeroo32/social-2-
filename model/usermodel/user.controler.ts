import { Router } from "express";
import express from "express"
import { Userserves, userServes } from "./user.serves";
import Success from "../../utils/handler.Success";
import { auth, authonticate } from "../../middelware/auth";
import { StorageTyoeEnum, UploadeFaile } from "../../utils/multer/uploadesFile";
import { EnumRole, Huser, IUser } from "./user.types";
import { forgitPassword, RequstFrindsSchema } from "./validdation"
import { validation } from "../../middelware/validation";
import { Types } from "mongoose";
import { BadRequstExption } from "../../utils/erorHandler";
import { checkFile } from "../../utils/multer/cheackFile";

export const router = Router()

export const routes = {
    base: "/user",
    sginup: "/signup",                      // post
    confrimEmail: "/confirmEmail",          // post
    resendOtp: "/resendOtp",                // post
    resetPassword: "/resetPassword",        // post
    confirmPasswerd: "/confirmPasswerd",    // patch
    login: "/login",                        // post
    GitProfile: "/GitProfile",              // get
    UploadeFile: "/UploadeFile",            // post
    SendFrindRequst: "/Send-Frind",         // post || get || patch
    lestFrindRequst: "/Send-Frind",         // post 
    ResFrindRequst: "/Send-Frind",         // patch 
    ProfailImage: "/Image",                // patch 

}


router.post(routes.sginup, async (req, res) => {
    // const data = req.body
    const user = await Userserves.SignUp(req.body)
    Success(res, user, 201, "user created successfully")

})

router.post(routes.confrimEmail, async (req, res) => {
    const { otp, email } = req.body
    const data = await Userserves.confirmEmail(email, otp)
    Success(res, {}, 200, "email confirmed successfully")
})

router.post(routes.resendOtp, async (req, res) => {
    const { email } = req.body
    const { data } = await Userserves.reserndOtp(email)
    Success(res, data, 200, "otp resent successfully")
})

router.post(routes.resetPassword, async (req, res) => {
    const { email } = req.body
    const { data } = await Userserves.resetPassword(email)
    Success(res, data, 200, "reset password otp sent successfully")
})

router.patch(routes.confirmPasswerd, validation(forgitPassword), async (req, res) => {
    const body = req.body
    const data = await Userserves.confirmPassword(body)
    Success(res, {}, 200)
})

router.post(routes.login, async (req, res) => {


    const { idntfair, passwerd } = req.body
    const { data } = await Userserves.LogIn({ idntfair, passwerd })
    Success(res, data, 200, "login successfully")
})

router.get(routes.GitProfile, auth, authonticate([EnumRole.user]), async (req, res) => {
    const { user, jti } = req
    Success(res, user)
})

router.get(routes.UploadeFile, auth, UploadeFaile({ dest: "/uploaded", StorageType: StorageTyoeEnum.MEMORY }).single("file"), async (req, res) => {
    Success(res)
})

router.route(routes.SendFrindRequst)
    .post(auth, validation(RequstFrindsSchema), async (req, res) => {
        // console.log(req.body.to);

        const { data } = await Userserves.sendFrindRequst
            (req.body.to, req.user?._id as Types.ObjectId)

        Success(res, data)
    })
    .get(auth, async (req, res) => {
        const { data } = await Userserves.listFrindRequst(req.user?._id as Types.ObjectId)
        Success(res, data)
    })
    .patch(auth, async (req, res) => {
        // console.log(req.body);

        const { frindReq, status } = req.body
        const userid = req.user?._id as Types.ObjectId
        const { data } = await Userserves.SendFriendResponse(userid, frindReq, status)

        Success(res, data)

    })


router.patch(routes.ProfailImage, auth, UploadeFaile({ StorageType: StorageTyoeEnum.MEMORY }).single("file"),
    checkFile(StorageTyoeEnum.MEMORY),
    async (req, res) => {
        const userid = req.user as Huser
        console.log(req.file);

        const { data } = await Userserves.updateProfailImage(userid, req.file as Express.Multer.File)
        Success(res, data)
    })


