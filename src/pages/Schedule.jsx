const Schedule = () => {
  return (
    <div className="container section-py">
      <h1 className="animate-fade-in stagger-1" style={{ fontSize: '4rem', marginBottom: '3rem', textAlign: 'center', letterSpacing: '-0.04em' }}>Etkinlik Takvimi</h1>
      
      <div className="glass-panel animate-fade-in stagger-2" style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto' }}>
        <h3 style={{ color: 'var(--ted-navy)', fontSize: '1.5rem', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '2px solid rgba(0, 32, 91, 0.1)' }}>1. Gün (15 Mayıs)</h3>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <li style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, color: 'var(--ted-red)', fontSize: '1.25rem', width: '90px' }}>09:00</span>
            <span style={{ fontSize: '1.1rem', color: 'var(--text-main)', fontWeight: 500 }}>Kayıt ve Karşılama</span>
          </li>
          <li style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, color: 'var(--ted-red)', fontSize: '1.25rem', width: '90px' }}>10:30</span>
            <span style={{ fontSize: '1.1rem', color: 'var(--text-main)', fontWeight: 500 }}>Açılış Seremonisi</span>
          </li>
          <li style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, color: 'var(--ted-red)', fontSize: '1.25rem', width: '90px' }}>12:00</span>
            <span style={{ fontSize: '1.1rem', color: 'var(--text-main)', fontWeight: 500 }}>Komite Oturumları (Oryantasyon)</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Schedule;
