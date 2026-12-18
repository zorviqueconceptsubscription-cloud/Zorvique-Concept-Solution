'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { toast, Toaster } from 'sonner';
import {
  contactSchema,
  contactDefaults,
  SERVICE_OPTIONS,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
} from '@/lib/validations/contact';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils/cn';

const inputClass =
  'block w-full min-h-12 rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-subtle transition-[border-color,box-shadow] duration-200 focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/15 focus:outline-none aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger/15';

const FORM_ID = 'contact-form';

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(contactSchema), defaultValues: contactDefaults, mode: 'onTouched' });

  // Record when the form became interactive (used by the server's bot check).
  useEffect(() => {
    const form = document.getElementById(FORM_ID);
    if (form) form.dataset.startedAt = String(Date.now());
  }, [sent]);

  const detail = useWatch({ control, name: 'detail' });

  const onSubmit = async (values, event) => {
    const form = event.target;
    if (form.dataset.busy) return; // guard against double submits
    form.dataset.busy = 'true';
    try {
      const payload = { ...values, website: form.elements.website?.value ?? '', startedAt: Number(form.dataset.startedAt) };
      await axios.post('/api/contact', payload, { timeout: 15000 });
      setSent(true);
      reset(contactDefaults);
      toast.success('Thanks — your message is on its way.');
    } catch (err) {
      const data = err.response?.data;
      if (data?.fieldErrors) {
        for (const [field, messages] of Object.entries(data.fieldErrors)) {
          setError(field, { message: messages?.[0] });
        }
      }
      toast.error(data?.error ?? 'We couldn’t send your message. Please check your connection and try again.');
    } finally {
      delete form.dataset.busy;
    }
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start rounded-[var(--radius-card)] border border-line bg-surface p-8 sm:p-10">
        <span className="grid size-14 place-items-center rounded-2xl bg-success/10 text-success">
          <Icon name="check" className="size-7" strokeWidth={2.25} />
        </span>
        <h2 className="display-md mt-6">Thank you — we’ve got it.</h2>
        <p className="mt-4 max-w-md leading-relaxed text-muted">
          A real person will read your message and reply by email, usually within one business day. If it’s helpful,
          we’ll suggest a time for a short call.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>
          Send another message
        </Button>
        <Toaster position="bottom-center" richColors />
      </div>
    );
  }

  return (
    <form
      id={FORM_ID}
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-busy={isSubmitting}
      className="relative rounded-[var(--radius-card)] border border-line bg-surface p-6 shadow-card sm:p-8"
    >
      <Suspense fallback={null}>
        <ServicePrefill setValue={setValue} />
      </Suspense>

      {/* Honeypot: hidden from people, tempting to bots. Not registered with the form. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cf-website">Leave this field empty</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" error={errors.name} required>
          <input id="name" autoComplete="name" className={inputClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name')} />
        </Field>
        <Field label="Email" name="email" error={errors.email} required>
          <input id="email" type="email" autoComplete="email" inputMode="email" className={inputClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')} />
        </Field>
        <Field label="Phone" name="phone" error={errors.phone} hint="Optional">
          <input id="phone" type="tel" autoComplete="tel" inputMode="tel" className={inputClass} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} {...register('phone')} />
        </Field>
        <Field label="Company" name="company" error={errors.company} hint="Optional">
          <input id="company" autoComplete="organization" className={inputClass} aria-invalid={!!errors.company} aria-describedby={errors.company ? 'company-error' : undefined} {...register('company')} />
        </Field>

        <Field label="What do you need help with?" name="service" error={errors.service} required className="sm:col-span-2">
          <Select id="service" options={SERVICE_OPTIONS} placeholder="Choose the closest option" invalid={!!errors.service} {...register('service')} />
          {detail && (
            <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1 text-sm text-accent-700">
              Interested in: <strong className="font-semibold">{detail}</strong>
              <button type="button" onClick={() => setValue('detail', '')} className="grid size-5 place-items-center rounded-full hover:bg-accent-100" aria-label="Remove service detail">
                <Icon name="close" className="size-3" />
              </button>
            </p>
          )}
        </Field>

        <Field label="Estimated budget" name="budget" error={errors.budget} hint="Optional">
          <Select id="budget" options={BUDGET_OPTIONS} placeholder="Select a range" invalid={!!errors.budget} {...register('budget')} />
        </Field>
        <Field label="Timeline" name="timeline" error={errors.timeline} hint="Optional">
          <Select id="timeline" options={TIMELINE_OPTIONS} placeholder="Select a timeline" invalid={!!errors.timeline} {...register('timeline')} />
        </Field>

        <Field label="Tell us about your project" name="message" error={errors.message} required className="sm:col-span-2">
          <textarea
            id="message"
            rows={6}
            placeholder="What are you trying to build or fix? Who will use it? Is there a deadline?"
            className={cn(inputClass, 'min-h-40 resize-y')}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
            {...register('message')}
          />
        </Field>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-sm text-muted">
          We only use your details to reply to this inquiry. No newsletters, no sharing.
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </Button>
      </div>
      <Toaster position="bottom-center" richColors />
    </form>
  );
}

/** Pre-selects the service chosen in the mega-menu (?service=…&detail=…). */
function ServicePrefill({ setValue }) {
  const params = useSearchParams();
  useEffect(() => {
    const service = params.get('service');
    const detail = params.get('detail');
    if (service && SERVICE_OPTIONS.includes(service)) {
      setValue('service', service, { shouldValidate: true });
      setValue('detail', detail ? detail.slice(0, 120) : '');
    }
  }, [params, setValue]);
  return null;
}

function Field({ label, name, error, hint, required, className, children }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 flex items-baseline justify-between gap-2 text-sm font-semibold text-ink">
        <span>
          {label}
          {required && <span className="text-danger" aria-hidden="true"> *</span>}
        </span>
        {hint && <span className="text-xs font-normal text-subtle">{hint}</span>}
      </label>
      {children}
      {error?.message && (
        <p id={`${name}-error`} role="alert" className="mt-2 text-sm text-danger">
          {error.message}
        </p>
      )}
    </div>
  );
}

function Select({ id, options, placeholder, invalid, ref, ...props }) {
  return (
    <div className="relative">
      <select
        id={id}
        ref={ref}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className={cn(inputClass, 'appearance-none pr-11')}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <Icon name="chevronDown" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
    </div>
  );
}
