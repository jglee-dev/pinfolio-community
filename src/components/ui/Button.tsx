import type { ComponentProps } from 'react';

const BASE =
  'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-panel border px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:cursor-default disabled:opacity-55';

const VARIANTS = {
  primary: 'border-brand-primary bg-brand-primary text-text-inverse hover:bg-brand-primary-hover',
  secondary: 'border-border-strong bg-bg-surface text-text-primary hover:bg-bg-canvas',
};

type Variant = keyof typeof VARIANTS;

/** 링크를 버튼 모양으로 쓸 때: <Link className={buttonClass('primary')} /> */
export const buttonClass = (variant: Variant = 'secondary', className = '') => `${BASE} ${VARIANTS[variant]} ${className}`;

type ButtonProps = ComponentProps<'button'> & { variant?: Variant };

export function Button({ variant, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}
