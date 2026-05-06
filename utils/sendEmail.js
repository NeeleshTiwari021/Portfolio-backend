const nodemailer = require("nodemailer");

const sendEmail = async ({ name, email, message }) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // 🔥 Email to YOU
  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: `New Portfolio Message from ${name}`,
    html: `
      <h2>New Message</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong> ${message}</p>
    `,
  };

  await transporter.sendMail(mailOptions);

  // 🔥 Optional: Auto Reply to User
  const autoReply = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Thanks for reaching out!",
    html: `
      <p>Hi ${name},</p>
      <p>Thanks for contacting me. I’ll get back to you soon.</p>
      <br/>
      <p>– Neelesh</p>
    `,
  };

  await transporter.sendMail(autoReply);
};

module.exports = sendEmail;