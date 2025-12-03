import React from 'react';
import StatusPill from './StatusPill';

function BookCard({ book, borrowInfo, mode = 'all' }) {
  const {
    statusLabel,
    statusVariant,
    borrowedBy,
    borrowedAt,
    dueAt,
    isOverdue,
  } = borrowInfo || {};

  const borderBase = 'border border-slate-200';
  const borderBorrowed = isOverdue
    ? 'border-2 border-red-400'
    : 'border-2 border-slate-300';

  const borderClasses = mode === 'borrowed' ? borderBorrowed : borderBase;

  return (
    <div className={`bg-white rounded-xl shadow-sm ${borderClasses} p-4 flex flex-col`}>
      <div className="flex justify-center mb-4">
        {book.cover ? (
          <img
            src={book.cover}
            alt={book.title}
            className="h-44 w-28 object-cover rounded-md shadow-sm"
          />
        ) : (
          <div className="h-44 w-28 bg-slate-200 rounded-md" />
        )}
      </div>

      <h3 className="text-sm font-extrabold tracking-wide text-slate-900 mb-2 text-center">
        {book.title.toUpperCase()}
      </h3>

      <div className="text-xs text-slate-700 space-y-1 flex-1">
        <p>
          <span className="font-semibold">Author:</span> {book.author}
        </p>
        <p>
          <span className="font-semibold">Category:</span> {book.genre}
        </p>

        {mode === 'borrowed' && borrowedBy && (
          <>
            <p>
              <span className="font-semibold">Borrowed by:</span> {borrowedBy}
            </p>
            <p>
              <span className="font-semibold">Borrowed:</span> {borrowedAt}
            </p>
            <p>
              <span className="font-semibold">Due:</span> {dueAt}
            </p>
          </>
        )}
      </div>

      <div className="mt-3 flex justify-end">
        {statusLabel && (
          <StatusPill label={statusLabel} variant={statusVariant} />
        )}
      </div>
    </div>
  );
}

export default BookCard;
