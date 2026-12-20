export const createOtpEmailTemplate = ({ otp, subject }: { otp: string; subject: string }): string => `
    <div>
        <h1>${subject}</h1>
        <p>Your verification code is <strong>${otp}</strong>.</p>
        <p>This code expires in five minutes.</p>
    </div>
`;
