import { log } from "node:console";
import { userModel } from "../../Db/model/user.js";
import { clients } from "../../Db/Redis.connect.js";
import { random } from "../../utils/email/CreateOtp.js";
import { createOtpEmailTemplate } from "../../utils/email/EmailTemplate.js";
import { sendEmail } from "../../utils/email/SendEmail.js";
import { BadRequstExption, ExistExption, NotFoundExption } from "../../utils/erorHandler.js";
import { attpmt, blockCountKey, blockKey, confirmEmailOtp, prifex, resendKey, SessionidKey } from "../../utils/redis.server.js";
import { comparepasswrod, hasingpassword } from "../../utils/security/hash.js";
import jwt from "jsonwebtoken";
import type { TLogin, Tpasswerd, TSghinUp } from "./validdation.js";
import { ACCESS, REFRESH } from "../../config.js";
import { UserRepo } from "../../repo/user.repo.js";
import { FrindRepo } from "../../repo/FrindRequst.repo.js";
import { Types } from "mongoose";
import { Huser, RequstFrindEnum } from "./user.types.js";
import { FrindRequstModel } from "../../Db/model/Frind.Requst.js";
import s3serves from "../../utils/aws/s3serves.js";


const calctime = (time: number): number => {
    const arrr = [300, 600, 900, 1200, 1500]
    const index = Math.round(arrr.length) - 1
    return arrr[index]! * 60
}




// بعد كده هتعمل ال confirmeEmail 



// export const confirmEmail = async (email: string, otp: string) => {


// }




export class userServes {

    private userRepo = new UserRepo()
    private FirndRepo = new FrindRepo()


    async SignUp(data: TSghinUp) {


        const user = await userModel.findOne({ $or: [{ email: data.email }, { username: data.username }] })
        if (user) {
            const faild = user.email === data.email ? "email" : "username"
            throw new ExistExption(`the ${faild} is exist!`)
        }



        const otps = random(6)
        sendEmail({
            to: data.email,
            subject: "verify your email",
            html: createOtpEmailTemplate({ otp: otps, subject: "verify your email" })
        }).catch((err) => {
            console.log("eror send email", err);
        })



        const userinit = await userModel.create({
            firstname: data.firstname,
            LastName: data.LastName,
            username: data.username,
            role: data.role,
            Gander: data.Gander,
            provaid: data.provaid,
            email: data.email,
            age: data.age,
            phone: data.phone,
            passwerd: await hasingpassword(data.passwerd),

        })




        await clients.set(confirmEmailOtp(Object(userinit._id.toString())), await hasingpassword(otps), {
            expiration: {
                type: "EX",
                value: 5 * 60
            }
        })

        await clients.set(resendKey(Object(userinit._id)), 0, {
            expiration: {
                type: "EX",
                value: 60
            }
        })
        await clients.incr(attpmt(Object(userinit._id)))

        return {

            userinit

        }
    }
    async confirmEmail(email: string, otp: string) {


        const user = await userModel.findOne({ email: email, isVerified: { $exists: false } })


        if (!user) {
            throw new NotFoundExption()
        }


        const otpredis = await clients.get(confirmEmailOtp(Object(user._id.toString())))

        const ismatch = await comparepasswrod(otp, otpredis as string)
        if (!ismatch) {
            throw new BadRequstExption("invalid otp")
        }


        const attpes = await clients.incr(attpmt(Object(user._id)))

        if (attpes >= 5) {
            const blockcount = await clients.incr(blockCountKey(Object(user._id)))
            if (blockcount >= 5) {
                await clients.set(blockKey(Object(user._id)), "blocked", {
                    expiration: {
                        type: "EX",
                        value: calctime(blockcount)
                    }
                });
            }
        } else {
            user.isVerified = new Date()
            await user.save()
            const allkeys = await clients.keys(prifex(Object(user._id)) + "*")
            await clients.del(allkeys)
        }
    }

    async resetPassword(email: string) {
        const user = await userModel.findOne({ email })
        if (!user) {
            throw new BadRequstExption()
        }

        const otpEx = await clients.get(confirmEmailOtp(Object(user._id.toString())))
        if (otpEx) {
            throw new BadRequstExption("you have already sent otp please wait for 5 min")
        }
        const otps = random(6)
        sendEmail({
            to: email,
            subject: "reset your password confirmation",
            html: createOtpEmailTemplate({ otp: otps, subject: "reset your password confirmation" })
        }).catch((err) => {
            console.log("eror send email", err);
        })


        const userid = user._id
        await clients.set(confirmEmailOtp(userid), await hasingpassword(otps), {
            expiration: {
                type: "EX",
                value: 5 * 60
            }
        })
        await clients.set(resendKey(userid), 0, {
            expiration: {
                type: "EX",
                value: 60
            }
        })
        const attmps = await clients.incr(attpmt(userid))

        if (attmps >= 5) {
            const blockCount = await clients.incr(blockCountKey(userid))
            await clients.set(blockKey(userid), 0, {
                expiration: {
                    type: "EX",
                    value: calctime(blockCount)
                }

            })
        }

        return {
            data: {}
        }
    }

