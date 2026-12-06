'use client';

import { ArrowRight, ChevronDown, Layers, Mail, MessageSquare, User } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';

const fieldText = (value: FormDataEntryValue | null, fallback = '') =>
  typeof value === 'string' ? value.trim() || fallback : fallback;

function WhatsAppOutlineIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 11.5a8 8 0 0 1-11.6 7.15L4 20l1.35-4.3A8 8 0 1 1 20 11.5Z" />
      <path d="M9.6 8.8c-.2 0-.5.2-.6.4-.2.4-.5.9-.5 1.5 0 1 .7 2 1.1 2.4.9 1.1 2.1 1.9 3.6 2.3.5.1 1 0 1.4-.2.3-.2.7-.6.8-.9.1-.3 0-.5-.2-.6l-1.3-.6c-.2-.1-.4 0-.5.2l-.4.5c-.1.1-.3.2-.5.1-.7-.3-1.6-1.1-2-1.8-.1-.2 0-.4.1-.5l.4-.4c.1-.1.2-.3.1-.5l-.5-1.3c-.1-.3-.3-.5-.5-.5Z" />
    </svg>
  );
}

/**
 * Right-column translucent enquiry card with floating pill badge and WhatsApp submission preview.
 */
export default function ContactEnquiry() {
  const [message, setMessage] = useState('');
  const searchParams = useSearchParams();
  const program = searchParams.get('interest')?.slice(0, 150);

  return (
    <form
      className="contact-enquiry-card"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = fieldText(data.get('name'));
        const email = fieldText(data.get('email'));
        const interest = fieldText(data.get('interest'), 'Programs');
        const body = fieldText(data.get('message'));

        setMessage(
          `Hello MEC, my name is ${name}. I am interested in ${interest}.\nEmail: ${email}\n${body}`,
        );
      }}
    >
      <span className="contact-enquiry-pill">Send us a message</span>

      <div className="contact-enquiry-grid">
        <div className="contact-enquiry-row">
          <div className="contact-enquiry-field">
            <label htmlFor="contact-name" className="sr-only">
              Your name
            </label>
            <User className="contact-enquiry-icon" size={18} strokeWidth={1.75} aria-hidden="true" />
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Your name"
              className="contact-enquiry-control"
            />
          </div>

          <div className="contact-enquiry-field">
            <label htmlFor="contact-email" className="sr-only">
              Email address
            </label>
            <Mail className="contact-enquiry-icon" size={18} strokeWidth={1.75} aria-hidden="true" />
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Email address"
              className="contact-enquiry-control"
            />
          </div>
        </div>

        <div className="contact-enquiry-field contact-enquiry-select-field">
          <label htmlFor="contact-interest" className="sr-only">
            Programs
          </label>
          <Layers className="contact-enquiry-icon" size={18} strokeWidth={1.75} aria-hidden="true" />
          <select
            id="contact-interest"
            name="interest"
            key={program || 'general'}
            defaultValue={program || 'Programs'}
            className="contact-enquiry-control contact-enquiry-select"
          >
            {program ? <option value={program}>{program}</option> : null}
            <option value="Programs">Programs</option>
            <option value="Admissions">Admissions</option>
            <option value="Campus visits">Campus visits</option>
            <option value="Industry collaboration">Industry collaboration</option>
          </select>
          <ChevronDown
            className="contact-enquiry-chevron"
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>

        <div className="contact-enquiry-textarea-box">
          <MessageSquare
            className="contact-enquiry-textarea-icon"
            size={18}
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <div className="contact-enquiry-textarea-inner">
            <label htmlFor="contact-message" className="contact-enquiry-textarea-label">
              Your message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={3}
              maxLength={2000}
              placeholder="Tell us how we can help."
              className="contact-enquiry-control contact-enquiry-textarea"
            />
          </div>
        </div>

        <button type="submit" className="mec-hero-apply contact-enquiry-submit">
          Prepare enquiry <ArrowRight aria-hidden="true" />
        </button>

        <a
          className="contact-enquiry-wa-link"
          href="https://wa.me/917002080020"
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppOutlineIcon className="contact-enquiry-wa-icon" />
          <span>Or message us on WhatsApp</span>
        </a>
      </div>

      {message ? (
        <output className="contact-enquiry-preview">
          <p className="contact-enquiry-preview-text">{message}</p>
          <a
            className="contact-enquiry-preview-link"
            href={sitePath(`https://wa.me/917002080020?text=${encodeURIComponent(message)}`)}
            target="_blank"
            rel="noreferrer"
          >
            Continue to WhatsApp <ArrowRight size={16} aria-hidden="true" />
          </a>
        </output>
      ) : null}
    </form>
  );
}
