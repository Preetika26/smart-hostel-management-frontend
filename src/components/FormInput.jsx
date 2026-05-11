import { useState } from 'react';
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';

const FormInput = ({ label, type = 'text', name, value, onChange, placeholder, required = false, error, options, rows, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const baseClass = "input-glass w-full px-4 py-3 text-sm";

  // Select input
  if (type === 'select') {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-surface-300">
            {label} {required && <span className="text-red-400">*</span>}
          </label>
        )}
        <select
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className={`${baseClass} appearance-none cursor-pointer`}
          {...props}
        >
          <option value="" className="bg-white text-surface-100">{placeholder || 'Select...'}</option>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-white text-surface-100">
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-red-600 text-xs">{error}</p>}
      </div>
    );
  }

  // Textarea
  if (type === 'textarea') {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-surface-300">
            {label} {required && <span className="text-red-600">*</span>}
          </label>
        )}
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={rows || 3}
          className={`${baseClass} resize-none`}
          {...props}
        />
        {error && <p className="text-red-600 text-xs">{error}</p>}
      </div>
    );
  }

  // Regular input (with password toggle)
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-surface-300">
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type={inputType}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={baseClass}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-brand-400 transition-colors"
          >
            {showPassword ? <HiOutlineEyeOff size={18} /> : <HiOutlineEye size={18} />}
          </button>
        )}
      </div>
      {error && <p className="text-red-600 text-xs">{error}</p>}
    </div>
  );
};

export default FormInput;
