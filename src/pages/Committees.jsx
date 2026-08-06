import { Globe, TrendingUp, Leaf, BookOpen, Cpu, HeartPulse } from 'lucide-react';

const Committees = () => {
  const committees = [
    { id: 1, title: 'İnsan Hakları', icon: <Globe size={32} color="var(--ted-red)" />, desc: 'Küresel mülteci krizleri ve temel insan haklarının korunmasına yönelik sürdürülebilir politikalar.' },
    { id: 2, title: 'Ekonomi', icon: <TrendingUp size={32} color="var(--ted-red)" />, desc: 'Enflasyonla mücadele, gelir adaletsizliği ve dijital para birimlerinin küresel piyasalara etkisi.' },
    { id: 3, title: 'Çevre', icon: <Leaf size={32} color="var(--ted-red)" />, desc: 'İklim krizine karşı yeşil enerji geçişi ve karbon ayak izini sıfırlama hedefleri.' },
    { id: 4, title: 'Eğitim', icon: <BookOpen size={32} color="var(--ted-red)" />, desc: 'Gelişmekte olan ülkelerde eğitime erişim fırsatları ve dijital eğitim altyapıları.' },
    { id: 5, title: 'Teknoloji', icon: <Cpu size={32} color="var(--ted-red)" />, desc: 'Yapay zeka etiği, siber güvenlik ve geleceğin iş gücünün dijital dönüşümü.' },
    { id: 6, title: 'Sağlık', icon: <HeartPulse size={32} color="var(--ted-red)" />, desc: 'Küresel salgınlara karşı uluslararası iş birliği ve sağlık hizmetlerine eşit erişim.' }
  ];

  return (
    <div className="container section-py">
      <h1 className="animate-fade-in stagger-1" style={{ fontSize: '4rem', marginBottom: '1.5rem', textAlign: 'center', letterSpacing: '-0.04em' }}>Komiteler</h1>
      <p className="animate-fade-in stagger-2" style={{ fontSize: '1.25rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
        TAKUF'27 kapsamında küresel ve ulusal meseleleri ele alacak, geleceğin liderlerine tartışma ortamı sunacak olan çalışma komitelerimiz.
      </p>
      
      <div className="animate-fade-in stagger-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
        {committees.map((com) => (
          <div key={com.id} className="glass-panel glass-panel-hover" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '1.5rem', display: 'inline-flex', padding: '1rem', backgroundColor: 'var(--ted-red-light)', borderRadius: 'var(--radius-lg)', width: 'fit-content' }}>
              {com.icon}
            </div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--ted-navy)' }}>{com.title}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', flex: 1, lineHeight: '1.7' }}>
              {com.desc}
            </p>
            <button className="btn btn-outline" style={{ width: '100%', marginTop: 'auto' }}>Gündemi İncele</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Committees;
