import { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { galleryItems } from '../data/galleryData';

const resolveGalleryUrl = (fileName) => {
  if (/^https?:\/\//i.test(fileName)) return fileName;
  return `${import.meta.env.BASE_URL}gallery/${fileName}`;
};

const Gallery = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Tümü');

  const categories = ['Tümü', ...Array.from(new Set(galleryItems.map((i) => i.category).filter(Boolean)))];
  const filteredItems =
    activeCategory === 'Tümü'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">Galeri</h1>
      <p className="page-subtitle animate-fade-in stagger-2">
        Geçmiş forumlarımızdan ve hazırlık sürecimizden TAKUF kareleri.
      </p>

      {categories.length > 2 && (
        <div
          className="animate-fade-in stagger-2"
          style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '0.55rem 1.35rem', fontSize: '0.95rem' }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          Henüz fotoğraf eklenmedi.
        </div>
      ) : (
        <div
          className="animate-fade-in stagger-3"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))',
            gap: '1.75rem',
          }}
        >
          {filteredItems.map((item) => {
            const imgUrl = resolveGalleryUrl(item.fileName);
            return (
              <figure
                key={item.id}
                className="glass-panel glass-panel-hover"
                style={{ overflow: 'hidden', padding: 0, margin: 0, display: 'flex', flexDirection: 'column' }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem({ ...item, imgUrl })}
                  aria-label={`${item.title} fotoğrafını büyüt`}
                  style={{
                    position: 'relative',
                    width: '100%',
                    padding: 0,
                    display: 'block',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={imgUrl}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      bottom: '0.75rem',
                      right: '0.75rem',
                      backgroundColor: 'rgba(15, 23, 42, 0.72)',
                      color: '#ffffff',
                      borderRadius: '50%',
                      width: '36px',
                      height: '36px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ZoomIn size={18} />
                  </span>
                </button>

                <figcaption
                  style={{
                    padding: '1rem 1.25rem',
                    backgroundColor: 'var(--bg-color)',
                    borderTop: '1px solid var(--ted-navy-light)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <span style={{ color: 'var(--ted-navy)', fontWeight: 600, fontSize: '0.98rem' }}>{item.title}</span>
                  {item.category && (
                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--ted-red)',
                        backgroundColor: 'var(--ted-red-light)',
                        padding: '0.2rem 0.65rem',
                        borderRadius: 'var(--radius-full)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.category}
                    </span>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedItem(null)}
            aria-label="Görseli kapat"
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '1.5rem',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.16)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={24} />
          </button>

          <img
            src={selectedItem.imgUrl}
            alt={selectedItem.title}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 'min(1000px, 92vw)',
              maxHeight: '78dvh',
              borderRadius: 'var(--radius-md)',
              objectFit: 'contain',
              boxShadow: '0 24px 48px rgba(0, 0, 0, 0.5)',
            }}
          />
          <p style={{ color: '#ffffff', marginTop: '1rem', fontWeight: 600, fontSize: '1.1rem', textAlign: 'center' }}>
            {selectedItem.title}
          </p>
        </div>
      )}
    </div>
  );
};

export default Gallery;
