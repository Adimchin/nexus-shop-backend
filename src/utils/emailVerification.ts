import { randomInt } from "node:crypto";
import { Resend } from "resend";

export const generateCode = () => {
  return randomInt(1000000, 10000000);
};

export const sendVerificationEmail = async (email: string, code: number) => {
  // Implementation for sending verification email

  const resend = new Resend(process.env.RESEND_API_KEY);


    const { data, error } = await resend.emails.send({
      from: "Nexushop <onboarding@resend.dev>",
      to: email,
      subject: "Email verification code",
      html: `<strong>Your verification code is: <span style="color:red">${code}</span></strong>`,
    });

    if (error) {
      return { error };
    }

    return { status: "success" };

};
