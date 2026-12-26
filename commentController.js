const Comment = require('../models/Comment');
const Ticket = require('../models/Ticket');

// @desc    Add a comment/reply to a ticket
// @route   POST /api/tickets/:ticketId/comments
// @access  Private (owner, assigned agent, or admin)
const addComment = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: 'Comment message is required' });

    const ticket = await Ticket.findById(req.params.ticketId);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });

    const isOwner = ticket.customer.toString() === req.user._id.toString();
    const isAssignedAgent =
      ticket.assignedAgent && ticket.assignedAgent.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAssignedAgent && !isAdmin) {
      return res.status(403).json({ message: 'You cannot comment on this ticket' });
    }

    const comment = await Comment.create({
      ticket: ticket._id,
      author: req.user._id,
      message,
    });

    const populated = await comment.populate('author', 'name role');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all comments for a ticket
// @route   GET /api/tickets/:ticketId/comments
// @access  Private
const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ ticket: req.params.ticketId })
      .populate('author', 'name role')
      .sort({ createdAt: 1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addComment, getComments };
