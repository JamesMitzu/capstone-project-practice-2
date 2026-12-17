import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { getAnnouncements, createAnnouncement } from '../api/announcements';

export function useAnnouncements() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [announcements, setAnnouncements] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    getAnnouncements()
      .then((data) => setAnnouncements(data))
      .catch(() => setStatus('Cannot connect to backend'));

    const socket = io(import.meta.env.VITE_SOCKET_URL);

    socket.on('new_announcement', (newItem) => {
      setAnnouncements((prev) => [newItem, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;
    try {
      await createAnnouncement(title, message);
      setTitle('');
      setMessage('');
      setStatus('Posted!');
    } catch (err) {
      setStatus('Failed to post');
    }
  };

  return {
    title, setTitle,
    message, setMessage,
    announcements,
    status,
    handleSubmit,
  };
}