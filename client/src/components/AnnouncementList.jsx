import AnnouncementCard from './AnnouncementCard';

export default function AnnouncementList({ announcements }) {
  return (
    <div>
      <h2>All Announcements</h2>
      {announcements.map((item) => (
        <AnnouncementCard key={item.id} item={item} />
      ))}
    </div>
  );
}