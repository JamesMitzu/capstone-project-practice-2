export default function AnnouncementCard({ item }) {
    return (
      <div style={{ border: '1px solid #ddd', padding: '12px', marginBottom: '10px', borderRadius: '8px' }}>
        <strong>{item.title}</strong>
        <p>{item.message}</p>
        <small>{new Date(item.created_at).toLocaleString()}</small>
      </div>
    );
  }