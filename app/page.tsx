'use client';

import { useState, useMemo } from 'react';
import { taskCards } from '@/lib/data';
import Card from '@/lib/components/Card';
import FilterBar from '@/lib/components/FilterBar';

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(8);

  const filteredCards = useMemo(() => {
    let items = taskCards;
    if (activeFilter !== 'All') {
      items = items.filter(card => card.status === activeFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        card =>
          card.headline.toLowerCase().includes(q) ||
          card.body.toLowerCase().includes(q) ||
          card.team.toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeFilter, searchQuery]);

  const displayedCards = useMemo(
    () => filteredCards.slice(0, visibleCount),
    [filteredCards, visibleCount]
  );

  const handleLoadMore = () => setVisibleCount(prev => prev + 8);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Task Delegation Tracker
          </h1>
          <p className="text-gray-600 mt-1 max-w-3xl">
            Autonomous Fetch.ai agents negotiate deadlines and dependencies across distributed student teams. Monitoring task status, deadline risk, and delegation history in real time.
          </p>
        </header>

        <FilterBar
          activeFilter={activeFilter}
          setActiveFilter={(f) => {
            setActiveFilter(f);
            setVisibleCount(8);
          }}
          searchQuery={searchQuery}
          setSearchQuery={(q) => {
            setSearchQuery(q);
            setVisibleCount(8);
          }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
          {displayedCards.map(card => (
            <Card key={card.id} card={card} />
          ))}
        </div>

        {visibleCount < filteredCards.length && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleLoadMore}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Load More
            </button>
          </div>
        )}

        {filteredCards.length === 0 && (
          <p className="text-center text-gray-400 mt-12">
            No tasks match your filter or search.
          </p>
        )}
      </div>
    </main>
  );
}
// hmm
// hmm
