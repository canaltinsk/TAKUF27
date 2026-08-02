const About = () => {
  return (
    <div className="container section-py">
      <h1 className="animate-fade-in stagger-1" style={{ fontSize: '4rem', marginBottom: '3rem', textAlign: 'center', letterSpacing: '-0.04em' }}>Hakkımızda</h1>
      
      <div className="glass-panel glass-panel-hover animate-fade-in stagger-2" style={{ padding: '4rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontSize: '1.3rem', color: 'var(--text-main)', lineHeight: '1.8' }}>
          TED Atakent Koleji III. Ulusal Forumu (TAKUF'27) hakkında detaylı bilgiler buraya eklenecektir. Geleceğin liderlerinin yetiştiği, sorunlara ortak çözümlerin arandığı bu prestijli platformda sizleri de aramızda görmekten mutluluk duyarız.
        </p>
      </div>
    </div>
  );
};

export default About;
