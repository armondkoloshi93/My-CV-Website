import { useId, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/cvData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type FieldName = 'name' | 'email' | 'subject' | 'message';

type FieldErrors = Partial<Record<FieldName, string>>;
type FieldDirty = Partial<Record<FieldName, boolean>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field: FieldName, value: string): string {
  const trimmed = value.trim();

  switch (field) {
    case 'name':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Enter an email address in the format you@example.com.';
      }
      return '';
    case 'subject':
      if (!trimmed) return 'Please enter a subject for your message.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
      return '';
    case 'message':
      if (!trimmed) return 'Please write a short message.';
      if (trimmed.length < 10) {
        return 'Please enter at least 10 characters so I have enough context.';
      }
      return '';
  }
}

export function ContactForm() {
  const baseId = useId();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [dirty, setDirty] = useState<FieldDirty>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [announcement, setAnnouncement] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    mailtoHref: string;
    plainText: string;
    name: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const announceTimerRef = useRef<number | null>(null);
  const fieldRefs = useRef<
    Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>
  >({
    name: null,
    email: null,
    subject: null,
    message: null,
  });

  const ids = {
    name: `${baseId}-name`,
    nameError: `${baseId}-name-error`,
    email: `${baseId}-email`,
    emailHint: `${baseId}-email-hint`,
    emailError: `${baseId}-email-error`,
    subject: `${baseId}-subject`,
    subjectError: `${baseId}-subject-error`,
    message: `${baseId}-message`,
    messageHint: `${baseId}-message-hint`,
    messageError: `${baseId}-message-error`,
    honeypot: `${baseId}-website`,
  };

  const scheduleAnnouncement = (text: string) => {
    if (announceTimerRef.current !== null) {
      window.clearTimeout(announceTimerRef.current);
    }
    setAnnouncement('');
    if (!text) return;
    announceTimerRef.current = window.setTimeout(() => {
      setAnnouncement(text);
    }, 500);
  };

  const handleChange = (field: FieldName, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    setDirty((prev) => ({ ...prev, [field]: true }));

    // Clear an existing error once the input becomes valid,
    // without surfacing new errors mid-typing.
    if (errors[field]) {
      const nextError = validateField(field, nextValue);
      if (!nextError) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
        scheduleAnnouncement('');
      }
    }
  };

  const handleBlur = (field: FieldName) => {
    if (!dirty[field]) return;

    const error = validateField(field, values[field]);
    setErrors((prev) => {
      if (!error) {
        if (!prev[field]) return prev;
        const copy = { ...prev };
        delete copy[field];
        return copy;
      }
      return { ...prev, [field]: error };
    });

    if (error) {
      const labels: Record<FieldName, string> = {
        name: 'Full name',
        email: 'Email address',
        subject: 'Subject',
        message: 'Message',
      };
      scheduleAnnouncement(`${labels[field]}: Error: ${error}`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Silently ignore bot submissions caught by the honeypot field.
    if (values.website.trim()) {
      return;
    }

    const fields: FieldName[] = ['name', 'email', 'subject', 'message'];
    const nextErrors: FieldErrors = {};
    const allDirty: FieldDirty = {};

    for (const field of fields) {
      allDirty[field] = true;
      const err = validateField(field, values[field]);
      if (err) {
        nextErrors[field] = err;
      }
    }

    setDirty(allDirty);
    setErrors(nextErrors);

    const firstInvalid = fields.find((field) => Boolean(nextErrors[field]));
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedSubject = values.subject.trim();
    const trimmedMessage = values.message.trim();

    const bodyLines = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      '',
      trimmedMessage,
    ].join('\n');

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      trimmedSubject,
    )}&body=${encodeURIComponent(bodyLines)}`;

    setSubmittedPayload({
      mailtoHref,
      plainText: `To: ${PROFILE.email}\nSubject: ${trimmedSubject}\n\n${bodyLines}`,
      name: trimmedName,
    });
    setCopied(false);

    window.location.href = mailtoHref;
  };

  const handleCopyFallback = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.plainText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setDirty({});
    setErrors({});
    setSubmittedPayload(null);
    setCopied(false);
    scheduleAnnouncement('');
  };

  return (
    <section
      id="contact"
      className="cv-section contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="site-container section-layout">
        <div className="section-rail">
          <span className="section-num">08 / GET IN TOUCH</span>
          <h2 id="contact-heading" className="section-heading">
            Contact Me
          </h2>
          <p className="section-note">
            Available for software engineering, frontend, QA testing, or cybersecurity
            opportunities. Send a message directly or reach out via{' '}
            <a href={`mailto:${PROFILE.email}`} className="inline-link">
              {PROFILE.email}
            </a>
            .
          </p>
        </div>

        <div className="contact-form-card">
          <div aria-live="polite" className="visually-hidden">
            {announcement}
          </div>

          <p className="form-required-note">
            Fields marked with <span aria-hidden="true">*</span> are required.
          </p>

          <form
            aria-labelledby="contact-heading"
            noValidate
            onSubmit={handleSubmit}
            onReset={handleReset}
            className="contact-form"
          >
            {/* Honeypot field hidden from users and assistive tech */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor={ids.honeypot}>Website</label>
              <input
                id={ids.honeypot}
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, website: e.target.value }))
                }
              />
            </div>

            <div className="form-field">
              <label htmlFor={ids.name} className="form-label">
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.name = el;
                }}
                id={ids.name}
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                enterKeyHint="next"
                value={values.name}
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? ids.nameError : undefined}
                className={`form-control${errors.name ? ' is-invalid' : ''}`}
                onChange={(e) => handleChange('name', e.target.value)}
                onBlur={() => handleBlur('name')}
              />
              {errors.name && (
                <p id={ids.nameError} className="form-error">
                  <span role="img" aria-label="Error">
                    ⚠
                  </span>{' '}
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor={ids.email} className="form-label">
                Email address <span aria-hidden="true">*</span>
              </label>
              <span id={ids.emailHint} className="form-hint">
                Format: you@example.com
              </span>
              <input
                ref={(el) => {
                  fieldRefs.current.email = el;
                }}
                id={ids.email}
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={values.email}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={
                  errors.email ? `${ids.emailHint} ${ids.emailError}` : ids.emailHint
                }
                className={`form-control${errors.email ? ' is-invalid' : ''}`}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
              />
              {errors.email && (
                <p id={ids.emailError} className="form-error">
                  <span role="img" aria-label="Error">
                    ⚠
                  </span>{' '}
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor={ids.subject} className="form-label">
                Subject <span aria-hidden="true">*</span>
              </label>
              <input
                ref={(el) => {
                  fieldRefs.current.subject = el;
                }}
                id={ids.subject}
                name="subject"
                type="text"
                required
                minLength={3}
                maxLength={120}
                enterKeyHint="next"
                value={values.subject}
                aria-invalid={errors.subject ? 'true' : 'false'}
                aria-describedby={errors.subject ? ids.subjectError : undefined}
                className={`form-control${errors.subject ? ' is-invalid' : ''}`}
                onChange={(e) => handleChange('subject', e.target.value)}
                onBlur={() => handleBlur('subject')}
              />
              {errors.subject && (
                <p id={ids.subjectError} className="form-error">
                  <span role="img" aria-label="Error">
                    ⚠
                  </span>{' '}
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor={ids.message} className="form-label">
                Message <span aria-hidden="true">*</span>
              </label>
              <span id={ids.messageHint} className="form-hint">
                Share project details, role inquiries, or collaboration notes (minimum 10
                characters).
              </span>
              <textarea
                ref={(el) => {
                  fieldRefs.current.message = el;
                }}
                id={ids.message}
                name="message"
                required
                minLength={10}
                maxLength={2000}
                rows={5}
                value={values.message}
                aria-invalid={errors.message ? 'true' : 'false'}
                aria-describedby={
                  errors.message
                    ? `${ids.messageHint} ${ids.messageError}`
                    : ids.messageHint
                }
                className={`form-control form-textarea${errors.message ? ' is-invalid' : ''}`}
                onChange={(e) => handleChange('message', e.target.value)}
                onBlur={() => handleBlur('message')}
              />
              {errors.message && (
                <p id={ids.messageError} className="form-error">
                  <span role="img" aria-label="Error">
                    ⚠
                  </span>{' '}
                  {errors.message}
                </p>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-solid form-submit-btn">
                <Send size={15} aria-hidden="true" />
                Send Message
              </button>
              <button type="reset" className="btn-outline form-reset-btn">
                Clear Form
              </button>
            </div>
          </form>

          {submittedPayload && (
            <div className="form-status-banner" role="status">
              <div className="form-status-header">
                <CheckCircle2 size={18} aria-hidden="true" />
                <strong>Message prepared for {submittedPayload.name}</strong>
              </div>
              <p className="form-status-text">
                Your default email client should open with this message addressed to{' '}
                <a href={submittedPayload.mailtoHref} className="inline-link">
                  {PROFILE.email}
                </a>
                . If nothing opened, you can open your email app manually or copy the
                message below.
              </p>
              <div className="form-status-actions">
                <a href={submittedPayload.mailtoHref} className="btn-outline">
                  <Mail size={14} aria-hidden="true" />
                  Open Email App
                </a>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={handleCopyFallback}
                >
                  <Copy size={14} aria-hidden="true" />
                  {copied ? 'Copied!' : 'Copy Message'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
