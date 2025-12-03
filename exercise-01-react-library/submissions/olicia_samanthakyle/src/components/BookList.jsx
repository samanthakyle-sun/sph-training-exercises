import React, { useState } from 'react';
import { borrowRecords, members } from '../data';
import BookSearch from './BookSearch';
import StatusBadge from './StatusBadge';

const isOverdue = (record) => {
  if (record.returnedAt) return false;
  const today = new Date();
  const due = new Date(record.dueAt);
  return today > due;
};

function BookList({ books }) {
  const [search, setSearch] = useState('');

  const filteredBooks = books.filter((book) => {
    const term = search.toLowerCase();
    return (
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term)
    );
  });

  const getBorrowInfo = (bookId) => {
    const active = borrowRecords.find(
      (r) => r.bookId === bookId && !r.returnedAt
    );
    if (!active) return { status: 'Available', overdue: false };

    const member = members.find((m) => m.id === active.memberId);
    return {
      status: `Borrowed by ${member?.name} (due ${active.dueAt})`,
      overdue: isOverdue(active),
    };
  };

  return (
    <section className="bg-white/5 border border-slate-700 rounded-xl p-4 md:p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h2 className="text-lg font-semibold text-slate-100">Book List</h2>
        <BookSearch search={search} onSearchChange={setSearch} />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-slate-900/70 text-slate-300">
            <tr>
              <th className="px-3 py-2 font-medium">Title</th>
              <th className="px-3 py-2 font-medium">Author</th>
              <th className="px-3 py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredBooks.map((book) => {
              const info = getBorrowInfo(book.id);
              return (
                <tr key={book.id} className="hover:bg-slate-900/40">
                  <td className="px-3 py-2 text-slate-100">{book.title}</td>
                  <td className="px-3 py-2 text-slate-300">{book.author}</td>
                  <td className="px-3 py-2">
                    <StatusBadge text={info.status} overdue={info.overdue} />
                  </td>
                </tr>
              );
            })}
            {filteredBooks.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="px-3 py-4 text-center text-slate-500 italic"
                >
                  No books found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default BookList;
