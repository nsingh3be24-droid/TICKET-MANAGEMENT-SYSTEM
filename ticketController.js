const Ticket = require('../models/Ticket');

// @desc    Create a new ticket (customer only)
// @route   POST /api/tickets
// @access  Private/Customer
const createTicket = async (req, res) => {
  try {
    const { title, description, category, priority } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const ticket = await Ticket.create({
      title,
      description,
      category,
      priority,
      customer: req.user._id,
    });

    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get tickets - filtered based on the logged-in user's role
//          Admin      -> all tickets
//          Agent      -> tickets assigned to them
//          Customer   -> tickets they created
//          Also supports search & filter query params
// @route   GET /api/tickets
// @access  Private
const getTickets = async (req, res) => {
  try {
    const { status, priority, category, search, fromDate, toDate } = req.query;
    const filter = {};

    // Role-based visibility
    if (req.user.role === 'customer') {
      filter.customer = req.user._id;
    } else if (req.user.role === 'agent') {
      filter.assignedAgent = req.user._id;
    }
    // admin sees everything -> no extra filter

    // Optional filters
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;

    if (fromDate || toDate) {
      filter.createdAt = {};
      if (fromDate) filter.createdAt.$gte = new Date(fromDate);
      if (toDate) filter.createdAt.$lte = new Date(toDate);
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const tickets = await Ticket.find(filter)
      .populate('customer', 'name email')
      .populate('assignedAgent', 'name email')
      .sort({ createdAt: -1 });

    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single ticket by id
// @route   GET /api/tickets/:id
// @access  Private (must own ticket, be assigned agent, or be admin)
const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate('customer', 'name email')
      .populate('assignedAgent', 'name email');

    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    const isOwner = ticket.customer._id.toString() === req.user._id.toString();
    const isAssignedAgent =
      ticket.assignedAgent && ticket.assignedAgent._id.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAssignedAgent && !isAdmin) {
      return res.status(403).json({ message: 'You do not have access to this ticket' });
    }

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update ticket status (agent assigned to it, or admin)
// @route   PUT /api/tickets/:id/status
// @access  Private/Agent,Admin
const updateTicketStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Open', 'In Progress', 'Resolved', 'Closed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    const isAssignedAgent =
      ticket.assignedAgent && ticket.assignedAgent.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isAssignedAgent && !isAdmin) {
      return res.status(403).json({ message: 'Only the assigned agent or an admin can update status' });
    }

    ticket.status = status;
    await ticket.save();

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Assign a ticket to a support agent (admin only)
// @route   PUT /api/tickets/:id/assign
// @access  Private/Admin
const assignTicket = async (req, res) => {
  try {
    const { agentId } = req.body;

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    ticket.assignedAgent = agentId;
    if (ticket.status === 'Open') ticket.status = 'In Progress';
    await ticket.save();

    const updated = await Ticket.findById(ticket._id)
      .populate('customer', 'name email')
      .populate('assignedAgent', 'name email');

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicketStatus,
  assignTicket,
};
