import React, { useState, useMemo } from 'react';
import { books, borrowRecords, members } from '../data';
import BookCard from './BookCard';
import SearchInput from './SearchInput';

function BooksView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [category, setCategory] = useState('All Category');

  const today = new Date();

  const currentBorrowByBookId = useMemo(() => {
    const map = new Map();
    borrowRecords
      .filter((r) => r.returnedAt === null)
      .forEach((r) => {
        map.set(r.bookId, r);
      });
    return map;
  }, []);

  const categories = useMemo(() => {
    const set = new Set();
    books.forEach((b) => set.add(b.genre));
    return ['All Category', ...Array.from(set)];
  }, []);

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        !normalizedSearch ||
        book.title.toLowerCase().includes(normalizedSearch) ||
        book.author.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        category === 'All Category' || book.genre === category;

      return matchesSearch && matchesCategory;
    });
  }, [normalizedSearch, category]);

  const visibleBooks =
    activeTab === 'borrowed'
      ? filteredBooks.filter((b) => currentBorrowByBookId.has(b.id))
      : filteredBooks;

  const buildBorrowInfo = (book) => {
    const record = currentBorrowByBookId.get(book.id);
    if (!record) {
      return {
        statusLabel: 'Available',
        statusVariant: 'available',
        borrowedBy: null,
        borrowedAt: null,
        dueAt: null,
        isOverdue: false,
      };
    }

    const member = members.find((m) => m.id === record.memberId);
    const due = new Date(record.dueAt);
    const isOverdue = today > due;

    return {
      statusLabel: isOverdue ? 'Overdue' : 'Borrowed',
      statusVariant: isOverdue ? 'overdue' : 'borrowed',
      borrowedBy: member ? member.name : 'Unknown',
      borrowedAt: record.borrowedAt,
      dueAt: record.dueAt,
      isOverdue,
    };
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-6 flex flex-col items-center">
        <SearchInput
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="mt-3 flex gap-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-1 rounded-md text-sm border ${
              activeTab === 'all'
                ? 'bg-sky-600 text-white border-sky-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            All Books
          </button>
          <button
            onClick={() => setActiveTab('borrowed')}
            className={`px-4 py-1 rounded-md text-sm border ${
              activeTab === 'borrowed'
                ? 'bg-sky-600 text-white border-sky-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            Borrowed Books
          </button>
        </div>
      </div>

      <div className="mb-4 flex justify-start">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="inline-flex items-center bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {visibleBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            borrowInfo={buildBorrowInfo(book)}
            mode={activeTab === 'borrowed' ? 'borrowed' : 'all'}
          />
        ))}

        {visibleBooks.length === 0 && (
          <p className="col-span-full text-sm text-center text-slate-600">
            No books found.
          </p>
        )}
      </section>
    </main>
  );
}

export default BooksView;
