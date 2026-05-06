const Contact = require("../models/Contact");
const sendEmail = require("../utils/sendEmail");

exports.createMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Save in DB
    const saved = await Contact.create({ name, email, message });

    // Send Email
    await sendEmail({ name, email, message });

    res.status(201).json({
      message: "Message sent successfully",
      data: saved,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};