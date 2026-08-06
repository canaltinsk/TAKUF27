import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Bell } from 'lucide-react';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Create a query against the collection 'announcements' ordered by date
    const q = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'));
    
    // Listen for real-time updates
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const announcementsArray = [];
      querySnapshot.forEach((doc) => {
        announcementsArray.push({ id: doc.id, ...doc.data() });
      });
      setAnnouncements(announcementsArray);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching announcements: ", error);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ color: 'var(--ted-navy)' }}>Duyurular yükleniyor...</div>
      </div>
    );
  }

  if (announcements.length === 0) {
    return null; // Don't show the section if there are no announcements
  }

  return (
    <section className="section-py" style={{ backgroundColor: 'var(--bg-color)', position: 'relative', zIndex: 10 }}>
      <div className="container">
        <div className="flex items-center gap-2" style={{ marginBottom: '2rem', justifyContent: 'center' }}>
          <Bell color="var(--ted-red)" size={28} />
          <h2 style={{ fontSize: '2rem', color: 'var(--ted-navy)', margin: 0 }}>Duyurular</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
          {announcements.map((announcement) => (
            <div key={announcement.id} className="glass-panel" style={{ padding: '1.5rem 2rem', borderLeft: '4px solid var(--ted-red)' }}>
              <div className="flex justify-between items-center flex-wrap gap-2" style={{ marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--ted-navy)', margin: 0 }}>{announcement.title}</h3>
                {announcement.createdAt && (
                  <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    {new Date(announcement.createdAt.seconds * 1000).toLocaleDateString('tr-TR')}
                  </span>
                )}
              </div>
              <p style={{ color: 'var(--text-main)', margin: 0, lineHeight: '1.6' }}>
                {announcement.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Announcements;
