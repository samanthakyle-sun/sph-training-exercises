import React, { useState } from 'react';
import { books, members, borrowRecords } from '../data';

function MemberHistory() {
  const [query, setQuery] = useState('');
  const [selectedMemberId, setSelectedMemberId] = useState(null);

  const matchedMembers = members.filter((m) =>
    m.name.toLowerCase().includes(query.toLowerCase())
  );

  const selectedMember =
    matchedMembers.find((m) => m.id === selectedMemberId) || matchedMembers[0];

  const history = selectedMember
    ? borrowRecords.filter((r) => r.memberId === selectedMember.id)
    : [];

  return (
    <section className="bg-white/5 border border-slate-700 rounded-xl p-4 md:p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-100 mb-3">
        Member History
      </h2>

      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Search member by name..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedMemberId(null);
          }}
          className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        {matchedMembers.length > 0 && (
          <select
            className="w-full md:w-60 rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            value={selectedMember?.id || ''}
            onChange={(e) => setSelectedMemberId(Number(e.target.value))}
          >
            {matchedMembers.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {query && matchedMembers.length === 0 && (
        <p className="text-sm text-slate-400">No member found.</p>
      )}

      {selectedMember && (
        <>
          <p className="text-sm text-slate-300 mb-2">
            Showing history for{' '}
            <span className="font-semibold text-sky-300">
              {selectedMember.name}
            </span>
          </p>

          {history.length === 0 ? (
            <p className="text-sm text-slate-400">
              This member has no borrowing history yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left">
                <thead className="bg-slate-900/70 text-slate-300">
                  <tr>
                    <th className="px-3 py-2 font-medium">Book</th>
                    <th className="px-3 py-2 font-medium">Borrowed</th>
                    <th className="px-3 py-2 font-medium">Due</th>
                    <th className="px-3 py-2 font-medium">Returned</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {history.map((record) => {
                    const book = books.find((b) => b.id === record.bookId);
                    return (
                      <tr key={record.id} className="hover:bg-slate-900/40">
                        <td className="px-3 py-2 text-slate-100">
                          {book?.title}
                        </td>
                        <td className="px-3 py-2 text-slate-300">
                          {record.borrowedAt}
                        </td>
                        <td className="px-3 py-2 text-slate-300">
                          {record.dueAt}
                        </td>
                        <td className="px-3 py-2 text-slate-300">
                          {record.returnedAt || 'Not yet returned'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default MemberHistory;
