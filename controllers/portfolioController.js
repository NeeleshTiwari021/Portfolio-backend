const Portfolio = require("../models/Portfolio");

// GET portfolio
exports.getPortfolio = async (req, res) => {
  try {
    const data = await Portfolio.findOne();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE portfolio
exports.createPortfolio = async (req, res) => {
  try {
    const newPortfolio = new Portfolio(req.body);
    const saved = await newPortfolio.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE portfolio
exports.updatePortfolio = async (req, res) => {
  try {
    const updated = await Portfolio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE portfolio
exports.deletePortfolio = async (req, res) => {
  try {
    await Portfolio.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};