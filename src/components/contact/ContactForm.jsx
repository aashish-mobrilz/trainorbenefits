import { CheckCircle2, RotateCcw, Send } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { contactContent } from '../../data/siteContent';
import { Button } from '../common/Button';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export function ContactForm() {
  const { isModern } = useTheme();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
  };

  const inputClass = (hasError) =>
    `w-full px-4 py-3 text-sm md:text-base bg-[var(--color-background)] text-[var(--color-text)] border transition ${
      isModern ? 'rounded-xl' : 'rounded-md'
    } ${
      hasError
        ? 'border-red-600 focus:border-red-600'
        : 'border-[var(--color-border-strong)] focus:border-[var(--color-primary)]'
    }`;

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`border border-[var(--color-primary)] bg-[var(--color-primary-soft)]/50 p-6 md:p-8 ${
          isModern ? 'rounded-2xl' : 'rounded-lg'
        }`}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[var(--color-primary)] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-xl font-semibold text-[var(--color-text)]">
              {contactContent.form.successTitle}
            </h3>
            <p className="mt-2 text-sm md:text-base text-[var(--color-text-secondary)] leading-relaxed">
              {contactContent.form.successMessage}
            </p>
            <div className="mt-4 p-4 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-sm space-y-1">
              <p>
                <strong>Name:</strong> {values.name}
              </p>
              <p>
                <strong>Email:</strong> {values.email}
              </p>
              {values.phone && (
                <p>
                  <strong>Phone:</strong> {values.phone}
                </p>
              )}
              {values.message && (
                <p>
                  <strong>Message:</strong> {values.message}
                </p>
              )}
            </div>
            <div className="mt-5">
              <Button variant="secondary" size="sm" onClick={handleReset}>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Send Another Prototype Inquiry</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8 shadow-[var(--shadow-card)] ${
        isModern ? 'rounded-2xl' : 'rounded-lg'
      }`}
    >
      <h3 className="text-2xl font-semibold text-[var(--color-text)]">
        {contactContent.form.title}
      </h3>
      <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
        {contactContent.form.subtitle}
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[var(--color-text)] mb-1.5">
            Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Your full name"
            className={inputClass(Boolean(errors.name))}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-[var(--color-text)] mb-1.5">
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="you@company.com"
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-[var(--color-text)] mb-1.5">
            Phone Number <span className="text-xs font-normal text-[var(--color-muted)]">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="(561) 555-0123"
            className={inputClass(false)}
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-semibold text-[var(--color-text)] mb-1.5">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={handleChange}
            placeholder="Tell us about your team size, upcoming renewal, or benefits questions..."
            className={inputClass(false)}
          />
        </div>

        <Button type="submit" variant="accent" size="lg" className="w-full sm:w-auto">
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{contactContent.form.submitLabel}</span>
        </Button>
      </div>
    </form>
  );
}
