import './FormField.css';
import { useState } from 'react';

export const FormField = ({ 
  type, 
  name, 
  placeholder, 
  value, 
  onChange,
  required,
  rows 
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  
  const isValid = type === 'email' 
    ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    : value.trim().length > 0;

  const showError = touched && required && !isValid;

  const handleChange = (e) => {
    onChange(name, e.target.value);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setTouched(true);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  return (
    <div className={`form-field ${isFocused ? 'focused' : ''} ${showError ? 'error' : ''}`}>
      {type === 'textarea' ? (
        <textarea
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required={required}
          rows={rows}
          className="form-input"
        />
      ) : (
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required={required}
          className="form-input"
        />
      )}
      
      {showError && (
        <span className="error-message">
          {type === 'email' ? 'Введите корректный email' : 'Это поле обязательно'}
        </span>
      )}
    </div>
  );
};