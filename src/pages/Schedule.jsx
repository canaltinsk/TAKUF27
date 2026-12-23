import { Clock, MapPin, Coffee, Users } from 'lucide-react';

const scheduleData = [
  { time: '09:00', title: 'Kayıt ve Karşılama', desc: 'Delegelerin kayıt işlemleri ve yaka kartı dağıtımı.', icon: <Users size={20} /> },
  { time: '10:30', title: 'Açılış Seremonisi', desc: 'Protokol konuşmaları ve forumun resmi açılışı.', icon: <MapPin size={20} /> },
  { time: '12:00', title: 'Öğle Arası', desc: 'Katılımcılar için yemek ve dinlenme molası.', icon: <Coffee size={20} /> },
  { time: '13:30', title: 'Komite Oturumları 1', desc: 'Komitelerin toplanması ve ilk oryantasyon çalışmaları.', icon: <Clock size={20} /> },
  { time: '16:00', title: 'Kahve Molası', desc: 'Delegeler arası sosyalleşme ve networking.', icon: <Coffee size={20} /> },
  { time: '16:30', title: 'Komite Oturumları 2', desc: 'Gündem maddelerinin tartışılmaya başlanması.', icon: <Clock size={20} /> },
];

const Schedule = () => {
  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">Etkinlik Takvimi</h1>
      <p className="page-subtitle animate-fade-in stagger-2">
        Üç gün sürecek olan forumumuzun detaylı programı. (Şu an 1. Gün programı listelenmektedir).
      </p>

      <div className="glass-panel animate-fade-in stagger-3" style={{ padding: 'clamp(1.5rem, 5vw, 3rem)', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ color: 'var(--ted-navy)', fontSize: '1.75rem', marginBottom: '3rem', textAlign: 'center' }}>
          1. Gün (15 Mayıs 2027)
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {scheduleData.map((item, index) => (
            <div key={item.time} style={{ display: 'flex', gap: 'clamp(1rem, 4vw, 2rem)', alignItems: 'flex-start' }}>
              {/* Icon & Vertical Line */}
              <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {index !== scheduleData.length - 1 && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '48px',
                      bottom: '-3rem',
                      width: '2px',
                      backgroundColor: 'var(--ted-navy-light)',
                      zIndex: 1,
                    }}
                  />
                )}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--ted-red)',
                    color: 'var(--on-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-glow-red)',
                    zIndex: 2,
                  }}
                >
                  {item.icon}
                </div>
              </div>

              {/* Content */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: 'var(--surface-subtle)',
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--ted-navy-light)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--ted-navy)', margin: 0 }}>{item.title}</h3>
                  <span
                    style={{
                      fontWeight: 800,
                      color: 'var(--ted-red)',
                      fontSize: '1.1rem',
                      backgroundColor: 'var(--ted-red-light)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '1rem',
                    }}
                  >
                    {item.time}
                  </span>
                </div>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
