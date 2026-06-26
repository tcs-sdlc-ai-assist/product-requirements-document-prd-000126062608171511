import PropTypes from 'prop-types';

export function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  required = false,
  placeholder,
  as = 'input',
  options = [],
  disabled = false,
}) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const hasError = Boolean(error);

  const sharedProps = {
    id,
    name,
    value,
    onChange,
    disabled,
    placeholder,
    'aria-required': required || undefined,
    'aria-invalid': hasError || undefined,
    'aria-describedby': hasError ? errorId : undefined,
    className: `w-full rounded-lg border bg-surface px-3 py-2 text-foreground placeholder:text-foreground-muted transition-shadow duration-fast focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent ${hasError ? 'border-error' : 'border-border'} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`,
  };

  const renderControl = () => {
    if (as === 'textarea') {
      return <textarea {...sharedProps} rows={4} />;
    }

    if (as === 'select') {
      return (
        <select {...sharedProps}>
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => {
            const optValue = typeof opt === 'object' ? opt.value : opt;
            const optLabel = typeof opt === 'object' ? opt.label : opt;
            return (
              <option key={optValue} value={optValue}>
                {optLabel}
              </option>
            );
          })}
        </select>
      );
    }

    return <input {...sharedProps} type={type} />;
  };

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-foreground"
        >
          {label}
          {required && (
            <span className="ml-1 text-error" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {renderControl()}

      {hasError && (
        <p
          id={errorId}
          role="alert"
          className="text-sm text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}

FormField.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
  required: PropTypes.bool,
  placeholder: PropTypes.string,
  as: PropTypes.oneOf(['input', 'textarea', 'select']),
  options: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        value: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
      }),
    ])
  ),
  disabled: PropTypes.bool,
};
