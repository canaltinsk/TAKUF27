import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedImages = [];
        querySnapshot.forEach((doc) => {
          fetchedImages.push({ id: doc.id, ...doc.data() });
        });
        setImages(fetchedImages);
      } catch (error) {
        console.error("Error fetching gallery: ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">Galeri</h1>
      <p className="page-subtitle animate-fade-in stagger-2">Geçmiş yıllardan TAKUF kareleri.</p>
      
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>Yükleniyor...</div>
      ) : images.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>Henüz fotoğraf yüklenmedi.</div>
      ) : (
        <div className="animate-fade-in stagger-3" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: '1.5rem' 
        }}>
          {images.map((img) => (
            <div key={img.id} className="glass-panel glass-panel-hover" style={{ overflow: 'hidden', padding: 0 }}>
              <img 
                src={img.url} 
                alt={img.description || 'TAKUF Galeri'} 
                style={{ width: '100%', height: '250px', objectFit: 'cover', display: 'block' }} 
              />
              {img.description && (
                <div style={{ padding: '1rem', backgroundColor: 'var(--bg-color)', borderTop: '1px solid var(--ted-navy-light)' }}>
                  <p style={{ margin: 0, color: 'var(--ted-navy)', fontWeight: 500, fontSize: '0.95rem' }}>{img.description}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;
