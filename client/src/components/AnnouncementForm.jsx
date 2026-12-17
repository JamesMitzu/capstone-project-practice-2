export default function AnnouncementForm({ title, setTitle, message, setMessage, onSubmit, status }) {
    return (
      <div>
        <p>{status}</p>
        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title - Halimbawa: Walang Pasok Bukas"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Message - Halimbawa: Walang pasok bukas dahil sa bagyo"
            rows={3}
          />
          <button type="submit">Post Announcement</button>
        </form>
      </div>
    );
  }