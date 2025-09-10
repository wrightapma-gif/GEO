import React from 'react';
import { SOURCES } from '../constants';
import { ExternalLink } from 'lucide-react';

const SourcesView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 bg-[#161B22] border border-gray-700 rounded-lg">
      <h1 className="text-3xl font-bold text-white mb-6">Works Cited &amp; Sources</h1>
      <ol className="list-decimal list-inside space-y-4">
        {SOURCES.map((source, index) => (
          <li key={index} className="text-gray-300">
            {source.text}
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 text-sm underline"
            >
              Visit Link <ExternalLink size={14} />
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default SourcesView;
