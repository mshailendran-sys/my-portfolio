import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { contactData } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import SectionHeader from './SectionHeader';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [ref, isInView] = useInView();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedMailto, setSubmittedMailto] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!formData.message.trim()) nextErrors.message = 'Please enter your message.';
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const bodyText = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`;
    const mailtoHref = `mailto:${contactData.email}?subject=${encodeURIComponent(
      formData.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    setSubmittedMailto(mailtoHref);
    window.location.href = mailtoHref;
    setFormData(initialForm);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div
        ref={ref}
        className={`container reveal ${isInView ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Open to IT internship opportunities and software development discussions. Feel free to reach out directly."
        />

        <div className="contact-grid">
          <div className="glass-card contact-info-card">
            <h3 className="contact-info-title">Contact Information</h3>
            <p className="contact-info-text">
              Recruiters and hiring managers can reach me via email, phone, or through the links below.
            </p>

            <div className="contact-details-list">
              <a href={`mailto:${contactData.email}`} className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="contact-detail-label">Email</span>
                  <span className="contact-detail-value">{contactData.email}</span>
                </span>
              </a>

              <a href={`tel:${contactData.phone}`} className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <span>
                  <span className="contact-detail-label">Phone</span>
                  <span className="contact-detail-value">{contactData.phone}</span>
                </span>
              </a>

              <div className="contact-detail-item">
                <span className="contact-detail-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">{contactData.location}</span>
                </span>
              </div>
            </div>

            <div className="contact-social-row">
              <a
                href={contactData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-pill"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={contactData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-pill"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="glass-card contact-form-card">
            <h3 className="contact-info-title">Send a Message</h3>
            <p className="contact-info-text">
              Fill out the form below to compose an email directly to {contactData.email}.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="Internship inquiry or project discussion"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={17} />
                <span>Send Message</span>
              </button>

              {submittedMailto && (
                <div className="form-status" role="status">
                  <span>
                    Your email draft is ready! If your mail client did not open automatically, you
                    can trigger it again or copy the email address.
                  </span>
                  <div className="form-status-actions">
                    <a href={submittedMailto} className="inline-link-btn">
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      className="inline-link-btn"
                      onClick={handleCopyEmail}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copied ? 'Email Copied' : `Copy ${contactData.email}`}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
