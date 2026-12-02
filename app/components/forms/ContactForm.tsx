import * as React from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";

export const DEFAULT_INQUIRY_TOPICS = [
  "Bespoke Jewellery Commission",
  "Diamond & Solitaire Consultation",
  "Bridal Styling Appointment",
  "Order & Delivery Support",
  "General Inquiry",
] as const;

export const MAX_MESSAGE_LENGTH = 1000;
export const MIN_MESSAGE_LENGTH = 15;

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  topic: string;
  subject: string;
  message: string;
  consent: boolean;
}

export type ContactFormField = keyof ContactFormValues;
export type ContactFormErrors = Partial<Record<ContactFormField, string>>;
export type ContactFormTouched = Partial<Record<ContactFormField, boolean>>;

export interface ContactFormSubmission extends ContactFormValues {
  referenceId: string;
  submittedAt: string;
}

export interface ContactValidationOptions {
  showPhoneField?: boolean;
  showTopicField?: boolean;
  requireConsent?: boolean;
}

export interface ContactFormProps {
  /** Heading displayed at the top of the form. */
  title?: string;
  /** Short supporting sentence below the heading. */
  subtitle?: string;
  /** Custom inquiry topic options for the topic selector. */
  inquiryTopics?: readonly string[];
  /** Optional preselected topic value. */
  defaultTopic?: string;
  /** Optional initial values for any subset of fields. */
  defaultValues?: Partial<ContactFormValues>;
  /** Label for the primary submit button. @default "Send Inquiry" */
  submitLabel?: string;
  /** Toggle optional phone input visibility. @default true */
  showPhoneField?: boolean;
  /** Toggle inquiry topic dropdown visibility. @default true */
  showTopicField?: boolean;
  /** Require explicit inquiry handling acknowledgement checkbox. @default true */
  requireConsent?: boolean;
  /** Optional sync or async callback invoked after validation succeeds. */
  onSubmit?: (submission: ContactFormSubmission) => void | Promise<void>;
  /** Optional CSS class names applied to the outer container. */
  className?: string;
  /** Optional data-testid prefix. @default "contact-form" */
  testId?: string;
}

const STRICT_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;

const PHONE_CHAR_REGEX = /^[+\d\s()-]+$/;

function createReferenceId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `JJ-INQ-${randomDigits}`;
}

