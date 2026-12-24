import { useState } from 'react';

/**
 * Reusable password input with accessible Show/Hide eye toggle matching admin light and dark themes.
 */
export default function PasswordField({
  label,
  value,
  onChange,
  placeholder = '',
  autoComplete = 'current-password',
  required = false,
  id,
  name,
  helperText = '',
  inputClassName = '',
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label htmlFor={id} className="font-label text-sm font-medium">
          {label}
        </label>
      ) : null}
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          required={required}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={
            inputClassName ||
            'w-full rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/50 dark:bg-surface-dark pl-3.5 pr-11 py-2.5 text-sm text-on-surface dark:text-on-dark placeholder:text-on-surface-variant/60 dark:placeholder:text-on-dark-muted/60 focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold'
          }
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${label || 'password'}` : `Show ${label || 'password'}`}
          aria-pressed={visible}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-on-surface-variant dark:text-on-dark-muted hover:text-ocean-teal dark:hover:text-temple-gold focus:outline-none focus:ring-2 focus:ring-ocean-teal dark:focus:ring-temple-gold"
        >
          <span className="material-symbols-outlined text-[18px] leading-none" aria-hidden="true">
            {visible ? 'visibility_off' : 'visibility'}
          </span>
        </button>
      </div>
      {helperText ? (
        <span className="text-xs text-on-surface-variant dark:text-on-dark-muted">
          {helperText}
        </span>
      ) : null}
    </div>
  );
}
