const express = require('express');
const router = express.Router();
const announcementController = require('../controllers/announcement.controller');

router.get('/', announcementController.getAll);
router.post('/', announcementController.create);

module.exports = router;