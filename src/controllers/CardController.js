const Card = require("../models/Card");
const Subject = require("../models/Subject");

exports.createCard = async (req, res) => {
  try {
    const subject = await Subject.findOne({
      _id: req.params.subjectId,
      student: req.user._id,
    });

    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    const card = await Card.create({
      subject: subject._id,
      question: req.body.question,
      answer: req.body.answer,
    });

    res.status(201).json(card);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyCards = async (req, res) => {
  try {
    // fetch subjects belonging to the current user
    const subjects = await Subject.find({ student: req.user._id }).select(
      "_id",
    );
    const subjectIds = subjects.map((s) => s._id);

    // get cards for those subjects
    const cards = await Card.find({ subject: { $in: subjectIds } });

    res.status(200).json(cards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSubjectCards = async (req, res) => {
  try {
    const { subjectId } = req.params;
    const cards = await Card.find({ subject: subjectId });

    res.status(200).json(cards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
