
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

exports.sendOTPEmail = async (email, otp, type) => {

    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,

            subject: 'Your EventSpace OTP Verification Code',

            text: `Your OTP for ${type} is ${otp}. It expires in 5 minutes. Do not share this code with anyone.`
        };

        await transporter.sendMail(mailOptions);

        console.log(`OTP email sent to ${email}`);

    } catch (error) {
        console.error('Email sending failed:', error);
        throw error;
    }
};
