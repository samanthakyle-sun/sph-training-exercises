import React, { useState } from 'react';
import BooksView from './components/BooksView';
import MembersView from './components/MembersView';
import { PiBooksFill, PiUserFill } from 'react-icons/pi';
import './index.css';

function App() {
  const [section, setSection] = useState('books'); 

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-200 border-b border-slate-300">
        <div className="w-full px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-sky-700">
            Library Management System
          </h1>

          <div className="flex gap-2">
            <button
              onClick={() => setSection('books')}
              className={`flex items-center justify-center h-9 w-9 rounded-full border text-lg ${
                section === 'books'
                  ? 'bg-sky-600 text-white border-sky-700'
                  : 'bg-white text-sky-700 border-slate-300'
              }`}
              title="Books"
            >
              <PiBooksFill />
            </button>
            <button
              onClick={() => setSection('members')}
              className={`flex items-center justify-center h-9 w-9 rounded-full border text-lg ${
                section === 'members'
                  ? 'bg-sky-600 text-white border-sky-700'
                  : 'bg-white text-sky-700 border-slate-300'
              }`}
              title="Members"
            >
              <PiUserFill />
            </button>
          </div>
        </div>
      </header>

      {section === 'books' ? <BooksView /> : <MembersView />}
    </div>
  );
}

export default App;
