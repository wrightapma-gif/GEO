
import React from 'react';
import { Module } from '../types';
import { Lock, PlayCircle, Puzzle } from 'lucide-react';

interface ModuleCardProps {
  module: Module;
  progress: number;
  onSelect: () => void;
  onStartQuiz: () => void;
  isUnlocked: boolean;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, progress, onSelect, onStartQuiz, isUnlocked }) => {
  const isCompleted = progress === 100;

  return (
    <div className={`bg-[#161B22] border border-gray-700 rounded-xl p-6 flex flex-col transition-all duration-300 ${isUnlocked ? 'opacity-100' : 'opacity-50'}`}>
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-semibold text-white">{module.title}</h2>
          <p className="text-sm text-gray-400">{module.subtitle}</p>
        </div>
        {!isUnlocked && <Lock className="text-gray-500" />}
      </div>
      <div className="my-4 flex-grow">
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div className="bg-cyan-500 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="text-xs text-right text-gray-400 mt-1">{progress}% Complete</p>
      </div>
      <div className="mt-auto">
        {isUnlocked ? (
          isCompleted ? (
            <button onClick={onStartQuiz} className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              <Puzzle size={16} />
              Take Quiz
            </button>
          ) : (
            <button onClick={onSelect} className="w-full flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              <PlayCircle size={16} />
              {progress > 0 ? 'Continue Lesson' : 'Start Lesson'}
            </button>
          )
        ) : (
          <button disabled className="w-full flex items-center justify-center gap-2 bg-gray-600 text-gray-400 font-bold py-2 px-4 rounded-lg cursor-not-allowed">
            <Lock size={16} />
            Locked
          </button>
        )}
      </div>
    </div>
  );
};

export default ModuleCard;
