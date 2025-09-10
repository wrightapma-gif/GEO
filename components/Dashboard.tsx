
import React from 'react';
import ModuleCard from './ModuleCard';
import { Module } from '../types';
import { MODULES } from '../constants';

interface DashboardProps {
  modules: Module[];
  onSelectModule: (module: Module) => void;
  progress: Record<string, number>;
  onStartQuiz: (module: Module) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ modules, onSelectModule, progress, onStartQuiz }) => {
  return (
    <div className="space-y-8">
      <div className="p-8 bg-[#161B22] border border-gray-700 rounded-xl text-center">
        <h1 className="text-4xl font-bold text-white mb-3">Welcome to GeoScout AI</h1>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          This is your interactive learning hub for mastering Generative Engine Optimization (GEO). 
          Our platform is designed to guide you through the new frontier of search, from core concepts to advanced strategies.
        </p>
        <p className="text-md text-gray-400 mt-4">
          Start your journey by selecting a module below. Complete the lessons to unlock quizzes and new modules.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white mb-4">Your Learning Path</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((module, index) => {
            const isUnlocked = modules.some(m => m.id === module.id);
            const moduleProgress = progress[module.id] || 0;
            return (
              <ModuleCard
                key={module.id}
                module={module}
                progress={moduleProgress}
                onSelect={() => onSelectModule(module)}
                onStartQuiz={() => onStartQuiz(module)}
                isUnlocked={isUnlocked}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
