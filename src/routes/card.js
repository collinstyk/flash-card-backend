const express = require("express");
const router = express.Router();
const {
  createCard,
  getMyCards,
  getSubjectCards,
} = require("../controllers/CardController");
const { protect } = require("../middleware/auth");

router.post("/create-card/:subjectId", protect, createCard);
router.get("/my-cards", protect, getMyCards);
router.get("/subject-cards/:subjectId", getSubjectCards);

module.exports = router;
