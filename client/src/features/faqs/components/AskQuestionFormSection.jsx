import { useState } from 'react';
import { getFormModeNotice, submitVisitorQuestion } from '../../../services/faqService';

/**
 * Config-driven Ask a Question form with field validation and accessible status feedback.
 */
export default function AskQuestionFormSection({ config }) {
  const [formValues, setFormValues] = useState({
    visitorName: '',
    visitorEmail: '',
    questionTopic: config.questionCategoryOptions?.[0] || 'Admissions & Training',
    questionText: '',
    consentAccepted: false,
    website: '',
  });
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const demoNotice = getFormModeNotice();

  if (!config.formEnabled) {
    return (
      <section className="bg-sand-ivory dark:bg-surface-dark-elevated py-section border-t border-outline dark:border-outline-dark">
        <div className="max-w-4xl mx-auto px-page-margin">
          <div className="bg-surface dark:bg-surface-dark rounded-2xl p-gutter-xl border border-outline dark:border-outline-dark text-center">
            <h2 className="font-headline text-headline-md text-on-surface dark:text-on-dark">
              {config.formHeading}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted mt-2">
              Visitor question submissions are temporarily closed. Please visit our Contact Us page.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const updateField = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (statusMessage) setStatusMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const result = await submitVisitorQuestion(formValues);
      if (!result.ok) {
        setErrors(result.errors);
        setStatusMessage('');
        return;
      }

      setErrors({});
      setStatusMessage(result.message);
      setFormValues({
        visitorName: '',
        visitorEmail: '',
        questionTopic: config.questionCategoryOptions?.[0] || 'Admissions & Training',
        questionText: '',
        consentAccepted: false,
        website: '',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="ask-question"
      className="bg-sand-ivory dark:bg-surface-dark-elevated py-section border-t border-outline dark:border-outline-dark transition-colors duration-state-change"
    >
      <div className="max-w-4xl mx-auto px-page-margin">
        <div className="bg-surface dark:bg-surface-dark rounded-2xl p-gutter-xl border border-outline dark:border-outline-dark shadow-md">
          <div className="mb-gutter-lg">
            <h2 className="font-headline text-headline-lg text-on-surface dark:text-on-dark">
              {config.formHeading}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant dark:text-on-dark-muted mt-1">
              {config.formInstruction}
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
                  value={formValues.website}
                  onChange={(e) => updateField('website', e.target.value)}
                />
              </label>
            </div>
            {(config.nameFieldEnabled || config.emailFieldEnabled) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                {config.nameFieldEnabled && (
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-on-surface dark:text-on-dark">
                      Your Name
                    </span>
                    <input
                      type="text"
                      value={formValues.visitorName}
                      onChange={(e) => updateField('visitorName', e.target.value)}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.visitorName)}
                      className="w-full rounded bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark px-gutter-md py-2.5 font-body text-body-md text-on-surface dark:text-on-dark focus:border-deep-dark-teal dark:focus:border-temple-gold focus:ring-0"
                    />
                    {errors.visitorName && (
                      <span className="text-xs text-heritage-red font-body">
                        {errors.visitorName}
                      </span>
                    )}
                  </label>
                )}

                {config.emailFieldEnabled && (
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-on-surface dark:text-on-dark">
                      Email Address
                    </span>
                    <input
                      type="email"
                      inputMode="email"
                      value={formValues.visitorEmail}
                      onChange={(e) =>
                        updateField(
                          'visitorEmail',
                          e.target.value.replace(/\s+/g, '').replace(/[^a-zA-Z0-9.@_%+-]/g, ''),
                        )
                      }
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.visitorEmail)}
                      className="w-full rounded bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark px-gutter-md py-2.5 font-body text-body-md text-on-surface dark:text-on-dark focus:border-deep-dark-teal dark:focus:border-temple-gold focus:ring-0"
                    />
                    {errors.visitorEmail && (
                      <span className="text-xs text-heritage-red font-body">
                        {errors.visitorEmail}
                      </span>
                    )}
                  </label>
                )}
              </div>
            )}

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface dark:text-on-dark">
                Category
              </span>
              <select
                value={formValues.questionTopic}
                onChange={(e) => updateField('questionTopic', e.target.value)}
                className="w-full rounded bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark px-gutter-md py-2.5 font-body text-body-md text-on-surface dark:text-on-dark focus:border-deep-dark-teal dark:focus:border-temple-gold focus:ring-0"
              >
                {config.questionCategoryOptions.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface dark:text-on-dark">
                Your Question
              </span>
              <textarea
                rows={4}
                value={formValues.questionText}
                onChange={(e) => updateField('questionText', e.target.value)}
                placeholder="Type your question here..."
                aria-invalid={Boolean(errors.questionText)}
                className="w-full rounded bg-sand-ivory dark:bg-surface-dark-elevated border border-outline dark:border-outline-dark px-gutter-md py-2.5 font-body text-body-md text-on-surface dark:text-on-dark focus:border-deep-dark-teal dark:focus:border-temple-gold focus:ring-0"
              />
              {errors.questionText && (
                <span className="text-xs text-heritage-red font-body">{errors.questionText}</span>
              )}
            </label>

            <label className="flex flex-col gap-1">
              <span className="flex items-start gap-gutter-sm font-body text-body-sm text-on-surface-variant dark:text-on-dark-muted">
                <input
                  type="checkbox"
                  checked={formValues.consentAccepted}
                  onChange={(e) => updateField('consentAccepted', e.target.checked)}
                  className="mt-1 rounded border-outline text-deep-dark-teal focus:ring-temple-gold"
                />
                <span>
                  I consent to Puri District Wushu Association using my contact details solely to
                  respond to this question.
                </span>
              </span>
              {errors.consentAccepted && (
                <span className="text-xs text-heritage-red font-body">
                  {errors.consentAccepted}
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

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3 rounded bg-temple-gold text-on-temple-gold font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity"
              >
                <span>{isSubmitting ? 'Sending...' : 'Submit Question'}</span>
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
      </div>
    </section>
  );
}
