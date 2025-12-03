import React from 'react';

function BookSearch({ search, onSearchChange }) {
  return (
    <input
      type="text"
      placeholder="Search by title or author..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
      className="w-full max-w-xs rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
    />
  );
}

export default BookSearch;
