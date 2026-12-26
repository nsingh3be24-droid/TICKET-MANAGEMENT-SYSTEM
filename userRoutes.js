const express = require('express');
const router = express.Router();
const { getUsers, getAgents, updateUserRole, deleteUser } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// All routes below require a logged-in admin
router.get('/', protect, authorize('admin'), getUsers);
router.get('/agents', protect, authorize('admin'), getAgents);
router.put('/:id/role', protect, authorize('admin'), updateUserRole);
router.delete('/:id', protect, authorize('admin'), deleteUser);

module.exports = router;
