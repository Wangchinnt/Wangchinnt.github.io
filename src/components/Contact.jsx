import { useState } from 'react';
import { useI18n } from '../context/I18nContext';
import Section from './Section';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      e.target,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    )
      .then(() => {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      })
      .catch(() => setStatus('error'));
  };

  return (
    <Section id="contact" badge={t.contactBadge} badgeColor="var(--section-contact)">
      <h2 style={{ fontSize: 38, fontWeight: 800, margin: '0 0 20px', letterSpacing: '-0.01em' }}>
        {t.contactHeading}
      </h2>
      <p style={{ fontSize: 16, color: 'var(--muted)', margin: '0 0 28px', maxWidth: 480 }}>
        {t.contactBio}
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 420 }}>
          <input
            type="text" name="from_name" placeholder={t.formName} value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            required
            style={{
              fontFamily: "'Inter',sans-serif", fontSize: 14.5, color: 'var(--fg)',
              background: 'var(--card-bg)', border: '1px solid var(--border)',
              borderRadius: 6, padding: '12px 14px', outline: 'none',
              transition: 'border-color 0.2s ease',
            }}
            onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onBlur={e => e.currentTarget.style.borderColor = ''}
          />
          <input
            type="email" name="reply_to" placeholder={t.formEmail} value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            required
            style={{
              fontFamily: "'Inter',sans-serif", fontSize: 14.5, color: 'var(--fg)',
              background: 'var(--card-bg)', border: '1px solid var(--border)',
              borderRadius: 6, padding: '12px 14px', outline: 'none',
              transition: 'border-color 0.2s ease',
            }}
            onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onBlur={e => e.currentTarget.style.borderColor = ''}
          />
          <textarea
            name="message" placeholder={t.formMessage} value={form.message}
            onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
            required rows={4}
            style={{
              fontFamily: "'Inter',sans-serif", fontSize: 14.5, color: 'var(--fg)',
              background: 'var(--card-bg)', border: '1px solid var(--border)',
              borderRadius: 6, padding: '12px 14px', outline: 'none', resize: 'vertical',
              transition: 'border-color 0.2s ease',
            }}
            onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
            onBlur={e => e.currentTarget.style.borderColor = ''}
          />
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <button type="submit" disabled={status === 'sending'} style={{
              fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 14,
              color: 'var(--accent-contrast)', background: status === 'sending' ? 'var(--muted)' : 'var(--accent)',
              border: 'none', borderRadius: 6, padding: '12px 22px', cursor: status === 'sending' ? 'not-allowed' : 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(110,231,200,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
              {t.formSend}
            </button>
            <a href="./TaQuangChien_CV.pdf" download style={{
              fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 14,
              color: 'var(--fg)', border: '1px solid var(--border)',
              padding: '12px 22px', borderRadius: 6,
              transition: 'transform 0.2s ease, border-color 0.2s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = ''; }}>
              {t.formCv}
            </a>
          </div>
          {status === 'sending' && <div style={{ fontSize: 13, color: 'var(--muted-strong)' }}>⏳ Sending…</div>}
          {status === 'sent' && <div style={{ fontSize: 13, color: 'var(--accent)' }}>✓ Message sent!</div>}
          {status === 'error' && <div style={{ fontSize: 13, color: '#f28fd0' }}>✗ Failed — try email directly below.</div>}
          <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{t.formNote}</div>
        </form>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontFamily: "'JetBrains Mono',monospace", fontSize: 14.5 }}>
          <a href="mailto:tqchien@ictu.edu.vn" style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--fg)', transition: 'color 0.2s ease' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--section-contact)'}
            onMouseLeave={e => e.currentTarget.style.color = ''}>
            <span style={{
              width: 36, height: 36, borderRadius: 9, background: 'var(--chip-bg)',
              border: '1px solid var(--border)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', flexShrink: 0
            }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--section-contact)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M4 6l8 7 8-7" />
              </svg>
            </span>
            tqchien@ictu.edu.vn
          </a>
          <a href="https://github.com/Wangchinnt" style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--fg)', transition: 'color 0.2s ease' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--fg)'}>
            <span style={{
              width: 36, height: 36, borderRadius: 9, background: 'var(--chip-bg)',
              border: '1px solid var(--border)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', flexShrink: 0
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--fg)">
                <path d="M12 0.5C5.73 0.5 0.66 5.6 0.66 11.9c0 5.05 3.28 9.33 7.83 10.84.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.19.7-3.86-1.35-3.86-1.35-.52-1.34-1.28-1.69-1.28-1.69-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.77.12 3.06.74.8 1.19 1.83 1.19 3.09 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.21.66.79.55 4.54-1.52 7.82-5.79 7.82-10.84C23.34 5.6 18.27.5 12 .5z" />
              </svg>
            </span>
            github/Wangchinnt
          </a>
          <a href="https://linkedin.com/in/wangchinnt" style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--fg)', transition: 'color 0.2s ease' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--section-contact)'}
            onMouseLeave={e => e.currentTarget.style.color = ''}>
            <span style={{
              width: 36, height: 36, borderRadius: 9, background: '#0A66C2',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="#ffffff">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.48v6.26zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
            </span>
            linkedin/wangchinnt
          </a>
        </div>
      </div>
    </Section>
  );
}
