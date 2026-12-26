const Ticket = require('../models/Ticket');
const User = require('../models/User');

// @desc    Get dashboard statistics based on logged-in user's role
// @route   GET /api/dashboard/stats
// @access  Private
const getStats = async (req, res) => {
  try {
    const baseFilter = {};

    if (req.user.role === 'customer') {
      baseFilter.customer = req.user._id;
    } else if (req.user.role === 'agent') {
      baseFilter.assignedAgent = req.user._id;
    }

    const [total, open, inProgress, resolved, closed] = await Promise.all([
      Ticket.countDocuments(baseFilter),
      Ticket.countDocuments({ ...baseFilter, status: 'Open' }),
      Ticket.countDocuments({ ...baseFilter, status: 'In Progress' }),
      Ticket.countDocuments({ ...baseFilter, status: 'Resolved' }),
      Ticket.countDocuments({ ...baseFilter, status: 'Closed' }),
    ]);

    const stats = {
      totalTickets: total,
      open,
      inProgress,
      resolved,
      closed,
    };

    // Admin also gets user counts
    if (req.user.role === 'admin') {
      const [totalUsers, totalAgents, totalCustomers] = await Promise.all([
        User.countDocuments(),
        User.countDocuments({ role: 'agent' }),
        User.countDocuments({ role: 'customer' }),
      ]);
      stats.totalUsers = totalUsers;
      stats.totalAgents = totalAgents;
      stats.totalCustomers = totalCustomers;
      stats.unassigned = await Ticket.countDocuments({ assignedAgent: null });
    }

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStats };
