const announcementModel = require('../models/announcement.model');

async function getAll(req, res) {
  try {
    const announcements = await announcementModel.getAllAnnouncements();
    res.json(announcements);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to get announcements' });
  }
}

async function create(req, res) {
  try {
    const { title, message } = req.body;

    if (!title || !title.trim() || !message || !message.trim()) {
      return res.status(400).json({ message: 'Title and message are required' });
    }

    const newAnnouncement = await announcementModel.createAnnouncement(
      title.trim(),
      message.trim()
    );

    const io = req.app.get('io');
    if (io) {
      io.emit('new_announcement', newAnnouncement);
    }

    res.status(201).json(newAnnouncement);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to save announcement' });
  }
}

module.exports = { getAll, create };