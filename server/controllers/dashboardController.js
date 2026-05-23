const Activity = require("../models/Activity");
const Lead = require("../models/Lead");
const Task = require("../models/Task");

const getDashboard = async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  const tasks = await Task.find().sort({ createdAt: -1 });
  const recentActivities = await Activity.find()
    .sort({ createdAt: -1 })
    .limit(8)
    .populate("user", "name");

  const totalLeads = leads.length;
  const convertedLeads = leads.filter((lead) => lead.leadStatus === "Won").length;
  const pendingFollowUps = leads.filter((lead) => {
    if (!lead.nextFollowUpDate || lead.leadStatus === "Won" || lead.leadStatus === "Lost") {
      return false;
    }
    return new Date(lead.nextFollowUpDate) >= new Date();
  }).length;
  const monthlyRevenue = leads
    .filter((lead) => lead.leadStatus === "Won")
    .reduce((sum, lead) => sum + Number(lead.estimatedRevenue || 0), 0);

  const leadStatus = ["New", "Interested", "Negotiation", "Won", "Lost"].map(
    (status) => ({
      status,
      count: leads.filter((lead) => lead.leadStatus === status).length,
    })
  );

  const teamMap = leads.reduce((acc, lead) => {
    acc[lead.assignedEmployee] = acc[lead.assignedEmployee] || {
      name: lead.assignedEmployee,
      leads: 0,
      won: 0,
      revenue: 0,
    };
    acc[lead.assignedEmployee].leads += 1;
    if (lead.leadStatus === "Won") {
      acc[lead.assignedEmployee].won += 1;
      acc[lead.assignedEmployee].revenue += Number(lead.estimatedRevenue || 0);
    }
    return acc;
  }, {});

  res.json({
    stats: {
      totalLeads,
      convertedLeads,
      pendingFollowUps,
      monthlyRevenue,
      openTasks: tasks.filter((task) => task.status !== "Completed").length,
    },
    leadStatus,
    teamPerformance: Object.values(teamMap),
    recentActivities,
  });
};

module.exports = { getDashboard };