export function validateContactField<K extends ContactFormField>(
  field: K,
  value: ContactFormValues[K],
  options: ContactValidationOptions = {},
): string | undefined {
  const {
    showPhoneField = true,
    showTopicField = true,
    requireConsent = true,
  } = options;

  switch (field) {
    case "name": {
      const trimmed = String(value).trim();
      if (!trimmed) {
        return "Please enter your full name.";
      }
      if (trimmed.length < 2) {
        return "Name must be at least 2 characters.";
      }
      if (trimmed.length > 80) {
        return "Name must be 80 characters or fewer.";
      }
      return undefined;
    }

    case "email": {
      const trimmed = String(value).trim();
      if (!trimmed) {
        return "Please enter your email address.";
      }
      if (trimmed.length > 254 || !STRICT_EMAIL_REGEX.test(trimmed)) {
        return "Please enter a valid email address (e.g., name@example.com).";
      }
      return undefined;
    }

    case "phone": {
      if (!showPhoneField) return undefined;
      const trimmed = String(value).trim();
      if (!trimmed) return undefined; // Optional field
      if (!PHONE_CHAR_REGEX.test(trimmed)) {
        return "Phone number can only include digits, spaces, +, -, and parentheses.";
      }
      const digitsOnly = trimmed.replace(/\D/g, "");
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        return "Please enter a valid phone number with 10 to 15 digits.";
      }
      return undefined;
    }

    case "topic": {
      if (!showTopicField) return undefined;
      if (!String(value).trim()) {
        return "Please select an inquiry topic.";
      }
      return undefined;
    }

    case "subject": {
      const trimmed = String(value).trim();
      if (!trimmed) {
        return "Please enter a subject for your inquiry.";
      }
      if (trimmed.length < 4) {
        return "Subject must be at least 4 characters.";
      }
      if (trimmed.length > 120) {
        return "Subject must be 120 characters or fewer.";
      }
      return undefined;
    }

    case "message": {
      const trimmed = String(value).trim();
      if (!trimmed) {
        return "Please share details about your inquiry.";
      }
      if (trimmed.length < MIN_MESSAGE_LENGTH) {
        return `Message must be at least ${MIN_MESSAGE_LENGTH} characters.`;
      }
      if (trimmed.length > MAX_MESSAGE_LENGTH) {
        return `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
      }
      return undefined;
    }

    case "consent": {
      if (!requireConsent) return undefined;
      if (!value) {
        return "Please confirm that we may review and respond to your inquiry.";
      }
      return undefined;
    }

    default:
      return undefined;
  }
}

export function validateContactForm(
  values: ContactFormValues,
  options: ContactValidationOptions = {},
): ContactFormErrors {
  const fields: ContactFormField[] = [
    "name",
    "email",
    "phone",
    "topic",
    "subject",
    "message",
    "consent",
  ];
  const errors: ContactFormErrors = {};

  for (const field of fields) {
    const error = validateContactField(field, values[field], options);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}

function buildInitialValues(
  topics: readonly string[],
  defaultTopic?: string,
  defaultValues?: Partial<ContactFormValues>,
): ContactFormValues {
  const initialTopic =
    defaultValues?.topic ?? defaultTopic ?? topics[0] ?? "General Inquiry";
  return {
    name: defaultValues?.name ?? "",
    email: defaultValues?.email ?? "",
    phone: defaultValues?.phone ?? "",
    topic: initialTopic,
    subject: defaultValues?.subject ?? "",
    message: defaultValues?.message ?? "",
    consent: defaultValues?.consent ?? false,
  };
}

export const ContactForm: React.FC<ContactFormProps> = ({
  title = "Private Client Inquiry",
  subtitle = "Write to our jewellery specialists for bespoke commissions, solitaire consultations, or order assistance.",
  inquiryTopics = DEFAULT_INQUIRY_TOPICS,
  defaultTopic,
  defaultValues,
  submitLabel = "Send Inquiry",
  showPhoneField = true,
  showTopicField = true,
  requireConsent = true,
  onSubmit,
  className = "",
  testId = "contact-form",
}) => {
  const formUid = React.useId();

  const validationOptions = React.useMemo<ContactValidationOptions>(
    () => ({ showPhoneField, showTopicField, requireConsent }),
    [showPhoneField, showTopicField, requireConsent],
  );

  const [values, setValues] = React.useState<ContactFormValues>(() =>
    buildInitialValues(inquiryTopics, defaultTopic, defaultValues),
  );
  const [touched, setTouched] = React.useState<ContactFormTouched>({});
  const [errors, setErrors] = React.useState<ContactFormErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] =
    React.useState<ContactFormSubmission | null>(null);

  const nameRef = React.useRef<HTMLInputElement | null>(null);
  const emailRef = React.useRef<HTMLInputElement | null>(null);
  const phoneRef = React.useRef<HTMLInputElement | null>(null);
  const topicRef = React.useRef<HTMLSelectElement | null>(null);
  const subjectRef = React.useRef<HTMLInputElement | null>(null);
  const messageRef = React.useRef<HTMLTextAreaElement | null>(null);
  const consentRef = React.useRef<HTMLInputElement | null>(null);

  const handleFieldChange = <K extends ContactFormField>(
    field: K,
    nextValue: ContactFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (submitError) setSubmitError(null);

    if (touched[field] || hasAttemptedSubmit) {
      const fieldError = validateContactField(field, nextValue, validationOptions);
      setErrors((prev) => {
        if (!fieldError) {
          const rest = { ...prev };
          delete rest[field];
          return rest;
        }
        return { ...prev, [field]: fieldError };
      });
    }
  };

  const handleFieldBlur = <K extends ContactFormField>(field: K) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateContactField(
      field,
      values[field],
      validationOptions,
    );
    setErrors((prev) => {
      if (!fieldError) {
        const rest = { ...prev };
        delete rest[field];
        return rest;
      }
      return { ...prev, [field]: fieldError };
    });
  };

  const focusFirstInvalidField = (nextErrors: ContactFormErrors) => {
    const fieldOrder: Array<{
      field: ContactFormField;
      ref: React.RefObject<{ focus: () => void } | null>;
    }> = [
      { field: "name", ref: nameRef },
      { field: "email", ref: emailRef },
      { field: "phone", ref: phoneRef },
      { field: "topic", ref: topicRef },
      { field: "subject", ref: subjectRef },
      { field: "message", ref: messageRef },
      { field: "consent", ref: consentRef },
    ];

    for (const entry of fieldOrder) {
      if (nextErrors[entry.field] && entry.ref.current) {
        entry.ref.current.focus();
        break;
      }
    }
  };

  const handleReset = () => {
    setValues(buildInitialValues(inquiryTopics, defaultTopic, defaultValues));
    setTouched({});
    setErrors({});
    setHasAttemptedSubmit(false);
    setSubmitError(null);
    setSubmittedRecord(null);
  };

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setHasAttemptedSubmit(true);
    setTouched({
      name: true,
      email: true,
      phone: true,
      topic: true,
      subject: true,
      message: true,
      consent: true,
    });

    const nextErrors = validateContactForm(values, validationOptions);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalidField(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const normalizedSubmission: ContactFormSubmission = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      topic: showTopicField ? values.topic.trim() : "",
      subject: values.subject.trim(),
      message: values.message.trim(),
      consent: values.consent,
      referenceId: createReferenceId(),
      submittedAt: new Date().toISOString(),
    };

    try {
      await onSubmit?.(normalizedSubmission);
      setSubmittedRecord(normalizedSubmission);
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : "We could not submit your inquiry right now. Please try again.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeErrorEntries = Object.entries(errors).filter(
    ([, msg]) => Boolean(msg),
  );
  const messageLength = values.message.length;
  const topicId = `${formUid}-topic`;
  const topicErrorId = `${topicId}-error`;
  const messageId = `${formUid}-message`;
  const messageErrorId = `${messageId}-error`;
  const messageHelperId = `${messageId}-helper`;
  const consentId = `${formUid}-consent`;
  const consentErrorId = `${consentId}-error`;

  return (
    <div
      data-testid={testId}
      className={`rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 shadow-xs ${className}`}
    >
      <div className="border-b border-neutral-100 pb-5 mb-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F172A] tracking-tight text-balance">
          {title}
        </h2>
        <p className="mt-2 text-sm text-neutral-600 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>

      {submittedRecord ? (
        <div
          role="status"
          aria-live="polite"
          data-testid={`${testId}-success`}
          className="space-y-6"
        >
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-200/70 pb-3 mb-4">
              <h3 className="font-serif text-xl font-semibold text-[#064E3B]">
                Inquiry Received
              </h3>
              <span
                data-testid={`${testId}-reference`}
                className="font-mono text-xs font-semibold text-[#064E3B] tabular-nums"
              >
                Ref: {submittedRecord.referenceId}
              </span>
            </div>

            <p className="text-sm text-neutral-700 leading-relaxed">
              Thank you,{" "}
              <strong className="font-semibold text-[#0F172A]">
                {submittedRecord.name}
              </strong>
              . Your inquiry regarding{" "}
              <strong className="font-semibold text-[#0F172A]">
                {submittedRecord.subject}
              </strong>{" "}
              has been recorded for{" "}
              <span className="font-medium text-[#0F172A]">
                {submittedRecord.email}
              </span>
              .
            </p>

            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-neutral-600 border-t border-emerald-200/70 pt-4">
              {submittedRecord.topic && (
                <div>
                  <dt className="text-neutral-500">Topic</dt>
                  <dd className="font-medium text-[#0F172A] mt-0.5">
                    {submittedRecord.topic}
                  </dd>
                </div>
              )}
              {submittedRecord.phone && (
                <div>
                  <dt className="text-neutral-500">Phone</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#0F172A] mt-0.5">
                    {submittedRecord.phone}
                  </dd>
                </div>
              )}
            </dl>

            <p className="mt-4 text-xs text-neutral-500">
              Demonstration preview: Inquiries are validated and summarized locally without external transmission.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="primary"
              onClick={handleReset}
              data-testid={`${testId}-reset-after-submit`}
              className="whitespace-nowrap shrink-0"
            >
              Send Another Inquiry
            </Button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleFormSubmit}
          noValidate
          data-testid={`${testId}-form`}
          className="space-y-5"
        >
          {hasAttemptedSubmit && activeErrorEntries.length > 0 && (
            <div
              role="alert"
              data-testid={`${testId}-error-summary`}
              className="rounded-lg border border-rose-200 bg-rose-50/70 px-4 py-3 text-xs text-rose-800"
            >
              <p className="font-semibold">
                Please correct{" "}
                <span className="tabular-nums">{activeErrorEntries.length}</span>{" "}
                {activeErrorEntries.length === 1 ? "field" : "fields"} before submitting your inquiry.
              </p>
            </div>
          )}

          {submitError && (
            <div
              role="alert"
              data-testid={`${testId}-submit-error`}
              className="rounded-lg border border-rose-200 bg-rose-50/70 px-4 py-3 text-xs font-medium text-rose-800"
            >
              {submitError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              ref={nameRef}
              id={`${formUid}-name`}
              name="name"
              type="text"
              label="Full Name"
              autoComplete="name"
              required
              placeholder="Aarav Mehta"
              value={values.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              onBlur={() => handleFieldBlur("name")}
              errorMessage={errors.name}
              data-testid={`${testId}-name`}
            />

            <Input
              ref={emailRef}
              id={`${formUid}-email`}
              name="email"
              type="email"
              label="Email Address"
              autoComplete="email"
              required
              placeholder="name@example.com"
              value={values.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
              onBlur={() => handleFieldBlur("email")}
              errorMessage={errors.email}
              data-testid={`${testId}-email`}
            />
          </div>

          {(showPhoneField || showTopicField) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {showPhoneField && (
                <Input
                  ref={phoneRef}
                  id={`${formUid}-phone`}
                  name="phone"
                  type="tel"
                  label="Phone Number (Optional)"
                  autoComplete="tel"
                  placeholder="+91 98201 44510"
                  helperText="Include country code for callback requests."
                  value={values.phone}
                  onChange={(e) => handleFieldChange("phone", e.target.value)}
                  onBlur={() => handleFieldBlur("phone")}
                  errorMessage={errors.phone}
                  data-testid={`${testId}-phone`}
                />
              )}

              {showTopicField && (
                <div className="w-full flex flex-col gap-1.5">
                  <label
                    htmlFor={topicId}
                    className="text-xs font-semibold tracking-wide text-[#0f172a]"
                  >
                    Inquiry Topic
                    <span className="text-rose-600 ml-1" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <select
                    ref={topicRef}
                    id={topicId}
                    name="topic"
                    required
                    value={values.topic}
                    onChange={(e) => handleFieldChange("topic", e.target.value)}
                    onBlur={() => handleFieldBlur("topic")}
                    aria-invalid={errors.topic ? "true" : undefined}
                    aria-describedby={errors.topic ? topicErrorId : undefined}
                    data-testid={`${testId}-topic`}
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-[#0f172a] bg-white transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-1 ${
                      errors.topic
                        ? "border-rose-600 focus-visible:ring-rose-500 focus-visible:border-rose-600"
                        : "border-neutral-300 hover:border-neutral-400 focus-visible:border-[#064e3b] focus-visible:ring-[#064e3b]"
                    }`}
                  >
                    <option value="">Select a topic</option>
                    {inquiryTopics.map((topicOption) => (
                      <option key={topicOption} value={topicOption}>
                        {topicOption}
                      </option>
                    ))}
                  </select>
                  {errors.topic && (
                    <p
                      id={topicErrorId}
                      role="alert"
                      className="text-xs font-medium text-rose-700"
                    >
                      {errors.topic}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <Input
            ref={subjectRef}
            id={`${formUid}-subject`}
            name="subject"
            type="text"
            label="Subject"
            required
            placeholder="Custom 18KT diamond band sizing and engraving"
            value={values.subject}
            onChange={(e) => handleFieldChange("subject", e.target.value)}
            onBlur={() => handleFieldBlur("subject")}
            errorMessage={errors.subject}
            data-testid={`${testId}-subject`}
          />

          <div className="w-full flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor={messageId}
                className="text-xs font-semibold tracking-wide text-[#0f172a]"
              >
                Message
                <span className="text-rose-600 ml-1" aria-hidden="true">
                  *
                </span>
              </label>
              <span
                className={`text-xs font-mono tabular-nums ${
                  messageLength > MAX_MESSAGE_LENGTH
                    ? "text-rose-700 font-semibold"
                    : "text-neutral-500"
                }`}
              >
                {messageLength} / {MAX_MESSAGE_LENGTH}
              </span>
            </div>

            <textarea
              ref={messageRef}
              id={messageId}
              name="message"
              rows={5}
              required
              maxLength={MAX_MESSAGE_LENGTH + 50}
              placeholder="Share preferred metal purity, approximate budget, ring size, or desired consultation date..."
              value={values.message}
              onChange={(e) => handleFieldChange("message", e.target.value)}
              onBlur={() => handleFieldBlur("message")}
              aria-invalid={errors.message ? "true" : undefined}
              aria-describedby={
                errors.message ? messageErrorId : messageHelperId
              }
              data-testid={`${testId}-message`}
              className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#0f172a] bg-white transition-colors placeholder:text-neutral-400 resize-y min-h-[120px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-1 ${
                errors.message
                  ? "border-rose-600 focus-visible:ring-rose-500 focus-visible:border-rose-600"
                  : "border-neutral-300 hover:border-neutral-400 focus-visible:border-[#064e3b] focus-visible:ring-[#064e3b]"
              }`}
            />

            {errors.message ? (
              <p
                id={messageErrorId}
                role="alert"
                className="text-xs font-medium text-rose-700"
              >
                {errors.message}
              </p>
            ) : (
              <p id={messageHelperId} className="text-xs text-neutral-500">
                Minimum {MIN_MESSAGE_LENGTH} characters so our showroom advisor can prepare relevant options.
              </p>
            )}
          </div>

          {requireConsent && (
            <div className="space-y-1.5">
              <label
                htmlFor={consentId}
                className="flex items-start gap-3 min-h-[44px] py-1 text-xs text-neutral-700 cursor-pointer select-none"
              >
                <input
                  ref={consentRef}
                  id={consentId}
                  name="consent"
                  type="checkbox"
                  checked={values.consent}
                  onChange={(e) =>
                    handleFieldChange("consent", e.target.checked)
                  }
                  onBlur={() => handleFieldBlur("consent")}
                  aria-invalid={errors.consent ? "true" : undefined}
                  aria-describedby={errors.consent ? consentErrorId : undefined}
                  data-testid={`${testId}-consent`}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded-xs border-neutral-300 text-[#064e3b] focus-visible:ring-2 focus-visible:ring-[#b45309]"
                />
                <span className="leading-relaxed">
                  I agree to allow Jawed Jewellers to review these details and respond to my inquiry.
                </span>
              </label>

              {errors.consent && (
                <p
                  id={consentErrorId}
                  role="alert"
                  className="text-xs font-medium text-rose-700"
                >
                  {errors.consent}
                </p>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-neutral-100">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                variant="primary"
                isLoading={isSubmitting}
                loadingText="Sending..."
                data-testid={`${testId}-submit`}
                className="whitespace-nowrap shrink-0"
              >
                {submitLabel}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={handleReset}
                disabled={isSubmitting}
                data-testid={`${testId}-reset`}
                className="whitespace-nowrap shrink-0"
              >
                Clear Form
              </Button>
            </div>

            <p className="text-xs text-neutral-500">
              Demonstration form · Validated locally
            </p>
          </div>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
