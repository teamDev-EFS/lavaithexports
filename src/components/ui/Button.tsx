import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from '@phosphor-icons/react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'gold' | 'light' | 'outline' | 'outline-light' | 'vedic' | 'whatsapp';
type Size = 'md' | 'lg';

const base =
  'group relative inline-flex max-w-full items-center justify-center gap-3 text-left leading-tight sm:whitespace-nowrap rounded-full font-semibold tracking-[0.01em] transition-[transform,background-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60';

const variants: Record<Variant, { button: string; icon: string }> = {
  primary: {
    button: 'bg-navy-900 text-white hover:bg-navy-800 shadow-[0_12px_30px_-14px_rgba(11,42,80,0.7)]',
    icon: 'bg-white/12 text-gold-300',
  },
  gold: {
    button: 'bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-[0_14px_34px_-16px_rgba(186,138,68,0.9)]',
    icon: 'bg-navy-950/10 text-navy-950',
  },
  light: {
    button: 'bg-white text-navy-900 hover:bg-gold-100',
    icon: 'bg-navy-900/8 text-navy-900',
  },
  outline: {
    button: 'bg-transparent text-navy-900 ring-1 ring-navy-900/20 hover:ring-navy-900/50 hover:bg-navy-900/[0.03]',
    icon: 'bg-navy-900/6 text-navy-900',
  },
  'outline-light': {
    button: 'bg-white/[0.04] text-white ring-1 ring-white/30 hover:ring-white/60 hover:bg-white/10',
    icon: 'bg-white/12 text-white',
  },
  whatsapp: {
    button: 'bg-[#1f8f4e] text-white hover:bg-[#1a7a43] shadow-[0_14px_34px_-16px_rgba(31,143,78,0.9)]',
    icon: 'bg-white/15 text-white',
  },
  vedic: {
    button: 'bg-saffron-500 text-vedic-950 hover:bg-saffron-400 shadow-[0_14px_34px_-16px_rgba(217,130,43,0.9)]',
    icon: 'bg-vedic-950/10 text-vedic-950',
  },
};

const sizes: Record<Size, { button: string; icon: string }> = {
  md: { button: 'min-h-12 py-2 pl-6 pr-2 text-[0.9rem]', icon: 'h-8 w-8 shrink-0' },
  lg: { button: 'min-h-14 py-2.5 pl-7 pr-2.5 text-[0.95rem]', icon: 'h-9 w-9 shrink-0' },
};

type Common = {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode | false;
  className?: string;
  children: ReactNode;
};

function Inner({ variant = 'primary', size = 'md', icon, children }: Omit<Common, 'className'>) {
  return (
    <>
      <span>{children}</span>
      {icon === false ? null : (
        <span
          aria-hidden
          className={cn(
            'flex items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105',
            variants[variant].icon,
            sizes[size].icon,
          )}
        >
          {icon ?? <ArrowUpRight size={16} weight="bold" />}
        </span>
      )}
    </>
  );
}

const classes = (variant: Variant = 'primary', size: Size = 'md', icon: Common['icon'], className?: string) =>
  cn(base, variants[variant].button, sizes[size].button, icon === false && 'px-6', className);

export function ButtonLink({ to, variant, size, icon, className, children, ...rest }: Common & Omit<ComponentProps<typeof Link>, 'className' | 'children'>) {
  return (
    <Link to={to} className={classes(variant, size, icon, className)} {...rest}>
      <Inner variant={variant} size={size} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

export function ButtonAnchor({ href, variant, size, icon, className, children, ...rest }: Common & Omit<ComponentProps<'a'>, 'className' | 'children'>) {
  return (
    <a href={href} className={classes(variant, size, icon, className)} {...rest}>
      <Inner variant={variant} size={size} icon={icon}>
        {children}
      </Inner>
    </a>
  );
}

export function Button({ variant, size, icon, className, children, type = 'button', ...rest }: Common & Omit<ComponentProps<'button'>, 'className' | 'children'>) {
  return (
    <button type={type} className={classes(variant, size, icon, className)} {...rest}>
      <Inner variant={variant} size={size} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}

/** Quiet text link with an animated underline, for secondary navigation inside sections. */
export function TextLink({ to, children, className, tone = 'dark' }: { to: string; children: ReactNode; className?: string; tone?: 'dark' | 'light' }) {
  return (
    <Link
      to={to}
      className={cn(
        'group inline-flex items-center gap-2 text-sm font-semibold',
        tone === 'dark' ? 'text-navy-900' : 'text-white',
        className,
      )}
    >
      <span className="relative">
        {children}
        <span
          className={cn(
            'absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-x-0',
            tone === 'dark' ? 'bg-gold-500' : 'bg-gold-400',
          )}
        />
      </span>
      <ArrowUpRight size={14} weight="bold" className="text-gold-600 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
