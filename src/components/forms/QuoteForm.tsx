import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CircleNotch } from '@phosphor-icons/react';
import { PRODUCTS } from '../../data/products';
import { sendViaWhatsApp, submitForm } from '../../lib/forms';
import { emailRule, requiredText } from '../../lib/validation';
import { Input, Select, Textarea, Checkbox } from '../ui/Field';
import { Button } from '../ui/Button';
import { FormDone, FormError, WhatsAppSubmit, type FormState } from './FormStatus';
import { cn } from '../../lib/cn';

const OTHER = 'Multiple products or other';

type Values = {
  product: string;
  productForm?: string;
  quantity: string;
  frequency?: string;
  destinationCountry: string;
  destinationPort?: string;
  packaging?: string;
  privateLabel?: string;
  requirements?: string;
  sampleRequest?: boolean;
  company: string;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  botField?: string;
};

type Props = {
  variant?: 'full' | 'compact';
  defaultProduct?: string;
  className?: string;
};

export function QuoteForm({ variant = 'full', defaultProduct, className }: Props) {
  const [state, setState] = useState<FormState>({ kind: 'idle' });
  const productName = PRODUCTS.find((p) => p.slug === defaultProduct)?.name ?? '';
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    defaultValues: { product: productName, sampleRequest: false },
  });

  const onSubmit = async ({ botField, ...values }: Values) => {
    if (botField) {
      setState({ kind: 'done', result: { status: 'sent' } });
      return;
    }
    try {
      const result = await submitForm('quote', values);
      setState({ kind: 'done', result });
      if (result.status === 'handoff') window.location.href = result.mailto;
    } catch {
      setState({ kind: 'error', message: 'Sorry, we could not send your enquiry just now.' });
    }
  };

  const onWhatsApp = ({ botField, ...values }: Values) => {
    if (botField) return;
    const url = sendViaWhatsApp('quote', values);
    if (url) setState({ kind: 'done', result: { status: 'whatsapp', url } });
  };

  if (state.kind === 'done') {
    return (
      <FormDone
        result={state.result}
        onReset={() => {
          if (state.result.status === 'sent') reset({ product: productName, sampleRequest: false });
          setState({ kind: 'idle' });
        }}
      />
    );
  }

  const full = variant === 'full';
  const productOptions = [...PRODUCTS.map((p) => p.name), OTHER];

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn('grid gap-5', className)} aria-label="Request a quote">
      <div className="hidden" aria-hidden>
        <label>
          Leave this field empty
          <input tabIndex={-1} autoComplete="off" {...register('botField')} />
        </label>
      </div>

      {full ? <FormLegend>Your requirement</FormLegend> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Select label="Product" required placeholder="Select a product" options={productOptions} error={errors.product?.message} {...register('product', requiredText('Please choose a product.'))} />
        {full ? (
          <Input label="Preferred form or grade" placeholder="e.g. powder, 80 to 100 mesh" {...register('productForm')} />
        ) : (
          <Input label="Required quantity" required placeholder="e.g. 5 MT or one 20ft container" error={errors.quantity?.message} {...register('quantity', requiredText('Please tell us the quantity you need.'))} />
        )}
        {full ? (
          <>
            <Input label="Required quantity" required placeholder="e.g. 5 MT or one 20ft container" error={errors.quantity?.message} {...register('quantity', requiredText('Please tell us the quantity you need.'))} />
            <Select
              label="Expected order frequency"
              placeholder="Select frequency"
              options={['Trial or one-time order', 'Monthly', 'Quarterly', 'Seasonal', 'Not sure yet']}
              {...register('frequency')}
            />
          </>
        ) : null}
        <Input label="Destination country" required placeholder="e.g. United Arab Emirates" error={errors.destinationCountry?.message} {...register('destinationCountry', requiredText('Please enter the destination country.', 2))} />
        {full ? (
          <Input label="Destination port" placeholder="If known, e.g. Jebel Ali" {...register('destinationPort')} />
        ) : (
          <Select
            label="Expected order frequency"
            placeholder="Select frequency"
            options={['Trial or one-time order', 'Monthly', 'Quarterly', 'Seasonal', 'Not sure yet']}
            {...register('frequency')}
          />
        )}
      </div>

      {full ? (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input label="Packaging preference" placeholder="e.g. 25 kg bags with liner" {...register('packaging')} />
            <Select label="Private label" placeholder="Select an option" options={['Not required', 'Required', 'Open to discuss']} {...register('privateLabel')} />
          </div>
          <Textarea
            label="Specifications or compliance documents"
            rows={3}
            placeholder="Test parameters, certificates or documents your market requires"
            {...register('requirements')}
          />
          <Checkbox label="I would like to request a sample, where available for my destination." {...register('sampleRequest')} />
          <FormLegend>Your details</FormLegend>
        </>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Company name" required autoComplete="organization" error={errors.company?.message} {...register('company', requiredText('Please enter your company name.', 2))} />
        <Input label="Contact person" required autoComplete="name" error={errors.name?.message} {...register('name', requiredText('Please enter your name.', 2))} />
        <Input label="Business email" required type="email" autoComplete="email" error={errors.email?.message} {...register('email', emailRule('Please enter a valid business email.'))} />
        <Input label="Phone or WhatsApp" type="tel" autoComplete="tel" placeholder="Include country code" {...register('phone')} />
      </div>
      <Textarea label="Anything else we should know" rows={full ? 4 : 3} {...register('message')} />

      {state.kind === 'error' ? <FormError message={state.message} /> : null}

      <div className="grid gap-4 pt-1">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} icon={isSubmitting ? <CircleNotch size={16} className="animate-spin" /> : undefined}>
          {isSubmitting ? 'Sending' : 'Request a Quote'}
        </Button>
          <WhatsAppSubmit onClick={handleSubmit(onWhatsApp)} disabled={isSubmitting} />
        </div>
        <p className="max-w-sm text-[0.8125rem] leading-relaxed text-muted">
          We use your details only to respond to this enquiry. See our{' '}
          <a href="/privacy-policy" className="underline decoration-gold-400 underline-offset-2 hover:text-navy-900">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}

export function FormLegend({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-4 pt-2">
      <span className="font-display text-xl text-navy-900">{children}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
