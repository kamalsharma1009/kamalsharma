import { useState } from 'react';
import { Download, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PERSONAL } from '../../data/personal';
import SocialLinks from '../../components/SocialLinks/SocialLinks';
import './Contact.css';

const INQUIRY_CATEGORIES = [
  'Job Opportunity',
  'Freelance Project',
  'Collaboration',
  'Technical Discussion',
  'Other',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  category: 'Job Opportunity',
  subject: '',
  message: '',
  website: '', // Honeypot field
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || name.length < 2 || name.length > 100) {
      setStatus({ type: 'error', text: 'Please enter your full name (2–100 characters).' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (!subject || subject.length < 2 || subject.length > 160) {
      setStatus({ type: 'error', text: 'Please enter a subject (2–160 characters).' });
      return;
    }

    if (!message || message.length < 10 || message.length > 4000) {
      setStatus({ type: 'error', text: 'Please enter a message (at least 10 characters).' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          category: form.category,
          subject,
          message,
          website: form.website,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || 'Failed to deliver message. Please try again.');
      }

      setStatus({
        type: 'success',
        text: 'Message delivered. A confirmation email has been sent to your inbox.',
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Unable to send message right now. Please email directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__grid">
          <div data-reveal>
            <div className="contact__eyebrow">05 // THE FINAL ESCAPE</div>
            <h2 className="contact__heading">READY FOR THE NEXT MISSION?</h2>

            <div className="contact__identity">
              <div className="contact__name">{PERSONAL.name}</div>
              <div className="contact__role-line">{PERSONAL.contact.roleLine}</div>
            </div>

            <p className="contact__lead">
              Have an interesting project, opportunity or collaboration in mind? Let&apos;s build
              something meaningful.
            </p>

            <div className="contact__channels">
              <a href={`mailto:${PERSONAL.contact.email}`} className="contact__channel">
                <Mail size={16} />
                <span>{PERSONAL.contact.email}</span>
              </a>
              <a
                href={`tel:${PERSONAL.contact.phone.replace(/\s+/g, '')}`}
                className="contact__channel"
              >
                <Phone size={16} />
                <span>{PERSONAL.contact.phone}</span>
              </a>
              <div className="contact__channel">
                <MapPin size={16} />
                <span>{PERSONAL.contact.location}</span>
              </div>
            </div>

            <SocialLinks />

            <div className="contact__resumes-label">DOWNLOAD RESUME</div>
            <div className="contact__resumes">
              {PERSONAL.resumes.map((resume) => (
                <a
                  key={resume.id}
                  href={resume.file}
                  download={resume.filename}
                  className="contact__resume-btn"
                >
                  <Download size={13} />
                  <span>{resume.label}</span>
                </a>
              ))}
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit} noValidate data-reveal>
            {/* Honeypot spam trap */}
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
              className="contact__honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="contact__row-2">
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">
                  FULL NAME *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="contact__input"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your full name"
                  maxLength={100}
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">
                  EMAIL ADDRESS *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="contact__input"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@domain.com"
                  maxLength={160}
                  required
                />
              </div>
            </div>

            <div className="contact__row-2">
              <div className="contact__field">
                <label htmlFor="contact-category" className="contact__label">
                  INQUIRY CATEGORY
                </label>
                <select
                  id="contact-category"
                  className="contact__select"
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                >
                  {INQUIRY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-subject" className="contact__label">
                  SUBJECT *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className="contact__input"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Project / role / topic"
                  maxLength={160}
                  required
                />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">
                MESSAGE *
              </label>
              <textarea
                id="contact-message"
                className="contact__textarea"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about the project, role, or collaboration..."
                maxLength={4000}
                required
              />
            </div>

            <button type="submit" className="contact__submit" disabled={submitting}>
              {submitting ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
              <span>{submitting ? 'TRANSMITTING...' : 'SEND MESSAGE'}</span>
            </button>

            {status.text && (
              <p
                className={`contact__status ${
                  status.type === 'error' ? 'contact__status--error' : ''
                }`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
            )}
          </form>
        </div>

        <footer className="site-footer">
          <div className="site-footer__copy">&copy; 2026 KAMAL SHARMA. ALL RIGHTS RESERVED.</div>

          <ul className="site-footer__nav">
            {[...PERSONAL.navItems, { id: 'contact', label: 'CONTACT' }].map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="site-footer__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <SocialLinks compact />
        </footer>
      </div>
    </section>
  );
}
