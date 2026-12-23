import { useState, useRef } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const COOLDOWN_MS = 30_000;

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const lastSubmittedAtRef = useRef(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Honeypot check for bots
    if (honeypot) {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedAtRef.current < COOLDOWN_MS) {
      setStatus('error');
      setErrorMessage('Lütfen yeni bir mesaj göndermeden önce birkaç saniye bekleyin.');
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMessage('Lütfen tüm alanları eksiksiz doldurun.');
      return;
    }

    setStatus('submitting');
    try {
      await addDoc(collection(db, 'messages'), {
        name,
        email,
        message,
        createdAt: serverTimestamp(),
      });
      lastSubmittedAtRef.current = Date.now();
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error adding document: ', error);
      setStatus('error');
      setErrorMessage('Mesajınız gönderilirken bir hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">İletişim</h1>
      <p className="page-subtitle animate-fade-in stagger-2">
        Bize ulaşın, sorularınızı yanıtlamaktan memnuniyet duyarız.
      </p>

      <div
        className="glass-panel animate-fade-in stagger-3"
        style={{ maxWidth: '600px', margin: '0 auto', padding: 'clamp(1.5rem, 5vw, 3rem)' }}
      >
        {status === 'success' ? (
          <div role="status" aria-live="polite" style={{ textAlign: 'center', padding: '2rem 0' }}>
            <h2 style={{ color: 'var(--ted-navy)', marginBottom: '1rem', fontSize: '1.5rem' }}>
              Mesajınız İletildi!
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
              En kısa sürede size dönüş yapacağız.
            </p>
            <button type="button" className="btn btn-outline" onClick={() => setStatus('idle')}>
              Yeni Mesaj Gönder
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Hidden honeypot field */}
            <div
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
            >
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="contact-name"
                style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--ted-navy)', fontWeight: 600 }}
              >
                Ad Soyad
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                maxLength={100}
                autoComplete="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ width: '100%', padding: '0.9rem 1rem' }}
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--ted-navy)', fontWeight: 600 }}
              >
                E-posta
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{ width: '100%', padding: '0.9rem 1rem' }}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--ted-navy)', fontWeight: 600 }}
              >
                Mesajınız
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows="5"
                maxLength={5000}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{ width: '100%', padding: '0.9rem 1rem', resize: 'vertical' }}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Gönderiliyor...' : 'Gönder'}
            </button>

            {status === 'error' && (
              <p role="alert" style={{ color: 'var(--ted-red)', textAlign: 'center', margin: 0 }}>
                {errorMessage || 'Bir hata oluştu. Lütfen tekrar deneyin.'}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
