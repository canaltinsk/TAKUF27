import { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await addDoc(collection(db, 'messages'), {
        ...formData,
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error("Error adding document: ", error);
      setStatus('error');
    }
  };

  return (
    <div className="container section-py">
      <h1 className="page-title animate-fade-in stagger-1">İletişim</h1>
      <p className="page-subtitle animate-fade-in stagger-2">Bize ulaşın, sorularınızı yanıtlamaktan memnuniyet duyarız.</p>
      
      <div className="glass-panel animate-fade-in stagger-3" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem' }}>
        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <h3 style={{ color: 'var(--ted-navy)', marginBottom: '1rem', fontSize: '1.5rem' }}>Mesajınız İletildi!</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>En kısa sürede size dönüş yapacağız.</p>
            <button className="btn btn-outline" onClick={() => setStatus('idle')}>Yeni Mesaj Gönder</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--ted-navy)', fontWeight: 600 }}>Ad Soyad</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--ted-navy-light)', outline: 'none' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--ted-navy)', fontWeight: 600 }}>E-posta</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--ted-navy-light)', outline: 'none' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--ted-navy)', fontWeight: 600 }}>Mesajınız</label>
              <textarea 
                required
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--ted-navy-light)', outline: 'none', resize: 'vertical' }} 
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Gönderiliyor...' : 'Gönder'}
            </button>
            {status === 'error' && <p style={{ color: 'var(--ted-red)', textAlign: 'center' }}>Bir hata oluştu. Lütfen tekrar deneyin.</p>}
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
