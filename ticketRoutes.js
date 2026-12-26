const express = require('express');
const router = express.Router();
const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicketStatus,
  assignTicket,
} = require('../controllers/ticketController');
const { addComment, getComments } = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/', protect, authorize('customer'), createTicket);
router.get('/', protect, getTickets);
router.get('/:id', protect, getTicketById);
router.put('/:id/status', protect, authorize('agent', 'admin'), updateTicketStatus);
router.put('/:id/assign', protect, authorize('admin'), assignTicket);

// Comments nested under a ticket
router.post('/:ticketId/comments', protect, addComment);
router.get('/:ticketId/comments', protect, getComments);

module.exports = router;
