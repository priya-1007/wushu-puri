import { useState } from 'react';
import { getFormModeNotice, submitEnquiry } from '../../../services/contactService';

/**
 * Config-driven visitor enquiry form with validation, privacy consent, and status banner.
 */
export default function EnquiryFormCard({ config, initialTopic }) {
  const defaultTopic =
    initialTopic && config.enquiryTopicOptions.includes(initialTopic)
      ? initialTopic
      : config.enquiryTopicOptions[0] || 'General Enquiry';

  const [values, setValues] = useState({
    visitorName: '',
    visitorEmail: '',
    visitorPhone: '',
    enquiryTopic: defaultTopic,
    preferredContactMethod: config.preferredContactMethodOptions?.[0] || 'Phone Call',
    message: '',
    privacyConsentProvided: false,
    website: '',
  });
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const demoNotice = getFormModeNotice();

  if (!config.formEnabled) {
    return (
      <div className="lg:col-span-7 bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-xl border border-outline dark:border-outline-dark shadow-md text-on-surface dark:text-on-dark">
        <h2 className="font-headline text-headline-md">{config.formHeading}</h2>
        <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted mt-2">
          Online enquiries are temporarily closed. Please use the association contact details to
          reach our secretariat.
        </p>
      </div>
    );
  }

  const updateField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (statusMessage) setStatusMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const res = await submitEnquiry(values);
      if (!res.ok) {
        setErrors(res.errors);
        setStatusMessage('');
        return;
      }

      setErrors({});
      setStatusMessage(res.message);
      setValues({
        visitorName: '',
        visitorEmail: '',
        visitorPhone: '',
        enquiryTopic: defaultTopic,
        preferredContactMethod: config.preferredContactMethodOptions?.[0] || 'Phone Call',
        message: '',
        privacyConsentProvided: false,
        website: '',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="enquiry-form-section"
      className="lg:col-span-7 bg-sand-ivory dark:bg-surface-dark-elevated rounded-xl p-gutter-xl border border-outline dark:border-outline-dark shadow-md text-on-surface dark:text-on-dark"
    >
      <div className="mb-gutter-lg">
        <h2 className="font-headline text-headline-md text-on-surface dark:text-on-dark">
          {config.formHeading}
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted mt-1">
          {config.introductoryInstruction}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) => updateField('website', e.target.value)}
            />
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface dark:text-on-dark">Name</span>
            <input
              type="text"
              value={values.visitorName}
              onChange={(e) => updateField('visitorName', e.target.value)}
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.visitorName)}
              className="w-full rounded bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark px-gutter-md py-2.5 font-body text-body-md text-on-surface dark:text-on-dark placeholder:text-on-surface-variant dark:placeholder:text-on-dark-muted focus:border-ocean-teal dark:focus:border-temple-gold focus:ring-0"
            />
            {errors.visitorName && (
              <span className="text-xs text-heritage-red font-body">{errors.visitorName}</span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface dark:text-on-dark">
              Email
            </span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-3 text-on-surface-variant dark:text-on-dark-muted text-body-lg pointer-events-none"
                aria-hidden="true"
              >
                mail
              </span>
              <input
                type="email"
                inputMode="email"
                value={values.visitorEmail}
                onChange={(e) =>
                  updateField(
                    'visitorEmail',
                    e.target.value.replace(/\s+/g, '').replace(/[^a-zA-Z0-9.@_%+-]/g, ''),
                  )
                }
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.visitorEmail)}
                className="w-full rounded bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark pl-10 pr-gutter-md py-2.5 font-body text-body-md text-on-surface dark:text-on-dark placeholder:text-on-surface-variant dark:placeholder:text-on-dark-muted focus:border-ocean-teal dark:focus:border-temple-gold focus:ring-0"
              />
            </div>
            {errors.visitorEmail && (
              <span className="text-xs text-heritage-red font-body">{errors.visitorEmail}</span>
            )}
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {config.phoneFieldEnabled && (
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface dark:text-on-dark">
                Phone Number (10 digits)
              </span>
              <div className="relative flex items-center">
                <span className="px-3 py-2.5 rounded-l border border-r-0 border-outline dark:border-outline-dark bg-surface-container dark:bg-surface-dark-elevated font-mono text-body-sm text-on-surface-variant dark:text-on-dark-muted select-none">
                  +91
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={values.visitorPhone}
                  onChange={(e) =>
                    updateField('visitorPhone', e.target.value.replace(/\D/g, '').slice(0, 10))
                  }
                  placeholder="9876543210"
                  aria-invalid={Boolean(errors.visitorPhone)}
                  className="w-full rounded-r bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark px-gutter-md py-2.5 font-mono tabular-nums text-body-md text-on-surface dark:text-on-dark placeholder:text-on-surface-variant dark:placeholder:text-on-dark-muted focus:border-ocean-teal dark:focus:border-temple-gold focus:ring-0"
                />
              </div>
              {errors.visitorPhone && (
                <span className="text-xs text-heritage-red font-body">{errors.visitorPhone}</span>
              )}
            </label>
          )}

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface dark:text-on-dark">
              Topic
            </span>
            <select
              value={values.enquiryTopic}
              onChange={(e) => updateField('enquiryTopic', e.target.value)}
              className="w-full rounded bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark px-gutter-md py-2.5 font-body text-body-md text-on-surface dark:text-on-dark focus:border-ocean-teal dark:focus:border-temple-gold focus:ring-0"
            >
              {config.enquiryTopicOptions.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </label>
        </div>

        {config.showPreferredContactMethodField && (
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface dark:text-on-dark">
              Preferred Contact Method
            </span>
            <select
              value={values.preferredContactMethod}
              onChange={(e) => updateField('preferredContactMethod', e.target.value)}
              className="w-full rounded bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark px-gutter-md py-2.5 font-body text-body-md text-on-surface dark:text-on-dark focus:border-ocean-teal dark:focus:border-temple-gold focus:ring-0"
            >
              {config.preferredContactMethodOptions.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface dark:text-on-dark">
            Message
          </span>
          <textarea
            rows={4}
            value={values.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Share details about your enquiry, age group, or dojo location..."
            aria-invalid={Boolean(errors.message)}
            className="w-full rounded bg-surface dark:bg-surface-dark border border-outline dark:border-outline-dark px-gutter-md py-2.5 font-body text-body-md text-on-surface dark:text-on-dark placeholder:text-on-surface-variant dark:placeholder:text-on-dark-muted focus:border-ocean-teal dark:focus:border-temple-gold focus:ring-0"
          />
          {errors.message && (
            <span className="text-xs text-heritage-red font-body">{errors.message}</span>
          )}
        </label>

        <label className="flex flex-col gap-1 pt-1 cursor-pointer">
          <span className="flex items-start gap-gutter-sm">
            <input
              type="checkbox"
              checked={values.privacyConsentProvided}
              onChange={(e) => updateField('privacyConsentProvided', e.target.checked)}
              className="mt-1 rounded border-outline dark:border-outline-dark text-ocean-teal focus:ring-ocean-teal dark:focus:ring-temple-gold"
            />
            <span className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
              {config.privacyConsentWording}
            </span>
          </span>
          {errors.privacyConsentProvided && (
            <span className="text-xs text-heritage-red font-body">
              {errors.privacyConsentProvided}
            </span>
          )}
        </label>

        {errors.form && (
          <div
            role="alert"
            className="rounded-lg border border-heritage-red/40 bg-heritage-red/10 px-gutter-md py-2.5 font-body text-body-sm text-heritage-red"
          >
            {errors.form}
          </div>
        )}

        {demoNotice && !statusMessage && (
          <p className="font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
            {demoNotice}
          </p>
        )}

        <div className="pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded bg-temple-gold text-on-temple-gold font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity"
          >
            <span>{isSubmitting ? 'Sending...' : 'Send Enquiry'}</span>
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              send
            </span>
          </button>

          {statusMessage && (
            <span
              role="status"
              className="font-label text-label-md text-ocean-teal dark:text-temple-gold"
            >
              {statusMessage}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
