import React from 'react';
import { books } from '../data';

function AuthorStats({ searchTerm = '' }) {
  const counts = books.reduce((acc, book) => {
    acc[book.author] = (acc[book.author] || 0) + 1;
    return acc;
  }, {});

  const rows = Object.entries(counts).sort((a, b) =>
    a[0].localeCompare(b[0])
  );

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredRows = normalizedSearch
    ? rows.filter(([author]) =>
        author.toLowerCase().includes(normalizedSearch)
      )
    : rows;

  return (
    <section className="max-w-4xl mx-auto">
      <div className="bg-slate-200 rounded-3xl shadow-sm border border-slate-300 p-6 flex flex-col h-[460px]">
        <h2 className="text-base font-semibold text-slate-900 mb-4">
          Author Stats
        </h2>

        <div className="bg-slate-100 rounded-xl overflow-hidden flex-1 flex flex-col">
          <div className="bg-slate-300 px-4 min-h-[40px] flex items-center justify-between">
            <span className="text-[12px] md:text-[13px] font-semibold text-slate-700">
              Author
            </span>
            <span className="text-[12px] md:text-[13px] font-semibold text-slate-700">
              Number of books
            </span>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredRows.map(([author, count]) => (
              <div
                key={author}
                className="grid grid-cols-[2fr,1fr] items-center text-[12px] md:text-[13px] text-slate-800 px-4 py-2 border-t border-slate-200 hover:bg-slate-200/80"
              >
                <span>{author}</span>
                <span className="text-right font-semibold">{count}</span>
              </div>
            ))}

            {filteredRows.length === 0 && (
              <div className="px-4 py-3 text-sm text-slate-600 italic text-center">
                No authors found.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AuthorStats;
