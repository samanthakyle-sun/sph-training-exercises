import React from 'react';

function StatusBadge({ text, overdue }) {
  const baseClasses =
    'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium';
  const normalClasses =
    'bg-slate-800 text-slate-100 border border-slate-600';
  const overdueClasses =
    'bg-red-900/60 text-red-200 border border-red-500';

  return (
    <span className={`${baseClasses} ${overdue ? overdueClasses : normalClasses}`}>
      {overdue && <span className="mr-1 h-1.5 w-1.5 rounded-full bg-red-300" />}
      {text}
    </span>
  );
}

export default StatusBadge;
