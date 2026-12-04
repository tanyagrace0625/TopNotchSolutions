'use client';
import { useRef, useState } from 'react';
import { ChevronDown, CircleCheck, Clock3, Mail, Phone, Send } from 'lucide-react';
import { submitInquiry } from '@/lib/firestore';
import styles from './Contact.module.css';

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
  const submissionId = useRef(0);
  const [form, setForm] = useState({ name: '', email: '', business: '', service: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');
  const [successTitle, setSuccessTitle] = useState('Inquiry Sent');
  const [successMessage, setSuccessMessage] = useState('');
  const [progressMessage, setProgressMessage] = useState('');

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
    <section id="contact" className={`contact section-padding ${styles.section}`} aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.panel}>
          <header className={styles.intro}>
            <p className={styles.eyebrow}>Get in touch</p>
            <h2 id="contact-heading" className={styles.title}>
              Let&apos;s Build Your <span>Digital Growth.</span>
            </h2>
            <p className={styles.description}>
              Tell us about your business, your goals, and what you want to improve.
              We&apos;ll help shape the right digital solution around it.
            </p>
          </header>

          <div className={styles.formPanel}>
            <header className={styles.formHeader}>
              <h3 id="contact-form-heading">Send us a message</h3>
              <p id="contact-response-time">
                <Clock3 size={16} aria-hidden="true" />
                We&apos;ll get back to you within 24 hours.
              </p>
            </header>

            {status === 'success' ? (
              <div className={styles.success} role="status">
                <CircleCheck size={32} aria-hidden="true" />
                <h4>{successTitle}</h4>
                <p>{successMessage || 'Your email was sent, our team has received your message.'}</p>
                <button className="btn btn-outline btn-sm" type="button" onClick={handleSendAnother}>Send another</button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} aria-labelledby="contact-form-heading" aria-describedby="contact-response-time">
                <div className={styles.formPair}>
                  <div className={styles.field}>
                    <label htmlFor="name">Your name <span className={styles.required} aria-hidden="true">*</span></label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Juan dela Cruz"
                      value={form.name}
                      onChange={handleChange}
                      className={styles.input}
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="email">Email address <span className={styles.required} aria-hidden="true">*</span></label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@yourbusiness.com"
                      value={form.email}
                      onChange={handleChange}
                      className={styles.input}
                      required
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="business">Business or company name</label>
                  <input
                    id="business"
                    name="business"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your business"
                    value={form.business}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="service">What do you need help with?</label>
                  <div className={styles.selectWrap}>
                    <select id="service" name="service" value={form.service} onChange={handleChange} className={styles.input}>
                      <option value="">Select a service area</option>
                      {SERVICES_LIST.map(service => <option key={service} value={service}>{service}</option>)}
                    </select>
                    <ChevronDown size={16} aria-hidden="true" />
                  </div>
                </div>
                <div className={styles.field}>
                  <label htmlFor="message">Tell us more <span className={styles.required} aria-hidden="true">*</span></label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project and what you want to achieve."
                    value={form.message}
                    onChange={handleChange}
                    className={`${styles.input} ${styles.message}`}
                    rows={3}
                    required
                  />
                </div>
                {error && <p className={styles.error} role="alert">{error}</p>}
                <div className={styles.formActions}>
                  <p><span className={styles.required}>*</span> Required fields</p>
                  <button type="submit" className={styles.submit} disabled={status === 'sending'}>
                    {status === 'sending' ? progressMessage : 'Send message'}
                    {status === 'sending'
                      ? <span className={styles.spinner} aria-hidden="true" />
                      : <Send size={16} aria-hidden="true" />}
                  </button>
                </div>
              </form>
            )}
          </div>

          <address className={styles.channels} aria-label="Direct contact options">
            <div className={styles.channelList}>
              <div className={styles.channel}>
                <span className={styles.channelIcon}><Mail size={18} aria-hidden="true" /></span>
                <p className={styles.channelLabel}>Email us</p>
                <p className={styles.channelLinks}>
                  <a href="mailto:info.solutionstopnotch@gmail.com">info.solutionstopnotch@gmail.com</a>
                </p>
              </div>
              <div className={styles.channel}>
                <span className={styles.channelIcon}><Phone size={18} aria-hidden="true" /></span>
                <p className={styles.channelLabel}>Call us</p>
                <p className={styles.channelLinks}>
                  <a href="tel:+639763426407">+63 976 342 6407</a>
                  <a href="tel:+639120164978">+63 912 016 4978</a>
                </p>
              </div>
            </div>

            <div className={styles.socials}>
              <a href="https://www.facebook.com/profile.php?id=61594283219152" target="_blank" rel="noopener noreferrer" aria-label="Message TopNotch Solutions on Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                Facebook
              </a>
              <a href="https://www.instagram.com/_topnotchsolutions/" target="_blank" rel="noopener noreferrer" aria-label="Message TopNotch Solutions on Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" strokeLinecap="round" /></svg>
                Instagram
              </a>
            </div>
          </address>
        </div>
      </div>
    </section>
  );
}
