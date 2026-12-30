import React, { forwardRef, useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import FormField from './FormField.jsx';
import './CustomSelectField.css';

const CustomSelectField = forwardRef(function CustomSelectField({
  id,
  label,
  name,
  className = '',
  value,
  options,
  placeholder = 'Choose an option',
  onChange,
  error = false,
  errorMessage = 'Choose an option to continue.',
}, forwardedRef) {
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const selectedIndex = options.findIndex((option) => option.value === value);
  const activeOptionId = isOpen && activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined;

  useEffect(() => {
    if (!isOpen) return undefined;

    function closeOnOutsidePointer(event) {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false);
    }

    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, [isOpen]);

  function openAt(index) {
    setActiveIndex(Math.max(0, Math.min(index, options.length - 1)));
    setIsOpen(true);
  }

  function selectOption(index) {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      openAt(isOpen ? activeIndex + 1 : (selectedIndex >= 0 ? selectedIndex : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      openAt(isOpen ? activeIndex - 1 : (selectedIndex >= 0 ? selectedIndex : options.length - 1));
    } else if (event.key === 'Home' && isOpen) {
      event.preventDefault();
      openAt(0);
    } else if (event.key === 'End' && isOpen) {
      event.preventDefault();
      openAt(options.length - 1);
    } else if ((event.key === 'Enter' || event.key === ' ') && isOpen) {
      event.preventDefault();
      selectOption(activeIndex);
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      setIsOpen(false);
    } else if (event.key === 'Tab' && isOpen) {
      setIsOpen(false);
    }
  }

  function setTriggerRef(element) {
    triggerRef.current = element;
    if (typeof forwardedRef === 'function') forwardedRef(element);
    else if (forwardedRef) forwardedRef.current = element;
  }

  const selectedOption = options.find((option) => option.value === value);

  return (
    <FormField id={id} label={label} className={`custom-select-field${className ? ` ${className}` : ''}`}>
      <div className={`custom-select${isOpen ? ' is-open' : ''}`} ref={rootRef}>
        <input type="hidden" name={name} value={value} />
        <button
          ref={setTriggerRef}
          className={`custom-select__trigger${error ? ' has-error' : ''}`}
          id={id}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={`${id}-listbox`}
          aria-activedescendant={activeOptionId}
          aria-required="true"
          aria-invalid={error}
          aria-describedby={error ? `${id}-error` : undefined}
          onClick={() => (isOpen ? setIsOpen(false) : openAt(selectedIndex >= 0 ? selectedIndex : 0))}
          onKeyDown={handleKeyDown}
        >
          <span className={selectedOption ? '' : 'is-placeholder'}>{selectedOption?.label || placeholder}</span>
          <ChevronDown className="custom-select__chevron" size={19} strokeWidth={1.8} aria-hidden="true" />
        </button>
        {isOpen && (
          <div className="custom-select__listbox" id={`${id}-listbox`} role="listbox" aria-labelledby={id}>
            {options.map((option, index) => (
              <button
                className={`custom-select__option${index === activeIndex ? ' is-active' : ''}`}
                id={`${id}-option-${index}`}
                key={option.value}
                type="button"
                role="option"
                tabIndex={-1}
                aria-selected={option.value === value}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectOption(index)}
              >
                <span>{option.label}</span>
                {option.value === value && <Check size={17} aria-hidden="true" />}
              </button>
            ))}
          </div>
        )}
        {error && <p className="custom-select__error" id={`${id}-error`}>{errorMessage}</p>}
      </div>
    </FormField>
  );
});

export default CustomSelectField;
