import { ExternalLink } from 'lucide-react';

const Applications = () => {
  return (
    <div className="container section-py">
      <h1 className="animate-fade-in stagger-1" style={{ fontSize: '4rem', marginBottom: '1.5rem', textAlign: 'center', letterSpacing: '-0.04em' }}>Başvurular</h1>
      <p className="animate-fade-in stagger-2" style={{ fontSize: '1.25rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
        TAKUF'27 ekibinin bir parçası olmak veya delege olarak katılmak için aşağıdan uygun olan formu doldurabilirsiniz.
      </p>

      <div className="animate-fade-in stagger-3" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '3rem' }}>
        
        <div className="glass-panel glass-panel-hover" style={{ padding: '3rem 2rem', textAlign: 'center', flex: '1 1 350px', maxWidth: '400px' }}>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--ted-navy)' }}>Delege Başvurusu</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', minHeight: '80px' }}>Komitelerde global meseleleri tartışmak, çözümler üretmek ve fikirlerinizi savunmak için hemen delege başvurusunu tamamlayın.</p>
          <a href="#" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem' }}>
            Google Form'a Git <ExternalLink size={20} />
          </a>
        </div>

        <div className="glass-panel glass-panel-hover" style={{ padding: '3rem 2rem', textAlign: 'center', flex: '1 1 350px', maxWidth: '400px' }}>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--ted-navy)' }}>Komite Başkanı (Chair)</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', minHeight: '80px' }}>Komiteleri akademik bir çerçevede yönetmek ve tartışmalara liderlik etmek için Chair başvurunuzu yapabilirsiniz.</p>
          <a href="#" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ width: '100%', fontSize: '1.1rem', backgroundColor: 'rgba(255,255,255,0.7)' }}>
            Google Form'a Git <ExternalLink size={20} />
          </a>
        </div>

      </div>
    </div>
  );
};

export default Applications;
