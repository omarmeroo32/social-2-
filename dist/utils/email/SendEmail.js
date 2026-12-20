"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_js_1 = require("../../config.js");
const transporter = nodemailer_1.default.createTransport({
    service: "gmail",
    auth: {
        user: config_js_1.emailUser,
        pass: config_js_1.emailPass
    }
});
const sendEmail = async ({ to, subject, html }) => {
    if (!config_js_1.emailUser || !config_js_1.emailPass) {
        throw new Error("EMAIL and PASS_EMAIL must be configured to send email");
    }
    return transporter.sendMail({ from: config_js_1.emailUser, to, subject, html });
};
exports.sendEmail = sendEmail;
//# sourceMappingURL=SendEmail.js.map