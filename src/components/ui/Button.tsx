import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

type LinkButtonProps = BaseProps & {
  to: string;
  href?: never;
};

type AnchorButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: never;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#1664F5] hover:bg-[#2563EB] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white shadow-sm shadow-[#3B82F6]/20 hover:shadow-md hover:shadow-[#3B82F6]/25 hover:-translate-y-0.5 border border-transparent',
  secondary:
    'bg-transparent hover:bg-slate-100 dark:hover:bg-white/[0.06] text-[#0A1F44] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] hover:border-slate-300 dark:hover:border-white/25 hover:-translate-y-0.5',
  ghost:
    'bg-transparent text-[#1664F5] dark:text-[#3B82F6] hover:text-[#1254D4] dark:hover:text-[#60A5FA] px-0',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 disabled:opacity-50 disabled:pointer-events-none';

export function Button(props: ButtonProps) {
  const variant = props.variant ?? 'primary';
  const paddingClass = variant === 'ghost' ? 'py-2' : 'px-5 py-2.5 sm:px-6 sm:py-3';
  const classes = `${BASE_CLASSES} ${paddingClass} ${VARIANT_CLASSES[variant]} ${props.className ?? ''}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {props.children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const { variant: _v, children, className: _c, ...rest } = props;
    return (
      <a className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const { variant: _v, children, className: _c, type = 'button', ...rest } = props;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
