import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CircleNotch } from '@phosphor-icons/react';
import { sendViaWhatsApp, submitForm } from '../../lib/forms';
import { emailRule, requiredText } from '../../lib/validation';
import { VEDIC_SERVICES } from '../../data/content';
import { Input, Select, Textarea } from '../ui/Field';
import { Button } from '../ui/Button';
import { FormDone, FormError, WhatsAppSubmit, type FormState } from './FormStatus';

type Values = {
  service: string;
  name: string;
  email: string;
  phone?: string;
  format?: string;
  location?: string;
  preferredDate?: string;
  message: string;
  botField?: string;
};

export function VedicForm() {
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
      const result = await submitForm('vedic', values);
      setState({ kind: 'done', result });
      if (result.status === 'handoff') window.location.href = result.mailto;
    } catch {
      setState({ kind: 'error', message: 'Sorry, we could not send your request just now.' });
    }
  };

  const onWhatsApp = ({ botField, ...values }: Values) => {
    if (botField) return;
    const url = sendViaWhatsApp('vedic', values);
    if (url) setState({ kind: 'done', result: { status: 'whatsapp', url } });
  };

  if (state.kind === 'done') {
    return (
      <FormDone
        tone="vedic"
        result={state.result}
        onReset={() => {
          if (state.result.status === 'sent') reset();
          setState({ kind: 'idle' });
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5" aria-label="Culture and Vedic Services enquiry">
      <div className="hidden" aria-hidden>
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" {...register('botField')} />
        </label>
      </div>
      <Select
        label="Service"
        required
        placeholder="Select a service"
        options={VEDIC_SERVICES.map((s) => s.title)}
        error={errors.service?.message}
        {...register('service', requiredText('Please choose a service.'))}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Your name" required autoComplete="name" error={errors.name?.message} {...register('name', requiredText('Please enter your name.', 2))} />
        <Input label="Email" required type="email" autoComplete="email" error={errors.email?.message} {...register('email', emailRule())} />
        <Input label="Phone or WhatsApp" type="tel" autoComplete="tel" placeholder="Include country code" {...register('phone')} />
        <Select label="Preferred format" placeholder="Select a format" options={['In person', 'Online', 'Either']} {...register('format')} />
        <Input label="City or location" placeholder="Where the service is needed" {...register('location')} />
        <Input label="Preferred date" type="date" {...register('preferredDate')} />
      </div>
      <Textarea label="Your requirement" required rows={4} placeholder="The occasion, space or questions you would like guidance on" error={errors.message?.message} {...register('message', requiredText('Please tell us a little about your requirement.', 10))} />
      {state.kind === 'error' ? <FormError message={state.message} /> : null}
      <div className="grid gap-4 pt-1">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button type="submit" variant="vedic" size="lg" disabled={isSubmitting} icon={isSubmitting ? <CircleNotch size={16} className="animate-spin" /> : undefined}>
          {isSubmitting ? 'Sending' : 'Send Request'}
        </Button>
          <WhatsAppSubmit onClick={handleSubmit(onWhatsApp)} disabled={isSubmitting} />
        </div>
        <p className="max-w-sm text-[0.8125rem] leading-relaxed text-muted">We will explain the scope, format and availability before anything is confirmed.</p>
      </div>
    </form>
  );
}
