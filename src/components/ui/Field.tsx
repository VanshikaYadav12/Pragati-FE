import {
  forwardRef,
  type ForwardedRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react'
import { cx } from '../../lib/cx'

const baseInputCls =
  'w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-700/40 focus:outline-none focus:ring-2 transition'

const validCls = 'border-brand-100 focus:border-brand-300 focus:ring-brand-200/60'
const invalidCls = 'border-red-300 focus:border-red-400 focus:ring-red-200/60'

export type SelectOption = { value: string; label: string }

type CommonProps = {
  id: string
  label: string
  className?: string
  error?: string | null
  hint?: ReactNode
}

type InputFieldProps = CommonProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
    as?: 'input'
  }

type TextareaFieldProps = CommonProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> & {
    as: 'textarea'
  }

type SelectFieldProps = CommonProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> & {
    as: 'select'
    options: readonly SelectOption[]
  }

export type FieldProps = InputFieldProps | TextareaFieldProps | SelectFieldProps

type AnyRef = ForwardedRef<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>

const Field = forwardRef(function Field(props: FieldProps, ref: AnyRef) {
  const { label, id, className, error, hint } = props
  const describedByIds = [error ? `${id}-error` : null, hint ? `${id}-hint` : null]
    .filter(Boolean)
    .join(' ')
  const ariaDescribedBy = describedByIds.length > 0 ? describedByIds : undefined
  const inputCls = cx(baseInputCls, error ? invalidCls : validCls)

  let control: ReactNode
  if (props.as === 'textarea') {
    const { label: _l, id: _i, className: _c, error: _e, hint: _h, as: _a, ...rest } = props
    void _l; void _i; void _c; void _e; void _h; void _a
    control = (
      <textarea
        id={id}
        ref={ref as ForwardedRef<HTMLTextAreaElement>}
        rows={3}
        aria-invalid={error ? true : undefined}
        aria-describedby={ariaDescribedBy}
        className={inputCls}
        {...rest}
      />
    )
  } else if (props.as === 'select') {
    const {
      label: _l, id: _i, className: _c, error: _e, hint: _h, as: _a, options, ...rest
    } = props
    void _l; void _i; void _c; void _e; void _h; void _a
    control = (
      <select
        id={id}
        ref={ref as ForwardedRef<HTMLSelectElement>}
        aria-invalid={error ? true : undefined}
        aria-describedby={ariaDescribedBy}
        className={inputCls}
        {...rest}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    )
  } else {
    const { label: _l, id: _i, className: _c, error: _e, hint: _h, as: _a, ...rest } = props
    void _l; void _i; void _c; void _e; void _h; void _a
    control = (
      <input
        id={id}
        ref={ref as ForwardedRef<HTMLInputElement>}
        aria-invalid={error ? true : undefined}
        aria-describedby={ariaDescribedBy}
        className={inputCls}
        {...rest}
      />
    )
  }

  return (
    <label htmlFor={id} className={cx('flex flex-col gap-1.5', className)}>
      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-ink-700/70">
        {label}
      </span>
      {control}
      {hint && !error && (
        <span id={`${id}-hint`} className="text-[11px] text-ink-700/55">
          {hint}
        </span>
      )}
      {error && (
        <span
          id={`${id}-error`}
          role="alert"
          className="text-[12px] font-medium text-red-600"
        >
          {error}
        </span>
      )}
    </label>
  )
})

export default Field
