const User = require("../models/User");
const Subject = require("../models/Subject");
const Card = require("../models/Card");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { fullName, email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: "Email already in use" });

    user = new User({ fullName, email, password });
    await user.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    const subjects = await Subject.find({ student: user._id }).select("_id");
    const subjectIds = subjects.map((s) => s._id);
    const cards = await Card.find({ subject: { $in: subjectIds } });
    res.json({ token, subjects, cards });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    const isMatch = await user.comparePassword(password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const subjects = await Subject.find({ student: user._id }).select("_id");
    const subjectIds = subjects.map((s) => s._id);
    const cards = await Card.find({ subject: { $in: subjectIds } });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.json({ token, user, subjects, cards });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
