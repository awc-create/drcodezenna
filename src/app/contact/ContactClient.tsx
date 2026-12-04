// src/app/contact/ContactClient.tsx
'use client';

import { useState } from 'react';
import styles from './Contact.module.scss';


type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus('error');
        setError(data?.error || 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      console.error('[contact] submit error:', err);
      setStatus('error');
      setError('Network error. Please try again.');
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.inner}>
        <h1>Let&apos;s Talk</h1>
        <p className={styles.lede}>
          Questions, speaking or teaching invitations, or just a hello. Send me a note and
          I&apos;ll reply as soon as I can.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            placeholder="What would you like to say?"
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button type="submit" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending…' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className={styles.success}>Thank you. Your message is on its way, and I&apos;ll be in touch soon.</p>
          )}
          {status === 'error' && error && (
            <p className={styles.error}>{error}</p>
          )}
        </form>
      </div>
    </div>
  );
}
