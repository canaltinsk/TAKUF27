const Committees = () => {
  return (
    <div className="container section-py">
      <h1 className="animate-fade-in stagger-1" style={{ fontSize: '4rem', marginBottom: '1.5rem', textAlign: 'center', letterSpacing: '-0.04em' }}>Komiteler</h1>
      <p className="animate-fade-in stagger-2" style={{ fontSize: '1.25rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
        TAKUF'27 kapsamında tartışılacak küresel ve ulusal meseleleri ele alacak olan komitelerimiz.
      </p>
      
      <div className="animate-fade-in stagger-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="glass-panel glass-panel-hover" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--ted-navy)' }}>Komite {i}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', flex: 1 }}>
              Gündem maddesi buraya yazılacak. Bu komitede ele alınacak konuların özeti bu alanda bulunacaktır.
            </p>
            <button className="btn btn-outline" style={{ width: '100%', marginTop: 'auto' }}>Gündemi İncele</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Committees;
