require("dotenv").config();

const nodemailer = require("nodemailer");

const port = Number(process.env.EMAIL_PORT || 587);

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port,
    secure: port === 465,
    requireTLS: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

async function sendEmail({ to, subject, text, replyTo }) {
    return transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to,
        subject,
        text,
        replyTo
    });
}

module.exports = { sendEmail };