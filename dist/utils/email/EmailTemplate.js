"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createOtpEmailTemplate = void 0;
const createOtpEmailTemplate = ({ otp, subject }) => `
    <div>
        <h1>${subject}</h1>
        <p>Your verification code is <strong>${otp}</strong>.</p>
        <p>This code expires in five minutes.</p>
    </div>
`;
exports.createOtpEmailTemplate = createOtpEmailTemplate;
//# sourceMappingURL=EmailTemplate.js.map