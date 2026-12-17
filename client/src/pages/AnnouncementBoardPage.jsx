import { useAnnouncements } from '../hooks/useAnnouncements';
import AnnouncementForm from '../components/AnnouncementForm';
import AnnouncementList from '../components/AnnouncementList';

export default function AnnouncementBoardPage() {
  const {
    title, setTitle,
    message, setMessage,
    announcements,
    status,
    handleSubmit,
  } = useAnnouncements();

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>Live Announcement Board</h1>
      <AnnouncementForm
        title={title}
        setTitle={setTitle}
        message={message}
        setMessage={setMessage}
        onSubmit={handleSubmit}
        status={status}
      />
      <AnnouncementList announcements={announcements} />
    </div>
  );
}