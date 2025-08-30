import dotenv from 'dotenv'
import nodemailer from 'nodemailer';
dotenv.config()
const sendEmail = async (options) => {
    const transporter = nodemailer.createTransport({
        service:"gmail",
        port: 465,
        secure: true, // true for port 465, false for other ports
        auth: {
            user: "itstanveer11@gmail.com",
            pass: "ncmw lcqr ffdo fpwr ",
        },
    });

    const mailOptions = {
        from: "itstanveer11@gmail.com",
        to: options.email,
        subject: options.subject,
        text: options.message
    };

    await transporter.sendMail(mailOptions);
};

export default sendEmail; 