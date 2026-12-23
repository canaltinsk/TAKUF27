import { useState, useEffect } from 'react';
import { collection, addDoc, deleteDoc, doc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { ADMIN_UIDS, clearAnnouncementsCache } from '../config';
import { db } from '../firebase';
import { auth } from '../firebaseAdmin';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, LogOut, MessageSquare, Megaphone } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('announcements');
  const [loading, setLoading] = useState(true);
  const [dataError, setDataError] = useState('');
  const navigate = useNavigate();

  // Announcements state
  const [announcements, setAnnouncements] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [savingAnnouncement, setSavingAnnouncement] = useState(false);

  // Messages state
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    let unsubs = [];

    const cleanupListeners = () => {
      unsubs.forEach((unsub) => unsub());
      unsubs = [];
    };

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      cleanupListeners();

      if (!user) {
        navigate('/takuf-yonetim', { replace: true });
        return;
      }

      if (!ADMIN_UIDS.includes(user.uid)) {
        signOut(auth).finally(() => navigate('/takuf-yonetim', { replace: true }));
        return;
      }

      setLoading(false);
      setDataError('');

      const subscribeCollection = (colName, setter) =>
        onSnapshot(
          query(collection(db, colName), orderBy('createdAt', 'desc')),
          (snap) => {
            setter(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
          },
          (err) => {
            console.error(`Error subscribing to ${colName}:`, err);
            setDataError(
              `Veri okuma yetkisi hatası (${colName}: ${err.code}). Aktif hesabınızın UID değeri: "${user.uid}"`
            );
          }
        );

      unsubs = [
        subscribeCollection('announcements', setAnnouncements),
        subscribeCollection('messages', setMessages),
      ];
    });

    return () => {
      unsubscribeAuth();
      cleanupListeners();
    };
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/takuf-yonetim', { replace: true });
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const handleAddAnnouncement = async (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle || !cleanContent || savingAnnouncement) return;

    setSavingAnnouncement(true);
    try {
      await addDoc(collection(db, 'announcements'), {
        title: cleanTitle,
        content: cleanContent,
        createdAt: serverTimestamp(),
      });
      clearAnnouncementsCache();
      setTitle('');
      setContent('');
    } catch (error) {
      console.error('Error adding announcement:', error);
      alert('Duyuru eklenirken bir hata oluştu. Yetki kurallarını kontrol edin.');
    } finally {
      setSavingAnnouncement(false);
    }
  };

  const handleDeleteDoc = async (colName, id) => {
    if (!window.confirm('Bu kaydı silmek istediğinize emin misiniz?')) return;
    try {
      await deleteDoc(doc(db, colName, id));
      if (colName === 'announcements') {
        clearAnnouncementsCache();
      }
    } catch (error) {
      console.error(`Error deleting from ${colName}:`, error);
      alert('Kayıt silinirken hata oluştu.');
    }
  };

  if (loading) {
    return (
      <div className="container section-py text-center" role="status">
        Yükleniyor...
      </div>
    );
  }

  return (
    <div className="container section-py">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <h1 style={{ fontSize: 'clamp(1.85rem, 4vw, 2.5rem)', color: 'var(--ted-navy)', margin: 0 }}>
          Yönetim Paneli
        </h1>
        <button
          type="button"
          onClick={handleLogout}
          className="btn btn-outline"
          style={{ borderColor: 'var(--ted-red)', color: 'var(--ted-red)' }}
        >
          <LogOut size={18} /> Çıkış Yap
        </button>
      </div>

      {dataError && (
        <div
          role="alert"
          style={{
            backgroundColor: 'var(--ted-red-light)',
            color: 'var(--ted-red)',
            padding: '1rem 1.25rem',
            borderRadius: 'var(--radius-sm)',
            marginBottom: '1.5rem',
          }}
        >
          {dataError}
        </div>
      )}

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Yönetim bölümleri"
        style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'announcements'}
          className={`btn ${activeTab === 'announcements' ? 'btn-primary' : 'btn-outline'}`}
          style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
          onClick={() => setActiveTab('announcements')}
        >
          <Megaphone size={18} /> Duyurular ({announcements.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'messages'}
          className={`btn ${activeTab === 'messages' ? 'btn-primary' : 'btn-outline'}`}
          style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
          onClick={() => setActiveTab('messages')}
        >
          <MessageSquare size={18} /> Gelen Kutusu ({messages.length})
        </button>
      </div>

      {/* Tab Contents */}
      <div className="glass-panel" style={{ padding: 'clamp(1.25rem, 4vw, 2rem)' }}>
        {activeTab === 'announcements' && (
          <div>
            <h2
              style={{
                color: 'var(--ted-navy)',
                marginBottom: '1.5rem',
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <Plus size={24} color="var(--ted-red)" /> Yeni Duyuru
            </h2>
            <form
              onSubmit={handleAddAnnouncement}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}
            >
              <div>
                <label
                  htmlFor="announcement-title"
                  style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600, color: 'var(--ted-navy)' }}
                >
                  Duyuru Başlığı
                </label>
                <input
                  id="announcement-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  maxLength={200}
                  placeholder="Örn: Başvuru Tarihleri Güncellendi"
                  style={{ width: '100%', padding: '0.75rem' }}
                />
              </div>
              <div>
                <label
                  htmlFor="announcement-content"
                  style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600, color: 'var(--ted-navy)' }}
                >
                  Duyuru İçeriği
                </label>
                <textarea
                  id="announcement-content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  maxLength={5000}
                  rows="4"
                  placeholder="Duyuru detaylarını yazın..."
                  style={{ width: '100%', padding: '0.75rem', resize: 'vertical' }}
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={savingAnnouncement} style={{ alignSelf: 'flex-start' }}>
                {savingAnnouncement ? 'Yayınlanıyor...' : 'Yayınla'}
              </button>
            </form>

            <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>Mevcut Duyurular</h2>
            {announcements.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>Henüz yayınlanmış bir duyuru bulunmuyor.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {announcements.map((a) => (
                  <div
                    key={a.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '1rem',
                      padding: '1.25rem',
                      backgroundColor: 'var(--bg-color)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--ted-navy-light)',
                    }}
                  >
                    <div>
                      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.15rem' }}>{a.title}</h3>
                      <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{a.content}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteDoc('announcements', a.id)}
                      aria-label={`"${a.title}" duyurusunu sil`}
                      style={{
                        color: 'var(--ted-red)',
                        backgroundColor: 'var(--ted-red-light)',
                        borderRadius: 'var(--radius-sm)',
                        minWidth: '44px',
                        minHeight: '44px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'messages' && (
          <div>
            <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>İletişim Mesajları</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {messages.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>Henüz gelen mesaj yok.</p>
              ) : (
                messages.map((m) => (
                  <div
                    key={m.id}
                    style={{
                      padding: '1.5rem',
                      paddingRight: '4rem',
                      backgroundColor: 'var(--bg-color)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--ted-navy-light)',
                      position: 'relative',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleDeleteDoc('messages', m.id)}
                      aria-label={`${m.name} tarafından gönderilen mesajı sil`}
                      style={{
                        position: 'absolute',
                        top: '0.85rem',
                        right: '0.85rem',
                        color: 'var(--ted-red)',
                        backgroundColor: 'var(--ted-red-light)',
                        borderRadius: 'var(--radius-sm)',
                        minWidth: '44px',
                        minHeight: '44px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--ted-navy)', wordBreak: 'break-word' }}>
                      {m.name}{' '}
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                        ({m.email})
                      </span>
                    </h3>
                    <p style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{m.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
