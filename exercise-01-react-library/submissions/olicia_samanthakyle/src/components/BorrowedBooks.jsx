import React from 'react';
import { books, members, borrowRecords } from '../data';
import StatusBadge from './StatusBadge';

const isOverdue = (record) => {
  if (record.returnedAt) return false;
  const today = new Date();
  const due = new Date(record.dueAt);
  return today > due;
};

function BorrowedBooks() {
  const activeRecords = borrowRecords.filter((r) => !r.returnedAt);

  return (
    <section className="bg-white/5 border border-slate-700 rounded-xl p-4 md:p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-100 mb-4">
        Currently Borrowed Books
      </h2>

      {activeRecords.length === 0 ? (
        <p className="text-sm text-slate-400">No books are currently borrowed.</p>
      ) : (
        <ul className="space-y-3">
          {activeRecords.map((record) => {
            const book = books.find((b) => b.id === record.bookId);
            const member = members.find((m) => m.id === record.memberId);
            const overdue = isOverdue(record);

            return (
              <li
                key={record.id}
                className={`flex flex-col md:flex-row md:items-center md:justify-between gap-2 rounded-lg border px-3 py-2 text-sm ${
                  overdue
                    ? 'border-red-500/70 bg-red-950/30'
                    : 'border-slate-700 bg-slate-900/50'
                }`}
              >
                <div>
                  <p className="text-slate-100 font-medium">
                    {book?.title}{' '}
                    <span className="text-slate-400">by {book?.author}</span>
                  </p>
                  <p className="text-slate-300">
                    Borrowed by{' '}
                    <span className="font-semibold text-sky-300">
                      {member?.name}
                    </span>
                  </p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-1 text-xs text-slate-300">
                  <p>Borrowed: {record.borrowedAt}</p>
                  <p>Due: {record.dueAt}</p>
                  <StatusBadge
                    text={overdue ? 'Overdue' : 'On time'}
                    overdue={overdue}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default BorrowedBooks;
