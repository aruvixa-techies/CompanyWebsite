import { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { validatePhoneNumberLength } from 'libphonenumber-js';
import PhoneInput, { isPossiblePhoneNumber } from 'react-phone-number-input';
import flags from 'react-phone-number-input/flags';
import { SERVICES } from '../../data/services';
import { sendLead } from '../../utils/lead';

interface ContactFormProps {
  defaultService?: string;
  sourcePage?: string;
  compact?: boolean;
}

const BUDGET_OPTIONS = [
  'Flexible / Let’s discuss',
  'Under ₹50,000',
  '₹50,000 – ₹1,50,000',
  '₹1,50,000 – ₹5,00,000',
  '₹5,00,000+',
];

export function ContactForm({
  defaultService,
  sourcePage = '/contact',
  compact = false,
}: ContactFormProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: defaultService ?? SERVICES[0].title,
    budget: BUDGET_OPTIONS[0],
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) {
      setError('Please complete your name, email address, phone number, and project message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!isPossiblePhoneNumber(form.phone)) {
      setError('Please enter a valid phone number for the selected country.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await sendLead({
        ...form,
        sourcePage,
      });
      setSuccessMessage(result.message);
      setForm({
        name: '',
        email: '',
        phone: '',
        service: defaultService ?? SERVICES[0].title,
        budget: BUDGET_OPTIONS[0],
        message: '',
      });
    } catch {
      setError('Unable to send your enquiry right now. Please reach out via WhatsApp or call +91 82484 52675.');
    } finally {
      setSubmitting(false);
    }
  };

  if (successMessage) {
    return (
      <div className="py-10 px-4 text-center space-y-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#10B981]/15 text-[#10B981]">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-bold text-[#0A1F44] dark:text-[#F8FAFC]">
          Enquiry Received
        </h3>
        <p className="text-sm text-[#475569] dark:text-[#94A3B8] max-w-md mx-auto leading-relaxed">
          {successMessage}
        </p>
        <button
          type="button"
          onClick={() => setSuccessMessage(null)}
          className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-xl bg-[#1664F5] dark:bg-[#3B82F6] text-white text-sm font-semibold hover:opacity-95 transition-opacity"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputClass =
    'w-full min-h-[44px] px-3.5 rounded-xl border border-[#E2E8F0] dark:border-white/[0.1] bg-[#F8FAFC] dark:bg-[#08111F] text-[#0A1F44] dark:text-[#F8FAFC] placeholder:text-[#64748B] text-sm transition-colors focus:border-[#3B82F6] focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 px-4 py-3 text-sm text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${sourcePage}-name`}
            className="block text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1.5"
          >
            Full Name
          </label>
          <input
            id={`${sourcePage}-name`}
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label
            htmlFor={`${sourcePage}-phone`}
            className="block text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1.5"
          >
            Phone / WhatsApp
          </label>
          <PhoneInput
            id={`${sourcePage}-phone`}
            name="phone"
            required
            type="tel"
            inputMode="numeric"
            defaultCountry="IN"
            international
            countryCallingCodeEditable={false}
            limitMaxLength
            flags={flags}
            value={form.phone || undefined}
            onChange={(phone) => {
              let nextPhone = phone ?? '';
              while (
                nextPhone &&
                validatePhoneNumberLength(nextPhone) === 'TOO_LONG'
              ) {
                nextPhone = nextPhone.slice(0, -1);
              }
              setForm((current) => ({ ...current, phone: nextPhone }));
            }}
            countrySelectProps={{ 'aria-label': 'Select country calling code' }}
            className="phone-field"
            placeholder="Enter phone number"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${sourcePage}-email`}
            className="block text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1.5"
          >
            Email Address
          </label>
          <input
            id={`${sourcePage}-email`}
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass}
            placeholder="you@company.com"
          />
        </div>

        <div>
          <label
            htmlFor={`${sourcePage}-service`}
            className="block text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1.5"
          >
            Service
          </label>
          <select
            id={`${sourcePage}-service`}
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={inputClass}
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Multiple / Custom Package">Multiple / Custom Package</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${sourcePage}-budget`}
          className="block text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1.5"
        >
          Estimated Budget
        </label>
        <select
          id={`${sourcePage}-budget`}
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          className={inputClass}
        >
          {BUDGET_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`${sourcePage}-message`}
          className="block text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1.5"
        >
          Project Brief
        </label>
        <textarea
          id={`${sourcePage}-message`}
          rows={compact ? 3 : 4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full p-3.5 rounded-xl border border-[#E2E8F0] dark:border-white/[0.1] bg-[#F8FAFC] dark:bg-[#08111F] text-[#0A1F44] dark:text-[#F8FAFC] placeholder:text-[#64748B] text-sm transition-colors focus:border-[#3B82F6] focus:outline-none"
          placeholder="Tell us what you are building, automating, or improving..."
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 min-h-[48px] rounded-xl bg-[#1664F5] dark:bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-60 text-white font-semibold text-sm shadow-sm shadow-[#3B82F6]/20 transition-all"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <span>Send Enquiry</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </>
        )}
      </button>
    </form>
  );
}
