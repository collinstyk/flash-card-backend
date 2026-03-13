const express = require("express");

const {
  createSubject,
  getMySubjects,
} = require("../controllers/SubjectController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/my-subjects", protect, getMySubjects);
router.post("/create-subject", protect, createSubject);

module.exports = router;
