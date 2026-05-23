const express = require("express");
const {
  createLead,
  deleteLead,
  getLeads,
  updateLead,
} = require("../controllers/leadController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(protect, getLeads).post(protect, createLead);
router.route("/:id").put(protect, updateLead).delete(protect, deleteLead);

module.exports = router;
