'use client';
import { useEffect, useRef, useState } from 'react';
import { submitInquiry } from '@/lib/firestore';

const SERVICES_LIST = [
  'Content Strategy & Social Media Management',
  'Website Design & Development',
  'Lead Generation & Marketing Funnels',
  'Graphic Design & Video Editing',
  'Other / Not Sure Yet',
];

function waitForInquirySave(promise, timeoutMs) {
  let timeoutId;
  const timeout = new Promise(resolve => {
    timeoutId = window.setTimeout(() => resolve({ status: 'timeout' }), timeoutMs);
  });

  return Promise.race([promise, timeout]).finally(() => window.clearTimeout(timeoutId));
}

export default function Contact() {
  const ref = useRef(null);
  const submissionId = useRef(0);
  const [form, setForm] = useState({ name: '', email: '', business: '', service: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');
  const [successTitle, setSuccessTitle] = useState('Inquiry Sent');
  const [successMessage, setSuccessMessage] = useState('');
  const [progressMessage, setProgressMessage] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 120);
          });
        }
      });
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all required fields.');
      return;
    }
    const currentSubmissionId = ++submissionId.current;
    setStatus('sending');
    setError('');
    setSuccessMessage('');
    setProgressMessage('Sending your email...');

    const inquirySave = submitInquiry({ ...form, submittedAt: new Date().toISOString() })
      .then(() => ({ status: 'saved' }))
      .catch(error => {
        console.error('Unable to save contact inquiry:', error);
        return { status: 'failed' };
      });

    let emailSent = false;
    let emailError;
    const controller = new AbortController();
    const emailTimeoutId = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Email delivery failed.');
      }
      emailSent = true;
    } catch (err) {
      emailError = err;
    } finally {
      window.clearTimeout(emailTimeoutId);
    }

    if (!emailSent) {
      setProgressMessage('Finishing up...');
      const saveResult = await waitForInquirySave(inquirySave, 5000);
      console.error('Contact email delivery failed:', emailError);
      if (saveResult.status === 'saved') {
        setSuccessTitle('Inquiry Saved');
        setSuccessMessage('Your inquiry was saved, but we could not confirm email delivery. Please contact info.solutionstopnotch@gmail.com directly; there is no need to submit this form again.');
        setProgressMessage('');
        setStatus('success');
        setForm({ name: '', email: '', business: '', service: '', message: '' });
        return;
      }

      setError('We could not send or save your inquiry. Please email info.solutionstopnotch@gmail.com directly.');
      setProgressMessage('');
      setStatus('error');
      return;
    }

    setSuccessTitle('Inquiry Sent');
    setSuccessMessage('Your email was sent, our team has received your message.');
    setProgressMessage('');
    setStatus('success');
    setForm({ name: '', email: '', business: '', service: '', message: '' });

    waitForInquirySave(inquirySave, 5000).then(saveResult => {
      if (submissionId.current !== currentSubmissionId || saveResult.status === 'saved') return;
      if (saveResult.status === 'timeout') {
        console.warn('Contact inquiry archive timed out after email delivery was confirmed.');
      }
    });
  };

  const handleSendAnother = () => {
    submissionId.current += 1;
    setSuccessTitle('Inquiry Sent');
    setSuccessMessage('');
    setStatus('idle');
  };

  return (
    <section id="contact" className="contact section-padding" ref={ref}>
      <div className="contact__bg"/>
      <div className="contact__orb contact__orb--1"/>
      <div className="contact__orb contact__orb--2"/>

      <div className="container">
        <div className="contact__grid">
          {/* Left: Info */}
          <div className="contact__info fade-left">
            <div className="section-label">Get In Touch</div>
            <h2 className="text-h1">
              Let&apos;s Build Your<br/>
              <span className="text-gradient">Digital Growth.</span>
            </h2>
            <div className="divider"/>
            <p className="contact__desc text-muted">
              Tell us about your business, your goals, and what you want to improve. We&apos;ll help shape the right digital solution around it.
            </p>

            {/* Contact Options */}
            <div className="contact__options">
              <a href="https://www.facebook.com/profile.php?id=61594283219152" target="_blank" rel="noopener noreferrer" className="contact__opt glass-card">
                <div className="contact__opt-icon" style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.25)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#2563EB"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </div>
                <div>
                  <div className="contact__opt-label">Message us on Facebook</div>
                  <div className="contact__opt-val">TopNotch Solutions</div>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-muted)" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
              <a href="https://www.instagram.com/_topnotchsolutions/" target="_blank" rel="noopener noreferrer" className="contact__opt glass-card">
                <div className="contact__opt-icon" style={{ background: 'rgba(236,72,153,0.15)', border: '1px solid rgba(236,72,153,0.25)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </div>
                <div>
                  <div className="contact__opt-label">DM us on Instagram</div>
                  <div className="contact__opt-val">@_topnotchsolutions</div>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-muted)" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>

            {/* Core message */}
            <div className="contact__tagline glass-card">
              <div className="contact__tagline-q">&ldquo;</div>
              <p>Your goals.<br/>Our expertise.<br/>All on point.</p>
              <div className="contact__tagline-sub">Creative Minds. One Dedicated Team.</div>
            </div>

            <div className="contact__details">
              <a className="contact__detail" href="mailto:info.solutionstopnotch@gmail.com">
                <span className="contact__detail-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2"/>
                    <path d="m3 7 9 6 9-6"/>
                  </svg>
                </span>
                <span className="contact__detail-copy">
                  <span className="contact__detail-label">Email</span>
                  <span className="contact__detail-value contact__detail-value--email">info.solutionstopnotch@gmail.com</span>
                </span>
              </a>
              <a className="contact__detail" href="tel:+639763426407">
                <span className="contact__detail-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </span>
                <span className="contact__detail-copy">
                  <span className="contact__detail-label">Call us</span>
                  <span className="contact__detail-value">+63 976 342 6407</span>
                </span>
              </a>
              <a className="contact__detail" href="tel:+639120164978">
                <span className="contact__detail-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </span>
                <span className="contact__detail-copy">
                  <span className="contact__detail-label">Call us</span>
                  <span className="contact__detail-value">+63 912 016 4978</span>
                </span>
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact__form-wrap fade-right delay-2">
            <div className="contact__form-card glass-card">
              <h3 className="contact__form-title">Send Us a Message</h3>
              <p className="contact__form-sub text-muted">We&apos;ll get back to you within 24 hours.</p>

              {status === 'success' ? (
                <div className="contact__success" role="status" aria-live="polite">
                  <div className="contact__success-icon" aria-hidden="true">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9"/>
                      <path d="m8 12 2.5 2.5L16 9"/>
                    </svg>
                  </div>
                  <h4>{successTitle}</h4>
                  <p>{successMessage || 'Your email was sent, our team has received your message.'}</p>
                  <button className="btn btn-outline btn-sm" onClick={handleSendAnother}>Send Another</button>
                </div>
              ) : (
                <form className="contact__form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Your Name <span className="req">*</span></label>
                    <input id="name" name="name" type="text" placeholder="Juan dela Cruz" value={form.name} onChange={handleChange} className="form-input" required/>
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address <span className="req">*</span></label>
                    <input id="email" name="email" type="email" placeholder="you@yourbusiness.com" value={form.email} onChange={handleChange} className="form-input" required/>
                  </div>
                  <div className="form-group">
                    <label htmlFor="business">Business / Company Name</label>
                    <input id="business" name="business" type="text" placeholder="Your Business" value={form.business} onChange={handleChange} className="form-input"/>
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">What Do You Need Help With?</label>
                    <select id="service" name="service" value={form.service} onChange={handleChange} className="form-input form-select">
                      <option value="">Select a service area...</option>
                      {SERVICES_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Tell Us More <span className="req">*</span></label>
                    <textarea id="message" name="message" placeholder="Tell us what your business needs. The more detail, the better we can coordinate the right support for you." value={form.message} onChange={handleChange} className="form-input form-textarea" rows={4} required/>
                  </div>
                  {error && <div className="contact__error">{error}</div>}
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={status === 'sending'}>
                    {status === 'sending' ? (
                      <>
                        <div className="spinner"/>
                        {progressMessage}
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact {
          position: relative;
          background: var(--color-surface);
          overflow: hidden;
        }
        .contact__bg {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 100%, rgba(37,99,235,0.08) 0%, transparent 60%);
        }
        .contact__orb {
          position: absolute; border-radius: 50%; filter: blur(100px); pointer-events: none;
        }
        .contact__orb--1 { width: 600px; height: 600px; top: -20%; left: -10%; background: rgba(6,182,212,0.06); }
        .contact__orb--2 { width: 400px; height: 400px; bottom: 0; right: -5%; background: rgba(37,99,235,0.08); }

        .contact__grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
          align-items: start;
          position: relative;
          z-index: 1;
        }
        .contact__info { display: flex; flex-direction: column; gap: 24px; }
        .contact__desc { line-height: 1.75; }

        .contact__options { display: flex; flex-direction: column; gap: 12px; }
        .contact__opt {
          display: flex; align-items: center; gap: 16px;
          padding: 16px 20px;
          text-decoration: none;
          color: var(--color-white);
          transition: var(--transition-smooth);
        }
        .contact__opt:hover { border-color: rgba(37,99,235,0.3); transform: translateX(4px); }
        .contact__opt-icon {
          width: 44px; height: 44px;
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .contact__opt-label { font-size: 0.78rem; color: var(--color-muted); font-family: var(--font-accent); }
        .contact__opt-val { font-weight: 600; font-size: 0.9rem; }
        .contact__opt > svg { margin-left: auto; flex-shrink: 0; }

        .contact__tagline {
          padding: 24px 28px;
          position: relative;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.15rem;
          line-height: 1.4;
        }
        .contact__tagline-q {
          position: absolute; top: 8px; left: 16px;
          font-size: 4rem; line-height: 1; color: rgba(37,99,235,0.2);
          font-family: Georgia, serif;
        }
        .contact__tagline-sub { font-size: 0.78rem; color: var(--color-muted); margin-top: 8px; font-weight: 500; font-family: var(--font-body); }
        .contact__details { display: flex; flex-direction: column; gap: 10px; }
        .contact__detail {
          display: flex; align-items: center; gap: 12px;
          min-width: 0; padding: 10px 12px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          background: rgba(255,255,255,0.025);
          color: var(--color-white);
          text-decoration: none;
          transition: var(--transition-smooth);
        }
        .contact__detail:hover {
          border-color: rgba(37,99,235,0.35);
          background: rgba(37,99,235,0.06);
          transform: translateX(3px);
        }
        .contact__detail-icon {
          width: 38px; height: 38px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          border: 1px solid rgba(37,99,235,0.25);
          border-radius: var(--radius-md);
          background: rgba(37,99,235,0.12);
          color: #60A5FA;
        }
        .contact__detail-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .contact__detail-label { color: var(--color-muted); font-size: 0.72rem; }
        .contact__detail-value {
          color: var(--color-white);
          font-size: 0.8rem;
          font-weight: 600;
          line-height: 1.4;
          overflow-wrap: anywhere;
        }
        .contact__detail-value--email { font-size: 0.72rem; }

        /* Form */
        .contact__form-card { padding: 40px; }
        .contact__form-title { font-family: var(--font-heading); font-size: 1.3rem; font-weight: 700; margin-bottom: 6px; }
        .contact__form-sub { font-size: 0.875rem; margin-bottom: 28px; }

        .contact__form { display: flex; flex-direction: column; gap: 18px; }
        .form-group { display: flex; flex-direction: column; gap: 6px; }
        .form-group label { font-size: 0.82rem; font-weight: 600; font-family: var(--font-accent); color: var(--color-muted); letter-spacing: 0.04em; }
        .req { color: var(--color-gold); }
        .form-input {
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          color: var(--color-white);
          font-family: var(--font-body);
          font-size: 0.95rem;
          padding: 12px 16px;
          transition: border-color 0.2s, box-shadow 0.2s;
          outline: none;
          width: 100%;
        }
        .form-input:focus {
          border-color: rgba(37,99,235,0.5);
          box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
        }
        .form-input::placeholder { color: rgba(148,163,184,0.5); }
        .form-select { cursor: pointer; }
        .form-select option { background: var(--color-primary); }
        .form-textarea { resize: vertical; min-height: 110px; }
        .contact__error {
          padding: 12px 16px;
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.25);
          border-radius: var(--radius-md);
          color: #FCA5A5;
          font-size: 0.875rem;
        }
        .contact__success {
          display: flex; flex-direction: column; align-items: center; gap: 16px;
          text-align: center; padding: 40px 20px;
        }
        .contact__success-icon {
          width: 64px; height: 64px;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid rgba(34,197,94,0.3);
          border-radius: 50%;
          background: rgba(34,197,94,0.1);
          color: #4ADE80;
        }
        .contact__success h4 { font-family: var(--font-heading); font-size: 1.3rem; font-weight: 700; }
        .contact__success p { color: var(--color-muted); max-width: 300px; line-height: 1.6; }

        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin-slow 0.7s linear infinite;
        }

        @media (max-width: 1024px) {
          .contact__grid { grid-template-columns: 1fr; gap: 48px; }
        }
      `}</style>
    </section>
  );
}
