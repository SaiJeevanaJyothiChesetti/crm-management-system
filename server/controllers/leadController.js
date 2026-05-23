const Activity = require("../models/Activity");
const Lead = require("../models/Lead");

const createLead = async (req, res) => {
  const lead = await Lead.create({
    ...req.body,
    createdBy: req.user._id,
  });

  await Activity.create({
    message: `Lead created for ${lead.company}`,
    type: "lead",
    lead: lead._id,
    user: req.user._id,
  });

  res.status(201).json(lead);
};

const getLeads = async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.json(leads);
};

const updateLead = async (req, res) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    return res.status(404).json({ message: "Lead not found" });
  }

  const previousStatus = lead.leadStatus;
  const previousFollowUp = lead.nextFollowUpDate?.toISOString();
  Object.assign(lead, req.body);
  const updatedLead = await lead.save();

  if (req.body.leadStatus && req.body.leadStatus !== previousStatus) {
    await Activity.create({
      message: `${updatedLead.company} moved from ${previousStatus} to ${updatedLead.leadStatus}`,
      type: "status",
      lead: updatedLead._id,
      user: req.user._id,
    });
  }

  if (
    req.body.nextFollowUpDate &&
    new Date(req.body.nextFollowUpDate).toISOString() !== previousFollowUp
  ) {
    await Activity.create({
      message: `Follow-up updated for ${updatedLead.company}`,
      type: "follow-up",
      lead: updatedLead._id,
      user: req.user._id,
    });
  }

  res.json(updatedLead);
};

const deleteLead = async (req, res) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    return res.status(404).json({ message: "Lead not found" });
  }

  await lead.deleteOne();
  await Activity.create({
    message: `Lead deleted for ${lead.company}`,
    type: "lead",
    user: req.user._id,
  });

  res.json({ message: "Lead removed" });
};

module.exports = { createLead, getLeads, updateLead, deleteLead };
