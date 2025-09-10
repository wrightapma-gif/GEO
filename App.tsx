import React, { useState, useCallback, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LearningView from './components/LearningView';
import QuizView from './components/QuizView';
import AITutor from './components/AITutor';
import SourcesView from './components/SourcesView';
import { MODULES } from './constants';
import { Module, Lesson } from './types';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  // Simple progress tracking using state. In a real app, this would be more persistent.
  const [progress, setProgress] = useState<Record<string, number>>({
    'M1': 0,
    'M2': 0,
    'M3': 0
  });

  const handleSelectModule = useCallback((module: Module) => {
    setActiveModule(module);
    const firstLesson = module.lessons[0];
    setActiveLesson(firstLesson);
    setActiveView('learning');
  }, []);

  const handleNavigateToDashboard = useCallback(() => {
    setActiveView('dashboard');
    setActiveModule(null);
    setActiveLesson(null);
  }, []);
  
  const handleStartQuiz = useCallback((module: Module) => {
    setActiveModule(module);
    setActiveView('quiz');
  }, []);

  const handleLessonComplete = useCallback((moduleId: string, lessonIndex: number, totalLessons: number) => {
    const newProgress = Math.round(((lessonIndex + 1) / totalLessons) * 100);
    setProgress(prev => ({
      ...prev,
      [moduleId]: Math.max(prev[moduleId] || 0, newProgress)
    }));
    
    if (lessonIndex < totalLessons - 1 && activeModule) {
      setActiveLesson(activeModule.lessons[lessonIndex + 1]);
    } else {
      handleNavigateToDashboard();
    }
  }, [activeModule, handleNavigateToDashboard]);

  const activeModules = useMemo(() => {
    // Logic to unlock modules based on progress
    const unlockedModules = [MODULES[0]];
    if (progress['M1'] === 100) unlockedModules.push(MODULES[1]);
    if (progress['M2'] === 100) unlockedModules.push(MODULES[2]);
    return unlockedModules;
  }, [progress]);

  const renderContent = () => {
    switch (activeView) {
      case 'learning':
        if (activeModule && activeLesson) {
          return <LearningView module={activeModule} lesson={activeLesson} onLessonComplete={handleLessonComplete} />;
        }
        return <Dashboard modules={activeModules} onSelectModule={handleSelectModule} progress={progress} onStartQuiz={handleStartQuiz} />;
      case 'quiz':
        if (activeModule) {
          return <QuizView module={activeModule} onQuizComplete={handleNavigateToDashboard} />;
        }
        return <Dashboard modules={activeModules} onSelectModule={handleSelectModule} progress={progress} onStartQuiz={handleStartQuiz}/>;
      case 'sources':
        return <SourcesView />;
      case 'dashboard':
      default:
        return <Dashboard modules={MODULES} onSelectModule={handleSelectModule} progress={progress} onStartQuiz={handleStartQuiz}/>;
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#0D1117] text-gray-200 font-sans">
      <Sidebar onNavigate={setActiveView} onNavigateToDashboard={handleNavigateToDashboard} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {renderContent()}
      </main>
      <AITutor />
    </div>
  );
}
