"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Userserves = exports.userServes = void 0;
const user_js_1 = require("../../Db/model/user.js");
const Redis_connect_js_1 = require("../../Db/Redis.connect.js");
const CreateOtp_js_1 = require("../../utils/email/CreateOtp.js");
const EmailTemplate_js_1 = require("../../utils/email/EmailTemplate.js");
const SendEmail_js_1 = require("../../utils/email/SendEmail.js");
const erorHandler_js_1 = require("../../utils/erorHandler.js");
const redis_server_js_1 = require("../../utils/redis.server.js");
const hash_js_1 = require("../../utils/security/hash.js");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_js_1 = require("../../config.js");
const user_repo_js_1 = require("../../repo/user.repo.js");
const FrindRequst_repo_js_1 = require("../../repo/FrindRequst.repo.js");
const user_types_js_1 = require("./user.types.js");
const s3serves_js_1 = __importDefault(require("../../utils/aws/s3serves.js"));
const calctime = (time) => {
    const arrr = [300, 600, 900, 1200, 1500];
    const index = Math.round(arrr.length) - 1;
    return arrr[index] * 60;
};
// بعد كده هتعمل ال confirmeEmail 
// export const confirmEmail = async (email: string, otp: string) => {
// }
class userServes {
    userRepo = new user_repo_js_1.UserRepo();
    FirndRepo = new FrindRequst_repo_js_1.FrindRepo();
    async SignUp(data) {
        const user = await user_js_1.userModel.findOne({ $or: [{ email: data.email }, { username: data.username }] });
        if (user) {
            const faild = user.email === data.email ? "email" : "username";
            throw new erorHandler_js_1.ExistExption(`the ${faild} is exist!`);
        }
        const otps = (0, CreateOtp_js_1.random)(6);
        (0, SendEmail_js_1.sendEmail)({
            to: data.email,
            subject: "verify your email",
            html: (0, EmailTemplate_js_1.createOtpEmailTemplate)({ otp: otps, subject: "verify your email" })
        }).catch((err) => {
            console.log("eror send email", err);
        });
        const userinit = await user_js_1.userModel.create({
            firstname: data.firstname,
            LastName: data.LastName,
            username: data.username,
            role: data.role,
            Gander: data.Gander,
            provaid: data.provaid,
            email: data.email,
            age: data.age,
            phone: data.phone,
            passwerd: await (0, hash_js_1.hasingpassword)(data.passwerd),
        });
        await Redis_connect_js_1.clients.set((0, redis_server_js_1.confirmEmailOtp)(Object(userinit._id.toString())), await (0, hash_js_1.hasingpassword)(otps), {
            expiration: {
                type: "EX",
                value: 5 * 60
            }
        });
        await Redis_connect_js_1.clients.set((0, redis_server_js_1.resendKey)(Object(userinit._id)), 0, {
            expiration: {
                type: "EX",
                value: 60
            }
        });
        await Redis_connect_js_1.clients.incr((0, redis_server_js_1.attpmt)(Object(userinit._id)));
        return {
            userinit
        };
    }
    async confirmEmail(email, otp) {
        const user = await user_js_1.userModel.findOne({ email: email, isVerified: { $exists: false } });
        if (!user) {
            throw new erorHandler_js_1.NotFoundExption();
        }
        const otpredis = await Redis_connect_js_1.clients.get((0, redis_server_js_1.confirmEmailOtp)(Object(user._id.toString())));
        const ismatch = await (0, hash_js_1.comparepasswrod)(otp, otpredis);
        if (!ismatch) {
            throw new erorHandler_js_1.BadRequstExption("invalid otp");
        }
        const attpes = await Redis_connect_js_1.clients.incr((0, redis_server_js_1.attpmt)(Object(user._id)));
        if (attpes >= 5) {
            const blockcount = await Redis_connect_js_1.clients.incr((0, redis_server_js_1.blockCountKey)(Object(user._id)));
            if (blockcount >= 5) {
                await Redis_connect_js_1.clients.set((0, redis_server_js_1.blockKey)(Object(user._id)), "blocked", {
                    expiration: {
                        type: "EX",
                        value: calctime(blockcount)
                    }
                });
            }
        }
        else {
            user.isVerified = new Date();
            await user.save();
            const allkeys = await Redis_connect_js_1.clients.keys((0, redis_server_js_1.prifex)(Object(user._id)) + "*");
            await Redis_connect_js_1.clients.del(allkeys);
        }
    }
    async resetPassword(email) {
        const user = await user_js_1.userModel.findOne({ email });
        if (!user) {
            throw new erorHandler_js_1.BadRequstExption();
        }
        const otpEx = await Redis_connect_js_1.clients.get((0, redis_server_js_1.confirmEmailOtp)(Object(user._id.toString())));
        if (otpEx) {
            throw new erorHandler_js_1.BadRequstExption("you have already sent otp please wait for 5 min");
        }
        const otps = (0, CreateOtp_js_1.random)(6);
        (0, SendEmail_js_1.sendEmail)({
            to: email,
            subject: "reset your password confirmation",
            html: (0, EmailTemplate_js_1.createOtpEmailTemplate)({ otp: otps, subject: "reset your password confirmation" })
        }).catch((err) => {
            console.log("eror send email", err);
        });
        const userid = user._id;
        await Redis_connect_js_1.clients.set((0, redis_server_js_1.confirmEmailOtp)(userid), await (0, hash_js_1.hasingpassword)(otps), {
            expiration: {
                type: "EX",
                value: 5 * 60
            }
        });
        await Redis_connect_js_1.clients.set((0, redis_server_js_1.resendKey)(userid), 0, {
            expiration: {
                type: "EX",
                value: 60
            }
        });
        const attmps = await Redis_connect_js_1.clients.incr((0, redis_server_js_1.attpmt)(userid));
        if (attmps >= 5) {
            const blockCount = await Redis_connect_js_1.clients.incr((0, redis_server_js_1.blockCountKey)(userid));
            await Redis_connect_js_1.clients.set((0, redis_server_js_1.blockKey)(userid), 0, {
                expiration: {
                    type: "EX",
                    value: calctime(blockCount)
                }
            });
        }
        return {
            data: {}
        };
    }
    async confirmPassword(data) {
        const user = await user_js_1.userModel.findOne({ email: data.email });
        if (!user) {
            throw new erorHandler_js_1.BadRequstExption();
        }
        const otps = await Redis_connect_js_1.clients.get((0, redis_server_js_1.confirmEmailOtp)(user._id));
        if (!otps) {
            throw new erorHandler_js_1.NotFoundExption("otps not found!");
        }
        const isExist = await (0, hash_js_1.comparepasswrod)(String(data.otp), String(otps));
        if (isExist) {
            user.passwerd = await (0, hash_js_1.hasingpassword)(data.passwerd);
            await user.save();
        }
        else {
            throw new erorHandler_js_1.BadRequstExption();
        }
        return {
            data
        };
    }
    async reserndOtp(email) {
        const user = await user_js_1.userModel.findOne({ email, isVerified: { $exists: false } });
        if (!user) {
            throw new erorHandler_js_1.NotFoundExption();
        }
        const userid = user._id;
        const cannotResend = await Redis_connect_js_1.clients.get((0, redis_server_js_1.resendKey)(Object(userid))) || await Redis_connect_js_1.clients.get((0, redis_server_js_1.blockKey)(Object(userid)));
        if (cannotResend) {
            throw new erorHandler_js_1.BadRequstExption("white to resend otp");
        }
        const attmps = await Redis_connect_js_1.clients.incr((0, redis_server_js_1.attpmt)(userid));
        if (attmps >= 5) {
            const blockCount = await Redis_connect_js_1.clients.incr((0, redis_server_js_1.blockCountKey)(userid));
            await Redis_connect_js_1.clients.set((0, redis_server_js_1.blockKey)(userid), 0, {
                expiration: {
                    type: "EX",
                    value: calctime(blockCount)
                }
            });
        }
        else {
            await Redis_connect_js_1.clients.set((0, redis_server_js_1.resendKey)(userid), 0, {
                expiration: {
                    type: "EX",
                    value: 60
                }
            });
        }
        const otps = (0, CreateOtp_js_1.random)(6);
        (0, SendEmail_js_1.sendEmail)({
            to: email,
            subject: "verify your email",
            html: (0, EmailTemplate_js_1.createOtpEmailTemplate)({ otp: otps, subject: "verify your email" })
        }).catch((err) => {
            console.log("eror send email", err);
        });
        await Redis_connect_js_1.clients.set((0, redis_server_js_1.confirmEmailOtp)(userid), await (0, hash_js_1.hasingpassword)(otps), {
            expiration: {
                type: "EX",
                value: 5 * 60
            }
        });
        return {
            data: {}
        };
    }
    async LogIn({ idntfair, passwerd }) {
        const user = await user_js_1.userModel.findOne({
            $or: [
                { email: idntfair },
                { username: idntfair }
            ]
        });
        if (!user) {
            throw new erorHandler_js_1.NotFoundExption();
        }
        const cheackpasswerd = await (0, hash_js_1.comparepasswrod)(String(passwerd), String(user.passwerd));
        if (cheackpasswerd == false) {
            throw new erorHandler_js_1.BadRequstExption("cheack your data !!");
        }
        const jti = (0, CreateOtp_js_1.random)(6);
        await Redis_connect_js_1.clients.set((0, redis_server_js_1.SessionidKey)(Object(user._id), jti), "active", {
            expiration: {
                type: "EX",
                value: 7 * 24 * 60 * 60
            }
        });
        const accesstoken = jsonwebtoken_1.default.sign({
            email: user.email,
            _id: user._id,
            jti
        }, config_js_1.ACCESS, {
            expiresIn: "1h",
        });
        const refreshtoken = jsonwebtoken_1.default.sign({
            email: user.email,
            _id: user._id,
            jti
        }, config_js_1.REFRESH, { expiresIn: "7d" });
        return {
            data: {
                accesstoken,
                refreshtoken
            }
        };
    }
    async sendFrindRequst(to, from) {
        const user = await this.userRepo.findOne({
            _id: to
        });
        if (!user) {
            throw new erorHandler_js_1.NotFoundExption("notfound");
        }
        const frindRequst = await this.FirndRepo.create({
            from,
            to
        });
        return {
            data: {
                frindRequst
            }
        };
    }
    async SendFriendResponse(userId, frindReq, status) {
        const FrindRequst = await this.FirndRepo.findOne({
            _id: frindReq,
            to: userId
        });
        const byId = await this.FirndRepo.findOne({ _id: frindReq });
        console.log("by id only:", byId);
        console.log("to in DB:", byId?.to, "| current user:", userId);
        if (!FrindRequst) {
            throw new erorHandler_js_1.NotFoundExption("not found Requst");
        }
        if (FrindRequst.status != user_types_js_1.RequstFrindEnum.panding) {
            throw new erorHandler_js_1.BadRequstExption();
        }
        FrindRequst.status = status;
        await FrindRequst.save();
        return {
            data: {
                FrindRequst
            }
        };
    }
    async listFrindRequst(userid) {
        const frindRequst = await this.FirndRepo.find({
            $or: [
                { to: userid },
                { from: userid }
            ],
            status: user_types_js_1.RequstFrindEnum.panding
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
        });
        const frind = frindRequst.map(ele => {
            return ele.to == null ? ele.from : ele.to;
        });
        return {
            data: {
                // frindRequst,
                frind
            }
        };
    }
    async updateProfailImage(user, file) {
        const path = await s3serves_js_1.default.uploadFile({
            path: `${user._id}-/profailimage`,
            file
        });
        user.profileImage = path;
        await user.save();
        return {
            data: { profileImage: user.profileImage }
        };
    }
}
exports.userServes = userServes;
exports.Userserves = new userServes();
// بعد كده هتعمل ال resendEmail 
//# sourceMappingURL=user.serves.js.map