import { useState, useEffect } from 'react';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { ANNOUNCEMENTS_CACHE_KEY, ANNOUNCEMENTS_CACHE_TTL_MS } from '../config';
import { Bell } from 'lucide-react';

const formatAnnouncementDate = (createdAt, dateMs) => {
  if (typeof dateMs === 'number') {
    return new Date(dateMs).toLocaleDateString('tr-TR');
  }
  if (!createdAt) return '';
  if (typeof createdAt.toDate === 'function') {
    return createdAt.toDate().toLocaleDateString('tr-TR');
  }
  if (typeof createdAt.seconds === 'number') {
    return new Date(createdAt.seconds * 1000).toLocaleDateString('tr-TR');
  }
  return '';
};

const readCachedAnnouncements = () => {
  try {
    const raw = sessionStorage.getItem(ANNOUNCEMENTS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.items) || typeof parsed.timestamp !== 'number') {
      return null;
    }
    if (Date.now() - parsed.timestamp > ANNOUNCEMENTS_CACHE_TTL_MS) {
      return null;
    }
    return parsed.items;
  } catch {
    return null;
  }
};

const writeCachedAnnouncements = (items) => {
  try {
    sessionStorage.setItem(
      ANNOUNCEMENTS_CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), items })
    );
  } catch {
    // Ignore storage quota / privacy errors
  }
};

const Announcements = () => {
  const [announcements, setAnnouncements] = useState(() => readCachedAnnouncements() || []);
  const [loading, setLoading] = useState(() => readCachedAnnouncements() === null);

  useEffect(() => {
    const cached = readCachedAnnouncements();
    if (cached !== null) {
      setAnnouncements(cached);
      setLoading(false);
      return;
    }

    let isMounted = true;

    const fetchAnnouncements = async () => {
      try {
        const q = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        if (!isMounted) return;
        const items = snap.docs.map((d) => {
          const data = d.data();
          const dateMs =
            typeof data.createdAt?.toMillis === 'function'
              ? data.createdAt.toMillis()
              : typeof data.createdAt?.seconds === 'number'
                ? data.createdAt.seconds * 1000
                : null;
          return {
            id: d.id,
            title: data.title,
            content: data.content,
            dateMs,
          };
        });
        setAnnouncements(items);
        writeCachedAnnouncements(items);
      } catch (error) {
        console.error('Error fetching announcements: ', error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchAnnouncements();
    return () => {
      isMounted = false;
    };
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
            const formattedDate = formatAnnouncementDate(announcement.createdAt, announcement.dateMs);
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
