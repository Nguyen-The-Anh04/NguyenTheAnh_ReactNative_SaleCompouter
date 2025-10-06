const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');

router.get('/:userId', notificationController.getNotificationsByUser);
router.post('/read', notificationController.markAsRead);
router.post('/create', notificationController.createNotification);

module.exports = router;
