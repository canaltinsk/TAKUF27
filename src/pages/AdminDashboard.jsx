import { useState, useEffect } from 'react';
import { collection, addDoc, deleteDoc, doc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { db, auth, storage } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, LogOut, Image as ImageIcon, MessageSquare, Megaphone, Upload } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('announcements');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // State for Announcements
  const [announcements, setAnnouncements] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // State for Messages
  const [messages, setMessages] = useState([]);

  // State for Gallery
  const [imageFile, setImageFile] = useState(null);
  const [imageDesc, setImageDesc] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [gallery, setGallery] = useState([]);

  useEffect(() => {
    // Check authentication
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (!user) navigate('/takuf-yonetim');
      else setLoading(false);
    });

    // Fetch Announcements
    const qA = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'));
    const unsubA = onSnapshot(qA, (snap) => {
      setAnnouncements(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    // Fetch Messages
    const qM = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
    const unsubM = onSnapshot(qM, (snap) => {
      setMessages(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    // Fetch Gallery
    const qG = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    const unsubG = onSnapshot(qG, (snap) => {
      setGallery(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubscribeAuth();
      unsubA();
      unsubM();
      unsubG();
    };
  }, [navigate]);

  const handleLogout = () => {
    signOut(auth).then(() => navigate('/takuf-yonetim'));
  };

  const handleAddAnnouncement = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    try {
      await addDoc(collection(db, 'announcements'), { title, content, createdAt: serverTimestamp() });
      setTitle(''); setContent('');
    } catch (error) {
      console.error(error); alert("Hata oluştu.");
    }
  };

  const handleDeleteDoc = async (colName, id) => {
    if (window.confirm('Bu kaydı silmek istediğinize emin misiniz?')) {
      await deleteDoc(doc(db, colName, id));
    }
  };

  const handleImageUpload = async (e) => {
    e.preventDefault();
    if (!imageFile) return;

    const storageRef = ref(storage, `gallery/${Date.now()}_${imageFile.name}`);
    const uploadTask = uploadBytesResumable(storageRef, imageFile);

    uploadTask.on('state_changed', 
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
      }, 
      (error) => {
        console.error(error); alert('Yükleme hatası. (Storage kurallarını kontrol edin)');
        setUploadProgress(0);
      }, 
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        await addDoc(collection(db, 'gallery'), {
          url: downloadURL,
          description: imageDesc,
          createdAt: serverTimestamp()
        });
        setImageFile(null);
        setImageDesc('');
        setUploadProgress(0);
      }
    );
  };

  if (loading) return <div className="container section-py text-center">Yükleniyor...</div>;

  return (
    <div className="container section-py">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--ted-navy)', margin: 0 }}>Yönetim Paneli</h1>
        <button onClick={handleLogout} className="btn btn-outline" style={{ borderColor: 'var(--ted-red)', color: 'var(--ted-red)' }}>
          <LogOut size={18} /> Çıkış Yap
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        <button className={`btn ${activeTab === 'announcements' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('announcements')}>
          <Megaphone size={18} /> Duyurular
        </button>
        <button className={`btn ${activeTab === 'messages' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('messages')}>
          <MessageSquare size={18} /> Gelen Kutusu
        </button>
        <button className={`btn ${activeTab === 'gallery' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('gallery')}>
          <ImageIcon size={18} /> Galeri Yükleme
        </button>
      </div>

      {/* Tab Contents */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        
        {activeTab === 'announcements' && (
          <div>
            <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1.5rem', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Plus size={24} color="var(--ted-red)" /> Yeni Duyuru
            </h2>
            <form onSubmit={handleAddAnnouncement} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Başlık" className="form-input" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid #cbd5e1' }} />
              <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows="3" placeholder="İçerik" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid #cbd5e1' }}></textarea>
              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Yayınla</button>
            </form>

            <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>Mevcut Duyurular</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {announcements.map(a => (
                <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-sm)' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0' }}>{a.title}</h3>
                    <p style={{ margin: 0 }}>{a.content}</p>
                  </div>
                  <button onClick={() => handleDeleteDoc('announcements', a.id)} style={{ color: 'var(--ted-red)' }}><Trash2 size={18} /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div>
            <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>İletişim Mesajları</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {messages.length === 0 ? <p>Mesaj yok.</p> : messages.map(m => (
                <div key={m.id} style={{ padding: '1.5rem', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--radius-sm)', position: 'relative' }}>
                  <button onClick={() => handleDeleteDoc('messages', m.id)} style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--ted-red)' }}><Trash2 size={18} /></button>
                  <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--ted-navy)' }}>{m.name} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>({m.email})</span></h3>
                  <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{m.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div>
            <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1.5rem', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Upload size={24} color="var(--ted-red)" /> Fotoğraf Yükle
            </h2>
            <form onSubmit={handleImageUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
              <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} required style={{ padding: '1rem', border: '1px dashed var(--ted-navy-light)' }} />
              <input type="text" value={imageDesc} onChange={(e) => setImageDesc(e.target.value)} placeholder="Fotoğraf Açıklaması (İsteğe Bağlı)" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid #cbd5e1' }} />
              <button type="submit" className="btn btn-primary" disabled={uploadProgress > 0 && uploadProgress < 100} style={{ alignSelf: 'flex-start' }}>
                {uploadProgress > 0 && uploadProgress < 100 ? `Yükleniyor... %${Math.round(uploadProgress)}` : 'Galeriye Ekle'}
              </button>
            </form>

            <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>Galerideki Fotoğraflar</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
              {gallery.map(g => (
                <div key={g.id} style={{ position: 'relative', height: '150px', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                  <img src={g.url} alt="Gallery" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <button onClick={() => handleDeleteDoc('gallery', g.id)} style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', backgroundColor: 'var(--white)', padding: '0.5rem', borderRadius: '50%', color: 'var(--ted-red)' }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;
