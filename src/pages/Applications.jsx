import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Info } from 'lucide-react';

// Google Form bağlantıları hazır olduğunda buraya ekleyebilirsiniz:
const DELEGATE_FORM_URL = '';
const CHAIR_FORM_URL = '';

const Applications = () => {
  const [notice, setNotice] = useState('');

  const handleUnavailableClick = (roleName) => {
    setNotice(`${roleName} başvuru formu çok yakında aktif olacaktır. Duyuruları ana sayfadan takip edebilir veya sorularınız için bizimle iletişime geçebilirsiniz.`);
  };

  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">Başvurular</h1>
      <p className="page-subtitle animate-fade-in stagger-2">
        TAKUF&apos;27 ekibinin bir parçası olmak veya delege olarak katılmak için aşağıdan uygun olan formu doldurabilirsiniz.
      </p>

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="glass-panel"
          style={{
            maxWidth: '720px',
            margin: '0 auto 2.5rem auto',
            padding: '1.25rem 1.5rem',
            borderLeft: '4px solid var(--ted-red)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <Info size={22} color="var(--ted-red)" style={{ flexShrink: 0 }} />
          <p style={{ flex: 1, margin: 0, color: 'var(--text-main)', minWidth: '220px' }}>{notice}</p>
          <Link to="/iletisim" className="btn btn-outline" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
            İletişime Geç
          </Link>
        </div>
      )}

      <div className="animate-fade-in stagger-3" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '3rem' }}>
        <div className="glass-panel glass-panel-hover" style={{ padding: '3rem 2rem', textAlign: 'center', flex: '1 1 280px', maxWidth: '400px' }}>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--ted-navy)' }}>Delege Başvurusu</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', minHeight: '80px' }}>
            Komitelerde global meseleleri tartışmak, çözümler üretmek ve fikirlerinizi savunmak için hemen delege başvurusunu tamamlayın.
          </p>
          {DELEGATE_FORM_URL ? (
            <a
              href={DELEGATE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ width: '100%', fontSize: '1.1rem' }}
            >
              Google Form&apos;a Git <ExternalLink size={20} />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => handleUnavailableClick('Delege')}
              className="btn btn-primary"
              style={{ width: '100%', fontSize: '1.1rem' }}
            >
              Başvuru Formu (Yakında)
            </button>
          )}
        </div>

        <div className="glass-panel glass-panel-hover" style={{ padding: '3rem 2rem', textAlign: 'center', flex: '1 1 280px', maxWidth: '400px' }}>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--ted-navy)' }}>Komite Başkanı (Chair)</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', minHeight: '80px' }}>
            Komiteleri akademik bir çerçevede yönetmek ve tartışmalara liderlik etmek için Chair başvurunuzu yapabilirsiniz.
          </p>
          {CHAIR_FORM_URL ? (
            <a
              href={CHAIR_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ width: '100%', fontSize: '1.1rem' }}
            >
              Google Form&apos;a Git <ExternalLink size={20} />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => handleUnavailableClick('Komite Başkanı (Chair)')}
              className="btn btn-outline"
              style={{ width: '100%', fontSize: '1.1rem' }}
            >
              Başvuru Formu (Yakında)
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Applications;
