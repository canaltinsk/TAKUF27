import { useState, useEffect, useRef } from 'react';
import { collection, addDoc, deleteDoc, doc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { GALLERY_MAINTENANCE_MODE, ADMIN_UIDS } from '../config';
import { db } from '../firebase';
import { auth, getAdminStorage } from '../firebaseAdmin';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, LogOut, Image as ImageIcon, MessageSquare, Megaphone, Upload, Wrench } from 'lucide-react';

const ALLOWED_IMAGE_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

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

  // Gallery state
  const [imageFile, setImageFile] = useState(null);
  const [imageDesc, setImageDesc] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [gallery, setGallery] = useState([]);
  const fileInputRef = useRef(null);
  const uploadTaskRef = useRef(null);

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
              `Veri okuma yetkisi hatası (${colName}: ${err.code}). Aktif hesabınızın UID değeri: "${user.uid}" — Bu UID değerini Firestore güvenlik kurallarındaki REPLACE_WITH_ADMIN_UID yerine yazıp kuralları yayınlayın.`
            );
          }
        );

      unsubs = [
        subscribeCollection('announcements', setAnnouncements),
        subscribeCollection('messages', setMessages),
      ];

      if (!GALLERY_MAINTENANCE_MODE) {
        unsubs.push(subscribeCollection('gallery', setGallery));
      }
    });

    return () => {
      unsubscribeAuth();
      cleanupListeners();
      if (uploadTaskRef.current) {
        uploadTaskRef.current.cancel();
      }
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
    } catch (error) {
      console.error(`Error deleting from ${colName}:`, error);
      alert('Kayıt silinirken hata oluştu.');
    }
  };

  const handleDeleteGalleryItem = async (item) => {
    if (GALLERY_MAINTENANCE_MODE) return;
    if (!window.confirm('Bu fotoğrafı galeriden kalıcı olarak silmek istediğinize emin misiniz?')) return;
    try {
      const targetPath = item.storagePath || item.url;
      if (targetPath) {
        const [{ ref, deleteObject }, storage] = await Promise.all([
          import('firebase/storage'),
          getAdminStorage(),
        ]);
        try {
          await deleteObject(ref(storage, targetPath));
        } catch (storageErr) {
          if (storageErr.code !== 'storage/object-not-found') {
            throw storageErr;
          }
        }
      }
      await deleteDoc(doc(db, 'gallery', item.id));
    } catch (error) {
      console.error('Error deleting gallery item:', error);
      alert('Fotoğraf silinirken bir hata oluştu.');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setImageFile(null);
      return;
    }

    if (!ALLOWED_IMAGE_TYPES[file.type]) {
      alert('Yalnızca JPG, PNG veya WebP formatında görsel yükleyebilirsiniz.');
      e.target.value = '';
      setImageFile(null);
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      alert('Dosya boyutu en fazla 10 MB olabilir.');
      e.target.value = '';
      setImageFile(null);
      return;
    }

    setImageFile(file);
  };

  const handleImageUpload = async (e) => {
    e.preventDefault();
    if (GALLERY_MAINTENANCE_MODE || !imageFile || uploading) return;

    const ext = ALLOWED_IMAGE_TYPES[imageFile.type];
    if (!ext) {
      alert('Geçersiz dosya formatı.');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      const [{ ref, uploadBytesResumable, getDownloadURL, deleteObject }, storage] = await Promise.all([
        import('firebase/storage'),
        getAdminStorage(),
      ]);

      const uniqueId =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const storagePath = `gallery/${uniqueId}.${ext}`;
      const storageRef = ref(storage, storagePath);
      const uploadTask = uploadBytesResumable(storageRef, imageFile, {
        contentType: imageFile.type,
      });
      uploadTaskRef.current = uploadTask;

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progress);
        },
        (error) => {
          if (error.code !== 'storage/canceled') {
            console.error('Storage upload error:', error);
            alert('Yükleme hatası oluştu. Firebase Storage kurallarını kontrol edin.');
          }
          setUploading(false);
          setUploadProgress(0);
          uploadTaskRef.current = null;
        },
        async () => {
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            await addDoc(collection(db, 'gallery'), {
              url: downloadURL,
              storagePath: uploadTask.snapshot.ref.fullPath,
              description: imageDesc.trim(),
              createdAt: serverTimestamp(),
            });
            setImageFile(null);
            setImageDesc('');
            if (fileInputRef.current) {
              fileInputRef.current.value = '';
            }
          } catch (err) {
            console.error('Error saving gallery metadata:', err);
            try {
              await deleteObject(uploadTask.snapshot.ref);
            } catch {
              // Ignore cleanup failure
            }
            alert('Fotoğraf veritabanına kaydedilirken hata oluştu.');
          } finally {
            setUploading(false);
            setUploadProgress(0);
            uploadTaskRef.current = null;
          }
        }
      );
    } catch (err) {
      console.error('Error initializing storage:', err);
      alert('Depolama servisi başlatılamadı.');
      setUploading(false);
      setUploadProgress(0);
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
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'gallery'}
          className={`btn ${activeTab === 'gallery' ? 'btn-primary' : 'btn-outline'}`}
          style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
          onClick={() => setActiveTab('gallery')}
        >
          <ImageIcon size={18} />{' '}
          {GALLERY_MAINTENANCE_MODE ? 'Galeri (Bakımda)' : `Galeri Yükleme (${gallery.length})`}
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

        {activeTab === 'gallery' && (
          <div>
            {GALLERY_MAINTENANCE_MODE ? (
              <div
                role="status"
                style={{
                  textAlign: 'center',
                  padding: 'clamp(1.5rem, 4vw, 3rem)',
                  backgroundColor: 'var(--bg-color)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--ted-navy-light)',
                }}
              >
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--ted-red-light)',
                    color: 'var(--ted-red)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.25rem auto',
                  }}
                >
                  <Wrench size={28} />
                </div>
                <h2 style={{ color: 'var(--ted-navy)', marginBottom: '0.75rem', fontSize: '1.4rem' }}>
                  Galeri Modülü Bakım Modunda (Askıda)
                </h2>
                <p style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto', lineHeight: '1.7' }}>
                  Firebase depolama sınırları nedeniyle fotoğraf yükleme, okuma ve Storage bağlantıları geçici olarak
                  durdurulmuştur. Yeniden aktif etmek için <code>src/config.js</code> dosyasındaki{' '}
                  <code>GALLERY_MAINTENANCE_MODE</code> değerini <code>false</code> yapmanız yeterlidir.
                </p>
              </div>
            ) : (
              <>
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
                  <Upload size={24} color="var(--ted-red)" /> Fotoğraf Yükle
                </h2>
                <form
                  onSubmit={handleImageUpload}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}
                >
                  <div>
                    <label
                      htmlFor="gallery-file"
                      style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600, color: 'var(--ted-navy)' }}
                    >
                      Görsel Seçin (JPG, PNG veya WebP — Maks. 10 MB)
                    </label>
                    <input
                      ref={fileInputRef}
                      id="gallery-file"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      required
                      style={{ width: '100%', padding: '0.9rem', border: '1px dashed var(--border-color)' }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gallery-description"
                      style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 600, color: 'var(--ted-navy)' }}
                    >
                      Fotoğraf Açıklaması (İsteğe Bağlı)
                    </label>
                    <input
                      id="gallery-description"
                      type="text"
                      value={imageDesc}
                      onChange={(e) => setImageDesc(e.target.value)}
                      maxLength={500}
                      placeholder="Örn: TAKUF'26 Açılış Seremonisi"
                      style={{ width: '100%', padding: '0.75rem' }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={uploading || !imageFile}
                    style={{ alignSelf: 'flex-start' }}
                  >
                    {uploading ? `Yükleniyor... %${Math.round(uploadProgress)}` : 'Galeriye Ekle'}
                  </button>
                </form>

                <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1.5rem', fontSize: '1.5rem' }}>
                  Galerideki Fotoğraflar
                </h2>
                {gallery.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)' }}>Galeride henüz fotoğraf yok.</p>
                ) : (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(min(160px, 100%), 1fr))',
                      gap: '1rem',
                    }}
                  >
                    {gallery.map((g) => (
                      <div
                        key={g.id}
                        style={{
                          position: 'relative',
                          height: '160px',
                          borderRadius: 'var(--radius-sm)',
                          overflow: 'hidden',
                          border: '1px solid var(--ted-navy-light)',
                        }}
                      >
                        <img
                          src={g.url}
                          alt={g.description || 'Galeri fotoğrafı'}
                          loading="lazy"
                          decoding="async"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteGalleryItem(g)}
                          aria-label={g.description ? `"${g.description}" fotoğrafını sil` : 'Fotoğrafı sil'}
                          style={{
                            position: 'absolute',
                            top: '0.5rem',
                            right: '0.5rem',
                            backgroundColor: 'var(--surface)',
                            minWidth: '40px',
                            minHeight: '40px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '50%',
                            color: 'var(--ted-red)',
                            boxShadow: 'var(--shadow-sm)',
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
