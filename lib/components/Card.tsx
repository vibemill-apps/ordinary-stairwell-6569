'use client';

import { useState } from 'react';
import { TaskCard } from '@/lib/data';

export default function Card({ card }: { card: TaskCard }) {
  const [expanded, setExpanded] = useState(false);

  const statusColors: Record<string, string> = {
    'At Risk': 'bg-red-100 text-red-800',
    'On Track': 'bg-green-100 text-green-800',
    Escalated: 'bg-yellow-100 text-yellow-800',
    Completed: 'bg-blue-100 text-blue-800',
  };

  const riskColor =
    card.deadlineRisk > 70
      ? 'text-red-600'
      : card.deadlineRisk > 40
        ? 'text-yellow-600'
        : 'text-green-600';

  return (
    <div
      className={`bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-4 cursor-pointer ${
        expanded ? 'row-span-2' : ''
      }`}
      onClick={() => setExpanded(prev => !prev)}
    >
      <div className="flex items-start justify-between mb-2">
        <span
          className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
            statusColors[card.status] || 'bg-gray-100 text-gray-800'
          }`}
        >
          {card.status}
        </span>
        <span className={`text-xs font-semibold ${riskColor}`}>
          {card.deadlineRisk}% risk
        </span>
      </div>

      <h3 className="text-sm font-semibold text-gray-900 leading-tight mb-1">
        {card.headline}
      </h3>

      <p
        className={`text-xs text-gray-600 leading-relaxed ${
          expanded ? '' : 'line-clamp-2'
        }`}
      >
        {card.body}
      </p>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500 space-y-1">
          <p>
            <span className="font-medium">Team:</span> {card.team}
          </p>
          <p>
            <span className="font-medium">Agent:</span> {card.agentName}
          </p>
          <p>
            <span className="font-medium">Source:</span>{' '}
            <a
              href={card.source}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
              onClick={e => e.stopPropagation()}
            >
              vibemill.dev
            </a>
          </p>
        </div>
      )}

      <div className="mt-2 text-xs text-gray-400">
        {new Date(card.date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </div>
    </div>
  );
}
