import nodemailder from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export async function Sendmail(mess, to) {
  const mailer = nodemailder.createTransport({
    host : process.env.host,
    port : process.env.port,
    source  : process.env.source,
    user : process.env.user,
    pass : process.env.pass
  },
);

  const payload = {
    from: process.env.user,
    to: to,
    subject: "Hey! please verify your email, keep it secret and safe, do not share with anyone",
    text: mess,
  }

  const mail = await mailer.sendMail(payload)
  console.log('success', mail);
}