    async confirmPassword(data: Tpasswerd) {
        const user = await userModel.findOne({ email: data.email })
        if (!user) {
            throw new BadRequstExption()
        }

        const otps = await clients.get(confirmEmailOtp(user._id))
        if (!otps) {
            throw new NotFoundExption("otps not found!")
        }
        const isExist = await comparepasswrod(String(data.otp), String(otps))
        if (isExist) {
            user.passwerd = await hasingpassword(data.passwerd)

            await user.save()
        } else {
            throw new BadRequstExption()
        }



        return {
            data
        }
    }


    async reserndOtp(email: string) {
        const user = await userModel.findOne({ email, isVerified: { $exists: false } })
        if (!user) {
            throw new NotFoundExption()
        }

        const userid = user._id
        const cannotResend = await clients.get(resendKey(Object(userid))) || await clients.get(blockKey(Object(userid)))

        if (cannotResend) {
            throw new BadRequstExption("white to resend otp")
        }
        const attmps = await clients.incr(attpmt(userid))
        if (attmps >= 5) {
            const blockCount = await clients.incr(blockCountKey(userid))
            await clients.set(blockKey(userid), 0, {
                expiration: {
                    type: "EX",
                    value: calctime(blockCount)
                }

            })
        } else {
            await clients.set(resendKey(userid), 0, {
                expiration: {
                    type: "EX",
                    value: 60
                }
            })
        }


        const otps = random(6)
        sendEmail({
            to: email,
            subject: "verify your email",
            html: createOtpEmailTemplate({ otp: otps, subject: "verify your email" })
        }).catch((err) => {
            console.log("eror send email", err);
        })


        await clients.set(confirmEmailOtp(userid), await hasingpassword(otps), {
            expiration: {
                type: "EX",
                value: 5 * 60
            }
        })

        return {
            data: {

            }
        }

    }

    async LogIn({ idntfair, passwerd }: TLogin) {
        const user = await userModel.findOne({
            $or: [
                { email: idntfair },
                { username: idntfair }
            ]
        })



        if (!user) {
            throw new NotFoundExption()
        }

        const cheackpasswerd = await comparepasswrod(String(passwerd), String(user.passwerd))

        if (cheackpasswerd == false) {
            throw new BadRequstExption("cheack your data !!")
        }

        const jti = random(6)

        await clients.set(SessionidKey(Object(user._id), jti), "active", {
            expiration: {
                type: "EX",
                value: 7 * 24 * 60 * 60
            }
        })

        const accesstoken = jwt.sign({
            email: user.email,
            _id: user._id,
            jti

        }, ACCESS, {
            expiresIn: "1h",


        })

        const refreshtoken = jwt.sign({
            email: user.email,
            _id: user._id,
            jti

        }, REFRESH, { expiresIn: "7d" })

        return {
            data: {
                accesstoken,
                refreshtoken
            }
        }

    }

    async sendFrindRequst(to: Types.ObjectId, from: Types.ObjectId) {
        const user = await this.userRepo.findOne({
            _id: to
        })
        if (!user) {
            throw new NotFoundExption("notfound")
        }
        const frindRequst = await this.FirndRepo.create({
            from,
            to
        })
        return {
            data: {
                frindRequst
            }
        }





    }


    async SendFriendResponse(userId: Types.ObjectId, frindReq: Types.ObjectId, status: RequstFrindEnum.accepted | RequstFrindEnum.rejected) {
        const FrindRequst = await this.FirndRepo.findOne({
            _id: frindReq,
            to: userId
        })
        const byId = await this.FirndRepo.findOne({ _id: frindReq })
        console.log("by id only:", byId)
        console.log("to in DB:", byId?.to, "| current user:", userId)
        if (!FrindRequst) {
            throw new NotFoundExption("not found Requst")
        }

        if (FrindRequst.status != RequstFrindEnum.panding) {
            throw new BadRequstExption()
        }



        FrindRequst.status = status
        await FrindRequst.save()
        return {
            data: {
                FrindRequst
            }
        }






    }


    async listFrindRequst(userid: Types.ObjectId) {
        const frindRequst = await this.FirndRepo.find({
            $or: [
                { to: userid },
                { from: userid }
            ],
            status: RequstFrindEnum.panding
        }, {
            populate: [
                {
                    path: "from",
                    match: {
                        "_id": {
                            $ne: userid
                        }
                    }
                }, {
                    path: "to",
                    match: {
                        "_id": {
                            $ne: userid
                        }
                    }

                }
            ]
        })

        const frind = frindRequst.map(ele => {
            return ele.to == null ? ele.from : ele.to
        })

        return {
            data: {
                // frindRequst,
                frind
            }
        }
    }


    async updateProfailImage(user: Huser, file: Express.Multer.File) {
        const path = await s3serves.uploadFile({
            path: `${user._id}-/profailimage`,
            file
        })

        user.profileImage = path as string
        await user.save()
        return {
            data: { profileImage: user.profileImage }
        }
    }
}


export const Userserves = new userServes()

// بعد كده هتعمل ال resendEmail 


