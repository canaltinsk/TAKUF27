import { useState, useEffect } from 'react';
import { collection, addDoc, deleteDoc, doc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { db, auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, LogOut } from 'lucide-react';

const AdminDashboard = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate('/takuf-yonetim');
      } else {
        setLoading(false);
      }
    });

    // Fetch announcements
    const q = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'));
    const unsubscribeData = onSnapshot(q, (querySnapshot) => {
      const announcementsArray = [];
      querySnapshot.forEach((document) => {
        announcementsArray.push({ id: document.id, ...document.data() });
      });
      setAnnouncements(announcementsArray);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeData();
    };
  }, [navigate]);

  const handleAddAnnouncement = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    try {
      await addDoc(collection(db, 'announcements'), {
        title,
        content,
        createdAt: serverTimestamp()
      });
      setTitle('');
      setContent('');
    } catch (error) {
      console.error("Error adding announcement: ", error);
      alert("Duyuru eklenirken hata oluştu.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bu duyuruyu silmek istediğinize emin misiniz?')) {
      try {
        await deleteDoc(doc(db, 'announcements', id));
      } catch (error) {
        console.error("Error deleting announcement: ", error);
      }
    }
  };

  const handleLogout = () => {
    signOut(auth).then(() => {
      navigate('/takuf-yonetim');
    });
  };

  if (loading) return <div className="container section-py text-center">Yükleniyor...</div>;

  return (
    <div className="container section-py">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--ted-navy)', margin: 0 }}>Yönetim Paneli</h1>
        <button onClick={handleLogout} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderColor: 'var(--ted-red)', color: 'var(--ted-red)' }}>
          <LogOut size={18} /> Çıkış Yap
        </button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem' }}>
        
        {/* Add Announcement Form */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1.5rem', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={24} color="var(--ted-red)" /> Yeni Duyuru Ekle
          </h2>
          <form onSubmit={handleAddAnnouncement} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-main)', fontWeight: 500 }}>Başlık</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid #cbd5e1', outline: 'none' }}
                placeholder="Örn: Konaklama Bilgilendirmesi"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-main)', fontWeight: 500 }}>İçerik</label>
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows="4"
                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid #cbd5e1', outline: 'none', resize: 'vertical' }}
                placeholder="Duyuru metnini buraya yazın..."
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              Yayınla
            </button>
          </form>
        </div>

        {/* Announcements List */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>Mevcut Duyurular</h2>
          
          {announcements.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Henüz yayınlanmış bir duyuru yok.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {announcements.map((announcement) => (
                <div key={announcement.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '1rem', backgroundColor: 'var(--white)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(0,0,0,0.05)', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--ted-navy)', margin: '0 0 0.5rem 0' }}>{announcement.title}</h3>
                    <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', margin: 0, whiteSpace: 'pre-wrap' }}>{announcement.content}</p>
                    {announcement.createdAt && (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.5rem' }}>
                        {new Date(announcement.createdAt.seconds * 1000).toLocaleString('tr-TR')}
                      </span>
                    )}
                  </div>
                  <button 
                    onClick={() => handleDelete(announcement.id)}
                    style={{ backgroundColor: 'var(--ted-red-light)', color: 'var(--ted-red)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                    title="Sil"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
