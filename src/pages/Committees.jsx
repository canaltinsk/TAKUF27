import { useState } from 'react';
import { Globe, TrendingUp, Leaf, BookOpen, Cpu, HeartPulse, ChevronDown, ChevronUp } from 'lucide-react';

const committees = [
  {
    id: 1,
    title: 'İnsan Hakları',
    icon: <Globe size={32} color="var(--ted-red)" />,
    desc: 'Küresel mülteci krizleri ve temel insan haklarının korunmasına yönelik sürdürülebilir politikalar.',
    agenda: [
      'Zorunlu göç süreçlerinde çocuk ve gençlerin eğitim hakkının güvence altına alınması',
      'Dijital çağda ifade özgürlüğü ve kişisel verilerin korunması dengesi',
    ],
  },
  {
    id: 2,
    title: 'Ekonomi',
    icon: <TrendingUp size={32} color="var(--ted-red)" />,
    desc: 'Enflasyonla mücadele, gelir adaletsizliği ve dijital para birimlerinin küresel piyasalara etkisi.',
    agenda: [
      'Merkez bankası dijital para birimlerinin (CBDC) finansal istikrara etkileri',
      'Genç işsizliğiyle mücadele ve sürdürülebilir kalkınma teşvikleri',
    ],
  },
  {
    id: 3,
    title: 'Çevre',
    icon: <Leaf size={32} color="var(--ted-red)" />,
    desc: 'İklim krizine karşı yeşil enerji geçişi ve karbon ayak izini sıfırlama hedefleri.',
    agenda: [
      'Kentsel dönüşümde sıfır atık ve yenilenebilir enerji entegrasyonu',
      'Su kaynaklarının korunması ve kuraklıkla mücadele stratejileri',
    ],
  },
  {
    id: 4,
    title: 'Eğitim',
    icon: <BookOpen size={32} color="var(--ted-red)" />,
    desc: 'Gelişmekte olan ülkelerde eğitime erişim fırsatları ve dijital eğitim altyapıları.',
    agenda: [
      'Bölgesel fırsat eşitsizliklerinin azaltılmasında hibrit eğitim modelleri',
      '21. yüzyıl yetkinlikleri odaklı müfredat reformu',
    ],
  },
  {
    id: 5,
    title: 'Teknoloji',
    icon: <Cpu size={32} color="var(--ted-red)" />,
    desc: 'Yapay zeka etiği, siber güvenlik ve geleceğin iş gücünün dijital dönüşümü.',
    agenda: [
      'Üretken yapay zeka sistemlerinde telif hakları, şeffaflık ve etik düzenlemeler',
      'Kritik kamu altyapılarında ulusal siber güvenlik standartları',
    ],
  },
  {
    id: 6,
    title: 'Sağlık',
    icon: <HeartPulse size={32} color="var(--ted-red)" />,
    desc: 'Küresel salgınlara karşı uluslararası iş birliği ve sağlık hizmetlerine eşit erişim.',
    agenda: [
      'Gelecekteki olası pandemilere karşı erken uyarı ve aşı erişim mekanizmaları',
      'Adölesan ve gençlerde ruh sağlığı destek hizmetlerinin güçlendirilmesi',
    ],
  },
];

const Committees = () => {
  const [openId, setOpenId] = useState(null);

  const toggleAgenda = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">Komiteler</h1>
      <p className="page-subtitle animate-fade-in stagger-2">
        TAKUF&apos;27 kapsamında küresel ve ulusal meseleleri ele alacak, geleceğin liderlerine tartışma ortamı sunacak
        olan çalışma komitelerimiz.
      </p>

      <div
        className="animate-fade-in stagger-3"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '2.5rem' }}
      >
        {committees.map((com) => {
          const isExpanded = openId === com.id;
          return (
            <div
              key={com.id}
              className="glass-panel glass-panel-hover"
              style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column' }}
            >
              <div
                style={{
                  marginBottom: '1.5rem',
                  display: 'inline-flex',
                  padding: '1rem',
                  backgroundColor: 'var(--ted-red-light)',
                  borderRadius: 'var(--radius-lg)',
                  width: 'fit-content',
                }}
              >
                {com.icon}
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--ted-navy)' }}>{com.title}</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1, lineHeight: '1.7' }}>{com.desc}</p>

              {isExpanded && (
                <div
                  style={{
                    marginBottom: '1.5rem',
                    padding: '1rem 1.25rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--surface-subtle)',
                    border: '1px solid var(--ted-navy-light)',
                  }}
                >
                  <p style={{ fontWeight: 700, color: 'var(--ted-navy)', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                    Taslak Gündem Maddeleri:
                  </p>
                  <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-main)', fontSize: '0.92rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {com.agenda.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="button"
                onClick={() => toggleAgenda(com.id)}
                aria-expanded={isExpanded}
                className="btn btn-outline"
                style={{ width: '100%', marginTop: 'auto' }}
              >
                {isExpanded ? (
                  <>
                    Gündemi Gizle <ChevronUp size={18} />
                  </>
                ) : (
                  <>
                    Gündemi İncele <ChevronDown size={18} />
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Committees;
