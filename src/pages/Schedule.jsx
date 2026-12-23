import { useState } from 'react';
import { Clock, MapPin, Coffee, Users, Award, Sparkles } from 'lucide-react';

const scheduleDays = [
  {
    id: 'day1',
    label: '1. Gün',
    date: '15 Mayıs 2027, Cumartesi',
    items: [
      { time: '09:00', title: 'Kayıt ve Karşılama', desc: 'Delegelerin kayıt işlemleri, yaka kartı ve hoş geldin kitlerinin dağıtımı.', icon: <Users size={20} /> },
      { time: '10:30', title: 'Açılış Seremonisi', desc: 'Protokol konuşmaları, konuk konuşmacı oturumu ve forumun resmi açılışı.', icon: <MapPin size={20} /> },
      { time: '12:00', title: 'Öğle Arası', desc: 'Katılımcılar için yemek ve tanışma molası.', icon: <Coffee size={20} /> },
      { time: '13:30', title: '1. Komite Oturumu (Oryantasyon & Buzkıran)', desc: 'Komite üyelerinin tanışması, prosedür bilgilendirmesi ve takım çalışmaları.', icon: <Clock size={20} /> },
      { time: '15:30', title: 'Kahve Molası', desc: 'Delegeler arası sosyalleşme ve networking.', icon: <Coffee size={20} /> },
      { time: '16:00', title: '2. Komite Oturumu', desc: 'Komite gündem maddelerinin analiz edilmesi ve sorun tespiti.', icon: <Clock size={20} /> },
    ],
  },
  {
    id: 'day2',
    label: '2. Gün',
    date: '16 Mayıs 2027, Pazar',
    items: [
      { time: '09:30', title: '3. Komite Oturumu', desc: 'Tespit edilen sorunlara yönelik çözüm önerilerinin geliştirilmesi.', icon: <Clock size={20} /> },
      { time: '11:15', title: 'Kahve Molası', desc: 'Kısa dinlenme ve ara ikramlar.', icon: <Coffee size={20} /> },
      { time: '11:45', title: '4. Komite Oturumu', desc: 'Yasa ve çözüm taslaklarının (Resolution Paper) kaleme alınması.', icon: <Clock size={20} /> },
      { time: '13:15', title: 'Öğle Arası', desc: 'Yemek ve dinlenme molası.', icon: <Coffee size={20} /> },
      { time: '14:30', title: '5. Komite Oturumu', desc: 'Çözüm taslaklarının son haline getirilmesi ve Genel Kurul sunum hazırlığı.', icon: <Clock size={20} /> },
      { time: '17:00', title: 'Sosyal Etkinlik', desc: 'Forum katılımcılarına özel müzik ve networking buluşması.', icon: <Sparkles size={20} /> },
    ],
  },
  {
    id: 'day3',
    label: '3. Gün',
    date: '17 Mayıs 2027, Pazartesi',
    items: [
      { time: '09:30', title: 'Genel Kurul (1. Oturum)', desc: 'Komite çözüm taslaklarının tüm forum delegelerine sunulması ve soru-cevap.', icon: <Users size={20} /> },
      { time: '11:30', title: 'Kahve Molası', desc: 'Kısa dinlenme ve kulis görüşmeleri.', icon: <Coffee size={20} /> },
      { time: '12:00', title: 'Genel Kurul (2. Oturum) & Oylamalar', desc: 'Kalan komite taslaklarının tartışılması ve açık oylama süreçleri.', icon: <Clock size={20} /> },
      { time: '13:30', title: 'Öğle Arası', desc: 'Kapanış öncesi son öğle molası.', icon: <Coffee size={20} /> },
      { time: '15:00', title: 'Kapanış Seremonisi ve Sertifika Töreni', desc: 'Kapanış konuşmaları, katılım sertifikalarının takdimi ve toplu aile fotoğrafı.', icon: <Award size={20} /> },
    ],
  },
];

const Schedule = () => {
  const [activeDayId, setActiveDayId] = useState('day1');
  const activeDay = scheduleDays.find((d) => d.id === activeDayId) || scheduleDays[0];

  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">Etkinlik Takvimi</h1>
      <p className="page-subtitle animate-fade-in stagger-2">
        Üç gün sürecek olan forumumuzun taslak akışı. Günler arasında geçiş yaparak oturum detaylarını inceleyebilirsiniz.
      </p>

      {/* Day Selector Tabs */}
      <div
        role="tablist"
        aria-label="Forum günleri"
        className="animate-fade-in stagger-2"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.75rem',
          marginBottom: '2.5rem',
          flexWrap: 'wrap',
        }}
      >
        {scheduleDays.map((day) => {
          const isSelected = day.id === activeDayId;
          return (
            <button
              key={day.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveDayId(day.id)}
              className={`btn ${isSelected ? 'btn-primary' : 'btn-outline'}`}
              style={{ minWidth: '140px' }}
            >
              {day.label}
            </button>
          );
        })}
      </div>

      <div
        className="glass-panel animate-fade-in stagger-3"
        style={{ padding: 'clamp(1.5rem, 5vw, 3rem)', maxWidth: '820px', margin: '0 auto' }}
      >
        <h2 style={{ color: 'var(--ted-navy)', fontSize: '1.65rem', marginBottom: '2.75rem', textAlign: 'center' }}>
          {activeDay.label} — {activeDay.date}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {activeDay.items.map((item, index) => (
            <div key={`${activeDay.id}-${item.time}`} style={{ display: 'flex', gap: 'clamp(1rem, 4vw, 2rem)', alignItems: 'flex-start' }}>
              {/* Icon & Vertical Line */}
              <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {index !== activeDay.items.length - 1 && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '48px',
                      bottom: '-2.5rem',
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
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.5rem',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--ted-navy)', margin: 0 }}>{item.title}</h3>
                  <span
                    style={{
                      fontWeight: 800,
                      color: 'var(--ted-red)',
                      fontSize: '1.05rem',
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
