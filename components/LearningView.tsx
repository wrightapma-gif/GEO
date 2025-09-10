
import React from 'react';
import { Module, Lesson } from '../types';
import { CheckCircle } from 'lucide-react';

interface LearningViewProps {
  module: Module;
  lesson: Lesson;
  onLessonComplete: (moduleId: string, lessonIndex: number, totalLessons: number) => void;
}

const LearningView: React.FC<LearningViewProps> = ({ module, lesson, onLessonComplete }) => {
  const lessonIndex = module.lessons.findIndex(l => l.id === lesson.id);
  const totalLessons = module.lessons.length;

  const handleComplete = () => {
    onLessonComplete(module.id, lessonIndex, totalLessons);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 bg-[#161B22] border border-gray-700 rounded-lg">
      <div className="mb-6">
        <p className="text-cyan-400 font-semibold">{module.title}</p>
        <h1 className="text-3xl font-bold text-white mt-1">{lesson.title}</h1>
        <div className="w-full bg-gray-700 rounded-full h-1.5 mt-4">
          <div className="bg-cyan-500 h-1.5 rounded-full" style={{ width: `${((lessonIndex + 1) / totalLessons) * 100}%` }}></div>
        </div>
      </div>
      <div className="prose prose-invert prose-p:text-gray-300 prose-strong:text-white max-w-none whitespace-pre-wrap">
        {lesson.content}
      </div>
      <div className="mt-8 text-right">
        <button
          onClick={handleComplete}
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-6 rounded-lg transition-colors flex items-center gap-2 ml-auto"
        >
          <CheckCircle size={18} />
          {lessonIndex === totalLessons - 1 ? 'Finish Module' : 'Complete & Continue'}
        </button>
      </div>
    </div>
  );
};

export default LearningView;
