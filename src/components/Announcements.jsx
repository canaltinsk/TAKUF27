import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Bell } from 'lucide-react';

const formatAnnouncementDate = (createdAt) => {
  if (!createdAt) return '';
  if (typeof createdAt.toDate === 'function') {
    return createdAt.toDate().toLocaleDateString('tr-TR');
  }
  if (typeof createdAt.seconds === 'number') {
    return new Date(createdAt.seconds * 1000).toLocaleDateString('tr-TR');
  }
  return '';
};

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const items = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setAnnouncements(items);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching announcements: ', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (loading || announcements.length === 0) {
    return null;
  }

  return (
    <section className="section-py" style={{ backgroundColor: 'var(--bg-color)', position: 'relative', zIndex: 10 }}>
      <div className="container">
        <div className="flex items-center gap-2" style={{ marginBottom: '2rem', justifyContent: 'center' }}>
          <Bell color="var(--ted-red)" size={28} />
          <h2 style={{ fontSize: '2rem', color: 'var(--ted-navy)', margin: 0 }}>Duyurular</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
          {announcements.map((announcement) => {
            const formattedDate = formatAnnouncementDate(announcement.createdAt);
            return (
              <article
                key={announcement.id}
                className="glass-panel"
                style={{ padding: '1.5rem 2rem', borderLeft: '4px solid var(--ted-red)' }}
              >
                <div className="flex justify-between items-center flex-wrap gap-2" style={{ marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--ted-navy)', margin: 0 }}>{announcement.title}</h3>
                  {formattedDate && (
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{formattedDate}</span>
                  )}
                </div>
                <p style={{ color: 'var(--text-main)', margin: 0, lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                  {announcement.content}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Announcements;
