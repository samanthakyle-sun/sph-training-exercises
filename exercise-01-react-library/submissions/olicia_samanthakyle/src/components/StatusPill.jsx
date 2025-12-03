import React from 'react';

function StatusPill({ label, variant = 'default', size = 'md' }) {
  const base =
    'inline-flex items-center justify-center rounded-full text-center leading-none';

  const sizeStyles = {
    md: 'h-6 w-24 text-xs font-semibold',
    sm: 'h-4 w-16 text-[10px] font-semibold',
  };

  const colorStyles = {
    default: 'bg-slate-300 text-slate-800',
    available: 'bg-green-500 text-white',
    borrowed: 'bg-yellow-400 text-slate-900',
    ontime: 'bg-green-500 text-white',
    overdue: 'bg-red-500 text-white',
    returned: 'bg-slate-400 text-white',
  };

  return (
    <span
      className={`${base} ${sizeStyles[size] || sizeStyles.md} ${
        colorStyles[variant] || colorStyles.default
      }`}
    >
      {label}
    </span>
  );
}

export default StatusPill;
