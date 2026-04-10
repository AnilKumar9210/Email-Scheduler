import nodemailer from "nodemailer";

export const sendOTP = async (email, otp) => {
  // console.log(process.env.MAIL_USER,process.env.MAIL_PASS)
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `OTP Auth <${process.env.MAIL_USER}>`,
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}. It expires in 5 minutes.`,
  });
};

export const generateOTP = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};
