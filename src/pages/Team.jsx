const Team = () => {
  return (
    <div className="container section-py">
      <h1 className="animate-fade-in stagger-1" style={{ fontSize: '4rem', marginBottom: '1.5rem', textAlign: 'center', letterSpacing: '-0.04em' }}>Ekibimiz</h1>
      <p className="animate-fade-in stagger-2" style={{ fontSize: '1.25rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
        TAKUF'27 organizasyonunu hayata geçiren Yürütme Kurulu ve Organizasyon Ekibi ile tanışın.
      </p>
      
      <div className="animate-fade-in stagger-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '3rem' }}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="glass-panel glass-panel-hover" style={{ padding: '2.5rem 1.5rem', textAlign: 'center' }}>
            <div style={{ width: '130px', height: '130px', borderRadius: '50%', backgroundColor: 'var(--ted-navy-light)', margin: '0 auto 1.5rem auto', boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.1)' }}></div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', color: 'var(--ted-navy)' }}>Ad Soyad</h3>
            <p style={{ color: 'var(--ted-red)', fontWeight: 600 }}>Unvan (Örn: Head of PR)</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
