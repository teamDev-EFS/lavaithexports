import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CircleNotch } from '@phosphor-icons/react';
import { sendViaWhatsApp, submitForm } from '../../lib/forms';
import { emailRule, requiredText } from '../../lib/validation';
import { Input, Select, Textarea } from '../ui/Field';
import { Button } from '../ui/Button';
import { FormDone, FormError, WhatsAppSubmit, type FormState } from './FormStatus';

type Values = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
  botField?: string;
};

export function ContactForm() {
  const [state, setState] = useState<FormState>({ kind: 'idle' });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>();

  const onSubmit = async ({ botField, ...values }: Values) => {
    if (botField) {
      setState({ kind: 'done', result: { status: 'sent' } });
      return;
    }
    try {
      const result = await submitForm('contact', values);
      setState({ kind: 'done', result });
      if (result.status === 'handoff') window.location.href = result.mailto;
    } catch {
      setState({ kind: 'error', message: 'Sorry, we could not send your message just now.' });
    }
  };

  const onWhatsApp = ({ botField, ...values }: Values) => {
    if (botField) return;
    const url = sendViaWhatsApp('contact', values);
    if (url) setState({ kind: 'done', result: { status: 'whatsapp', url } });
  };

  if (state.kind === 'done') {
    return (
      <FormDone
        result={state.result}
        onReset={() => {
          if (state.result.status === 'sent') reset();
          setState({ kind: 'idle' });
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5" aria-label="Contact Lavaith Exports">
      <div className="hidden" aria-hidden>
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" {...register('botField')} />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Your name" required autoComplete="name" error={errors.name?.message} {...register('name', requiredText('Please enter your name.', 2))} />
        <Input label="Company" autoComplete="organization" {...register('company')} />
        <Input label="Email" required type="email" autoComplete="email" error={errors.email?.message} {...register('email', emailRule())} />
        <Input label="Phone or WhatsApp" type="tel" autoComplete="tel" placeholder="Include country code" {...register('phone')} />
      </div>
      <Select
        label="What is your enquiry about?"
        required
        placeholder="Select a topic"
        options={['Product availability', 'Samples', 'Partnership or supply', 'Vedic Pooja, Astrology & Vastu', 'Something else']}
        error={errors.topic?.message}
        {...register('topic', requiredText('Please choose a topic.'))}
      />
      <Textarea label="Message" required rows={5} error={errors.message?.message} {...register('message', requiredText('Please add a short message so we can help.', 10))} />
      {state.kind === 'error' ? <FormError message={state.message} /> : null}
      <div className="grid gap-4 pt-1">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button type="submit" size="lg" disabled={isSubmitting} icon={isSubmitting ? <CircleNotch size={16} className="animate-spin" /> : undefined}>
          {isSubmitting ? 'Sending' : 'Send Message'}
        </Button>
          <WhatsAppSubmit onClick={handleSubmit(onWhatsApp)} disabled={isSubmitting} />
        </div>
        <p className="max-w-sm text-[0.8125rem] leading-relaxed text-muted">
          We use your details only to reply to you. See our{' '}
          <a href="/privacy-policy" className="underline decoration-gold-400 underline-offset-2 hover:text-navy-900">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
