import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, Compass, MapPin, HelpCircle, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

const faqs = [
  {
    q: 'TAKUF\'27\'ye kimler katılabilir?',
    a: 'Türkiye genelindeki tüm resmi ve özel lise (hazırlık, 9, 10, 11 ve 12. sınıf) öğrencileri delege veya komite başkanı adayı olarak başvuruda bulunabilir.',
  },
  {
    q: 'Forum dili nedir?',
    a: 'Ulusal gençlik forumu formatında gerçekleştirilen TAKUF\'27\'nin resmi çalışma ve Genel Kurul tartışma dili Türkçedir.',
  },
  {
    q: 'Kıyafet kuralı (Dress Code) nedir?',
    a: 'Tüm komite oturumları, açılış ve kapanış seremonilerinde Resmi Batı Kıyafeti (Western Business Attire — takım elbise, ceket, gömlek veya resmi elbise) zorunludur.',
  },
  {
    q: 'Katılım sertifikası verilecek mi?',
    a: 'Oturumlara düzenli katılım sağlayan tüm delegelere ve görevli ekip üyelerine forum sonunda resmi onaylı TAKUF\'27 Katılım Sertifikası takdim edilecektir.',
  },
];

const About = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">Hakkımızda</h1>
      <p className="page-subtitle animate-fade-in stagger-2">
        TED eğitim geleneğinin ışığında, gençlerin Türkiye ve dünya gündemine çözüm ürettiği ulusal düşünce platformu.
      </p>

      {/* Intro Panel */}
      <div
        className="glass-panel animate-fade-in stagger-2"
        style={{
          padding: 'clamp(1.75rem, 5vw, 3.5rem)',
          maxWidth: '900px',
          margin: '0 auto 3rem auto',
        }}
      >
        <p style={{ fontSize: '1.15rem', color: 'var(--text-main)', lineHeight: '1.85', marginBottom: '1.25rem' }}>
          <strong>TED Atakent Koleji III. Ulusal Forumu (TAKUF&apos;27)</strong>, farklı şehir ve okullardan gelen lise
          öğrencilerini demokratik tartışma kültürü etrafında buluşturan üç günlük akademik ve sosyal bir gençlik
          organizasyonudur.
        </p>
        <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '1.85', margin: 0 }}>
          Delegeler, forum boyunca uzmanlaştıkları komitelerde güncel sorunları çok boyutlu biçimde analiz eder, ortak
          akılla çözüm taslakları hazırlar ve son gün gerçekleştirilen Genel Kurul&apos;da fikirlerini savunarak oylamaya
          sunar.
        </p>
      </div>

      {/* Mission & Vision Grid */}
      <div
        className="animate-fade-in stagger-3"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
          gap: '2rem',
          maxWidth: '900px',
          margin: '0 auto 4rem auto',
        }}
      >
        <div className="glass-panel glass-panel-hover" style={{ padding: '2.25rem' }}>
          <div
            style={{
              display: 'inline-flex',
              padding: '0.85rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--ted-red-light)',
              color: 'var(--ted-red)',
              marginBottom: '1.25rem',
            }}
          >
            <Target size={28} />
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: 'var(--ted-navy)' }}>Misyonumuz</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.75', margin: 0 }}>
            Lise gençliğinin eleştirel düşünme, topluluk önünde hitabet, müzakere ve takım çalışması becerilerini
            geliştirerek toplumsal konulara duyarlı bireyler yetişmesine katkı sağlamak.
          </p>
        </div>

        <div className="glass-panel glass-panel-hover" style={{ padding: '2.25rem' }}>
          <div
            style={{
              display: 'inline-flex',
              padding: '0.85rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--ted-navy-light)',
              color: 'var(--ted-navy)',
              marginBottom: '1.25rem',
            }}
          >
            <Compass size={28} />
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: 'var(--ted-navy)' }}>Vizyonumuz</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.75', margin: 0 }}>
            Akademik niteliği, kapsayıcı tartışma ortamı ve güçlü organizasyon kültürüyle Türkiye&apos;nin en saygın ve
            sürdürülebilir lise gençlik forumları arasında öncü konumda yer almak.
          </p>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="animate-fade-in stagger-4" style={{ maxWidth: '900px', margin: '0 auto 4rem auto' }}>
        <div className="flex items-center justify-center gap-2" style={{ marginBottom: '2rem' }}>
          <HelpCircle size={26} color="var(--ted-red)" />
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', color: 'var(--ted-navy)', margin: 0 }}>
            Sıkça Sorulan Sorular
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.q} className="glass-panel" style={{ padding: '1.25rem 1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    textAlign: 'left',
                    color: 'var(--ted-navy)',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                  }}
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {isOpen && (
                  <p style={{ marginTop: '0.85rem', marginBottom: 0, color: 'var(--text-muted)', lineHeight: '1.7' }}>
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Venue & Location */}
      <div
        className="glass-panel animate-fade-in stagger-4"
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: 'clamp(1.75rem, 4vw, 2.75rem)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}
      >
        <div style={{ flex: '1 1 300px' }}>
          <div className="flex items-center gap-2" style={{ marginBottom: '0.5rem' }}>
            <MapPin size={22} color="var(--ted-red)" />
            <h2 style={{ fontSize: '1.45rem', color: 'var(--ted-navy)', margin: 0 }}>Etkinlik Kampüsü & Ulaşım</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', margin: 0, lineHeight: '1.7' }}>
            <strong>TED Atakent Koleji Kampüsü</strong> — Atakent Mah., Küçükçekmece / İstanbul.
          </p>
        </div>

        <div className="flex gap-4 flex-wrap">
          <a
            href="https://www.google.com/maps/search/?api=1&query=TED+Atakent+Koleji+Istanbul"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Haritada Gör <ExternalLink size={18} />
          </a>
          <Link to="/iletisim" className="btn btn-primary">
            Bize Ulaşın
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
