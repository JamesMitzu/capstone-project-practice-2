import api from './client';

export async function getAnnouncements() {
  const res = await api.get('/api/announcements');
  return res.data;
}

export async function createAnnouncement(title, message) {
  const res = await api.post('/api/announcements', { title, message });
  return res.data;
}
