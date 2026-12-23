import { User } from 'lucide-react';

const teamMembers = [
  { id: 1, name: 'Ahmet Yılmaz', role: 'Genel Sekreter' },
  { id: 2, name: 'Zeynep Kaya', role: 'Başkan (President)' },
  { id: 3, name: 'Can Demir', role: 'Head of PR' },
  { id: 4, name: 'Elif Çelik', role: 'Head of IT' },
  { id: 5, name: 'Burak Şahin', role: 'Finans Direktörü' },
  { id: 6, name: 'Deniz Arslan', role: 'Sponsorluk Sorumlusu' },
  { id: 7, name: 'Cem Yıldız', role: 'Lojistik Koordinatörü' },
  { id: 8, name: 'Aylin Öztürk', role: 'Etkinlik Yöneticisi' },
];

const Team = () => {
  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">Ekibimiz</h1>
      <p className="page-subtitle animate-fade-in stagger-2">
        Aylarca süren hazırlık sürecinin arkasındaki vizyoner isimler. TAKUF&apos;27 organizasyonunu hayata geçiren
        Yürütme Kurulu ve Organizasyon Ekibi ile tanışın.
      </p>

      <div
        className="animate-fade-in stagger-3"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: '3rem' }}
      >
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="glass-panel glass-panel-hover"
            style={{ padding: '2.5rem 1.5rem', textAlign: 'center', transition: 'all 0.3s ease' }}
          >
            <div
              style={{
                width: '130px',
                height: '130px',
                borderRadius: '50%',
                backgroundColor: 'var(--surface)',
                border: '4px solid var(--ted-navy-light)',
                margin: '0 auto 1.5rem auto',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
              }}
            >
              <User size={48} opacity={0.35} />
            </div>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', color: 'var(--ted-navy)' }}>{member.name}</h2>
            <p style={{ color: 'var(--ted-red)', fontWeight: 600, fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
