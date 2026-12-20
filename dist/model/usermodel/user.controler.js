"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.routes = exports.router = void 0;
const express_1 = require("express");
const user_serves_1 = require("./user.serves");
const handler_Success_1 = __importDefault(require("../../utils/handler.Success"));
const auth_1 = require("../../middelware/auth");
const uploadesFile_1 = require("../../utils/multer/uploadesFile");
const user_types_1 = require("./user.types");
const validdation_1 = require("./validdation");
const validation_1 = require("../../middelware/validation");
const cheackFile_1 = require("../../utils/multer/cheackFile");
exports.router = (0, express_1.Router)();
exports.routes = {
    base: "/user",
    sginup: "/signup", // post
    confrimEmail: "/confirmEmail", // post
    resendOtp: "/resendOtp", // post
    resetPassword: "/resetPassword", // post
    confirmPasswerd: "/confirmPasswerd", // patch
    login: "/login", // post
    GitProfile: "/GitProfile", // get
    UploadeFile: "/UploadeFile", // post
    SendFrindRequst: "/Send-Frind", // post || get || patch
    lestFrindRequst: "/Send-Frind", // post 
    ResFrindRequst: "/Send-Frind", // patch 
    ProfailImage: "/Image", // patch 
};
exports.router.post(exports.routes.sginup, async (req, res) => {
    // const data = req.body
    const user = await user_serves_1.Userserves.SignUp(req.body);
    (0, handler_Success_1.default)(res, user, 201, "user created successfully");
});
exports.router.post(exports.routes.confrimEmail, async (req, res) => {
    const { otp, email } = req.body;
    const data = await user_serves_1.Userserves.confirmEmail(email, otp);
    (0, handler_Success_1.default)(res, {}, 200, "email confirmed successfully");
});
exports.router.post(exports.routes.resendOtp, async (req, res) => {
    const { email } = req.body;
    const { data } = await user_serves_1.Userserves.reserndOtp(email);
    (0, handler_Success_1.default)(res, data, 200, "otp resent successfully");
});
exports.router.post(exports.routes.resetPassword, async (req, res) => {
    const { email } = req.body;
    const { data } = await user_serves_1.Userserves.resetPassword(email);
    (0, handler_Success_1.default)(res, data, 200, "reset password otp sent successfully");
});
exports.router.patch(exports.routes.confirmPasswerd, (0, validation_1.validation)(validdation_1.forgitPassword), async (req, res) => {
    const body = req.body;
    const data = await user_serves_1.Userserves.confirmPassword(body);
    (0, handler_Success_1.default)(res, {}, 200);
});
exports.router.post(exports.routes.login, async (req, res) => {
    const { idntfair, passwerd } = req.body;
    const { data } = await user_serves_1.Userserves.LogIn({ idntfair, passwerd });
    (0, handler_Success_1.default)(res, data, 200, "login successfully");
});
exports.router.get(exports.routes.GitProfile, auth_1.auth, (0, auth_1.authonticate)([user_types_1.EnumRole.user]), async (req, res) => {
    const { user, jti } = req;
    (0, handler_Success_1.default)(res, user);
});
exports.router.get(exports.routes.UploadeFile, auth_1.auth, (0, uploadesFile_1.UploadeFaile)({ dest: "/uploaded", StorageType: uploadesFile_1.StorageTyoeEnum.MEMORY }).single("file"), async (req, res) => {
    (0, handler_Success_1.default)(res);
});
exports.router.route(exports.routes.SendFrindRequst)
    .post(auth_1.auth, (0, validation_1.validation)(validdation_1.RequstFrindsSchema), async (req, res) => {
    // console.log(req.body.to);
    const { data } = await user_serves_1.Userserves.sendFrindRequst(req.body.to, req.user?._id);
    (0, handler_Success_1.default)(res, data);
})
    .get(auth_1.auth, async (req, res) => {
    const { data } = await user_serves_1.Userserves.listFrindRequst(req.user?._id);
    (0, handler_Success_1.default)(res, data);
})
    .patch(auth_1.auth, async (req, res) => {
    // console.log(req.body);
    const { frindReq, status } = req.body;
    const userid = req.user?._id;
    const { data } = await user_serves_1.Userserves.SendFriendResponse(userid, frindReq, status);
    (0, handler_Success_1.default)(res, data);
});
exports.router.patch(exports.routes.ProfailImage, auth_1.auth, (0, uploadesFile_1.UploadeFaile)({ StorageType: uploadesFile_1.StorageTyoeEnum.MEMORY }).single("file"), (0, cheackFile_1.checkFile)(uploadesFile_1.StorageTyoeEnum.MEMORY), async (req, res) => {
    const userid = req.user;
    console.log(req.file);
    const { data } = await user_serves_1.Userserves.updateProfailImage(userid, req.file);
    (0, handler_Success_1.default)(res, data);
});
//# sourceMappingURL=user.controler.js.map