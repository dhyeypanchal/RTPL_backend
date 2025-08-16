const nodemailer = require('nodemailer');

const sendMail = async (recipientEmail, senderEmail, subject, message) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    service: process.env.SMTP_SERVICE,
    auth: {
      user: process.env.usermail,
      pass: process.env.emailpass,
    },
  });

  const mailOptions = {
    from: senderEmail,
    to: recipientEmail,
    subject: subject,
    html: message,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true, message: "Email sent successfully" };
  } catch (error) {
    console.log(error,'error');
    return { success: false, message: "Failed to send email", error: error.message };
  }
};

module.exports = sendMail;