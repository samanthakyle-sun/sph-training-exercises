import React, { useState, useMemo } from 'react';
import { members, borrowRecords } from '../data';
import MemberCard from './MemberCard';
import AuthorStats from './AuthorStats';
import SearchInput from './SearchInput';

function MembersView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('members');

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredMembers = useMemo(() => {
    if (!normalizedSearch) return members;
    return members.filter((m) =>
      m.name.toLowerCase().includes(normalizedSearch)
    );
  }, [normalizedSearch]);

  const recordsByMemberId = useMemo(() => {
    const map = new Map();
    members.forEach((m) => map.set(m.id, []));
    borrowRecords.forEach((record) => {
      const list = map.get(record.memberId);
      if (list) list.push(record);
    });
    return map;
  }, []);

  return (
    <main className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-6 flex flex-col items-center">
        <SearchInput
          placeholder={
            activeTab === 'members'
              ? 'Search by name...'
              : 'Search by author...'
          }
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="mt-3 flex gap-2">
          <button
            onClick={() => setActiveTab('members')}
            className={`px-4 py-1 rounded-md text-sm border ${
              activeTab === 'members'
                ? 'bg-sky-600 text-white border-sky-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            All Members
          </button>
          <button
            onClick={() => setActiveTab('authors')}
            className={`px-4 py-1 rounded-md text-sm border ${
              activeTab === 'authors'
                ? 'bg-sky-600 text-white border-sky-700'
                : 'bg-white text-slate-800 border-slate-300'
            }`}
          >
            Author Stats
          </button>
        </div>
      </div>

      {activeTab === 'authors' ? (
        <AuthorStats searchTerm={searchTerm} />
      ) : (
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              records={recordsByMemberId.get(member.id) || []}
            />
          ))}

          {filteredMembers.length === 0 && (
            <p className="col-span-full text-sm text-center text-slate-600">
              No members found.
            </p>
          )}
        </section>
      )}
    </main>
  );
}

export default MembersView;
