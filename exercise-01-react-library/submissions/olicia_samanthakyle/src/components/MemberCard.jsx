import React from 'react';
import { books } from '../data';
import StatusPill from './StatusPill';

const isOverdue = (record) => {
  if (!record || record.returnedAt) return false;
  const today = new Date();
  const due = new Date(record.dueAt);
  return today > due;
};

function MemberCard({ member, records }) {
  const totalBorrowed = records.length;

  const initials = member.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="bg-slate-200 rounded-xl shadow-sm border border-slate-300 p-4 flex flex-col h-64">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-10 w-10 rounded-full bg-sky-700 text-white flex items-center justify-center text-sm font-semibold">
          {initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{member.name}</p>
          <p className="text-xs text-slate-700">
            Total number of books borrowed: {totalBorrowed}
          </p>
        </div>
      </div>

      <div className="bg-slate-100 rounded-md flex-1 flex flex-col overflow-hidden">
        <div className="grid grid-cols-4 text-[11px] font-semibold text-slate-700 bg-slate-300 px-3 py-1">
          <span>Book Title</span>
          <span>Borrowed</span>
          <span>Due</span>
          <span className="text-left">Status</span>
        </div>

        {records.length === 0 ? (
          <div className="px-3 py-2 text-[11px] text-slate-600 italic">
            No borrowing history.
          </div>
        ) : (
          <div className="overflow-y-auto">
            {records.map((rec) => {
              const book = books.find((b) => b.id === rec.bookId);
              const overdue = isOverdue(rec);

              let statusLabel = 'Returned';
              let variant = 'returned';
              if (!rec.returnedAt) {
                statusLabel = overdue ? 'Overdue' : 'On time';
                variant = overdue ? 'overdue' : 'ontime';
              }

              return (
                <div
                  key={rec.id}
                  className="grid grid-cols-4 text-[11px] text-slate-800 items-center px-3 py-1 border-t border-slate-200"
                >
                  <span className="pr-2 break-words">{book?.title}</span>
                  <span>{rec.borrowedAt}</span>
                  <span>{rec.dueAt}</span>
                  <span className="flex justify-end">
                    <StatusPill label={statusLabel} variant={variant} size="sm" />
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default MemberCard;
