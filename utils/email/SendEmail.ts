import nodemailer from "nodemailer";
import { emailPass, emailUser } from "../../config.js";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: emailUser,
        pass: emailPass
    }
});

export const sendEmail = async ({ to, subject, html }: {
    to: string;
    subject: string;
    html: string;
}) => {
    if (!emailUser || !emailPass) {
        throw new Error("EMAIL and PASS_EMAIL must be configured to send email");
    }
    return transporter.sendMail({ from: emailUser, to, subject, html });
};
