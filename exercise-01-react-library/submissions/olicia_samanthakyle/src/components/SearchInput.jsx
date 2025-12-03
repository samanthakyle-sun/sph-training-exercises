import React from 'react';

function SearchInput({ placeholder, value, onChange }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full md:w-2/3 bg-white border border-slate-300 rounded-2xl px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500" 
    />
  );
}

export default SearchInput;
