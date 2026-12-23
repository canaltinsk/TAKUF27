import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Wrench, ArrowLeft } from 'lucide-react';
import { GALLERY_MAINTENANCE_MODE } from '../config';
import { db } from '../firebase';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(!GALLERY_MAINTENANCE_MODE);
  const [error, setError] = useState('');

  useEffect(() => {
    if (GALLERY_MAINTENANCE_MODE) return;

    let isMounted = true;

    const fetchGallery = async () => {
      try {
        const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        if (!isMounted) return;
        const fetchedImages = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setImages(fetchedImages);
      } catch (err) {
        console.error('Error fetching gallery: ', err);
        if (isMounted) {
          setError('Galeri yüklenirken bir sorun oluştu. Lütfen daha sonra tekrar deneyin.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchGallery();
    return () => {
      isMounted = false;
    };
  }, []);

  if (GALLERY_MAINTENANCE_MODE) {
    return (
      <div className="container section-py">
        <h1 className="page-title animate-fade-in stagger-1">Galeri</h1>
        <p className="page-subtitle animate-fade-in stagger-2">Geçmiş yıllardan TAKUF kareleri.</p>

        <div
          role="status"
          className="glass-panel animate-fade-in stagger-3"
          style={{
            maxWidth: '640px',
            margin: '0 auto',
            padding: 'clamp(2rem, 5vw, 3.5rem)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              backgroundColor: 'var(--ted-red-light)',
              color: 'var(--ted-red)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto',
            }}
          >
            <Wrench size={34} />
          </div>

          <h2 style={{ fontSize: '1.75rem', color: 'var(--ted-navy)', marginBottom: '1rem' }}>
            Galeri Bölümü Bakımda
          </h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.75', marginBottom: '2rem', fontSize: '1.05rem' }}>
            Fotoğraf arşivimiz altyapı ve depolama güncellemesi nedeniyle geçici olarak bakım moduna alınmıştır.
            En kısa sürede geçmiş forumlarımızdan karelerle yeniden yayında olacaktır.
          </p>

          <Link to="/" className="btn btn-outline">
            <ArrowLeft size={18} /> Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">Galeri</h1>
      <p className="page-subtitle animate-fade-in stagger-2">Geçmiş yıllardan TAKUF kareleri.</p>

      {loading ? (
        <div role="status" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          Yükleniyor...
        </div>
      ) : error ? (
        <div role="alert" style={{ textAlign: 'center', padding: '3rem', color: 'var(--ted-red)' }}>
          {error}
        </div>
      ) : images.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          Henüz fotoğraf yüklenmedi.
        </div>
      ) : (
        <div
          className="animate-fade-in stagger-3"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))',
            gap: '1.5rem',
          }}
        >
          {images.map((img) => (
            <figure key={img.id} className="glass-panel glass-panel-hover" style={{ overflow: 'hidden', padding: 0, margin: 0 }}>
              <img
                src={img.url}
                alt={img.description || 'TAKUF Galeri karesi'}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '250px', objectFit: 'cover', display: 'block' }}
              />
              {img.description && (
                <figcaption
                  style={{
                    padding: '1rem',
                    backgroundColor: 'var(--bg-color)',
                    borderTop: '1px solid var(--ted-navy-light)',
                  }}
                >
                  <p style={{ margin: 0, color: 'var(--ted-navy)', fontWeight: 500, fontSize: '0.95rem' }}>
                    {img.description}
                  </p>
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
