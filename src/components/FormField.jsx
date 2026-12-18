export default function FormField({
  label,
  id,
  name,
  type = 'text',
  as = 'input',
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  required = false,
  autoComplete,
  options = [],
  rows = 4,
  hint,
  disabled = false,
}) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const isCheckbox = type === 'checkbox';

  let control;

  if (as === 'select') {
    control = (
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`field-control ${error ? 'field-control--error' : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        required={required}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else if (as === 'textarea') {
    control = (
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        rows={rows}
        placeholder={placeholder}
        className={`field-control ${error ? 'field-control--error' : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        required={required}
      />
    );
  } else if (isCheckbox) {
    control = (
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={Boolean(value)}
        onChange={onChange}
        onBlur={onBlur}
        className="field-checkbox"
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        disabled={disabled}
      />
    );
  } else {
    control = (
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`field-control ${error ? 'field-control--error' : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy}
        disabled={disabled}
        required={required}
      />
    );
  }

  return (
    <div className={`form-field ${error ? 'form-field--invalid' : ''} ${isCheckbox ? 'form-field--checkbox' : ''}`}>
      {isCheckbox ? (
        <label htmlFor={id} className="form-field__checkbox-label">
          {control}
          <span>
            {label}
            {required ? ' *' : ''}
          </span>
        </label>
      ) : (
        <>
          <label htmlFor={id} className="form-field__label">
            {label}
            {required ? ' *' : ''}
          </label>
          {control}
        </>
      )}

      {hint && !error && (
        <p id={`${id}-hint`} className="form-field__hint">
          {hint}
        </p>
      )}

      {error && (
        <p id={`${id}-error`} className="form-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}