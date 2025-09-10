
import React, { useState, useEffect, useCallback } from 'react';
import { Module, QuizQuestion } from '../types';
import { generateQuiz } from '../services/geminiService';
import { Loader2, ArrowRight, XCircle, CheckCircle, Repeat } from 'lucide-react';

interface QuizViewProps {
  module: Module;
  onQuizComplete: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ module, onQuizComplete }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const fetchQuiz = useCallback(async () => {
    setLoading(true);
    setError(null);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsAnswered(false);
    setSelectedAnswer(null);
    try {
      const moduleContent = module.lessons.map(l => `Title: ${l.title}\nContent: ${l.content}`).join('\n\n');
      const generatedQuestions = await generateQuiz(moduleContent);
      if (generatedQuestions && generatedQuestions.length > 0) {
        setQuestions(generatedQuestions);
      } else {
        setError('Could not generate a quiz for this module.');
      }
    } catch (e) {
      setError('An error occurred while generating the quiz. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [module]);

  useEffect(() => {
    fetchQuiz();
  }, [fetchQuiz]);

  const handleAnswerSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (index === questions[currentQuestionIndex].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setCurrentQuestionIndex(i => i + 1);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <Loader2 className="animate-spin text-cyan-400 mb-4" size={48} />
        <h2 className="text-2xl font-bold text-white">Generating Your Quiz...</h2>
        <p className="text-gray-400">Our AI is crafting some questions based on what you've learned.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <XCircle className="text-red-500 mb-4" size={48} />
        <h2 className="text-2xl font-bold text-white">Quiz Generation Failed</h2>
        <p className="text-gray-400">{error}</p>
        <button onClick={fetchQuiz} className="mt-4 bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2">
            <Repeat size={16} />
            Try Again
        </button>
      </div>
    );
  }

  if (questions.length === 0) return null;

  const isQuizFinished = currentQuestionIndex >= questions.length;

  if (isQuizFinished) {
    return (
      <div className="text-center max-w-lg mx-auto p-8 bg-[#161B22] rounded-lg border border-gray-700">
        <h2 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h2>
        <p className="text-gray-300 mb-4">You've finished the quiz for "{module.title}".</p>
        <p className="text-5xl font-bold text-cyan-400 my-6">
          {score} / {questions.length}
        </p>
        <p className="text-lg text-white">Your Score: {((score / questions.length) * 100).toFixed(0)}%</p>
        <button onClick={onQuizComplete} className="mt-8 bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-6 rounded-lg">
          Back to Dashboard
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  
  const getButtonClass = (index: number) => {
    if (!isAnswered) {
      return 'bg-gray-700 hover:bg-gray-600';
    }
    if (index === currentQuestion.correctAnswer) {
      return 'bg-green-500/80 border-green-400';
    }
    if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
      return 'bg-red-500/80 border-red-400';
    }
    return 'bg-gray-700 opacity-60';
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-8">
      <h1 className="text-3xl font-bold text-white mb-2">Quiz: {module.title}</h1>
      <p className="text-gray-400 mb-8">Question {currentQuestionIndex + 1} of {questions.length}</p>

      <div className="bg-[#161B22] p-6 rounded-lg border border-gray-700">
        <h2 className="text-xl font-semibold text-gray-100 mb-6">{currentQuestion.question}</h2>
        <div className="grid grid-cols-1 gap-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              disabled={isAnswered}
              className={`p-4 rounded-lg text-left w-full transition-colors border border-transparent ${getButtonClass(index)}`}
            >
                <div className="flex items-center gap-4">
                    {isAnswered && (index === currentQuestion.correctAnswer) && <CheckCircle className="text-white" size={20}/>}
                    {isAnswered && (index === selectedAnswer) && (index !== currentQuestion.correctAnswer) && <XCircle className="text-white" size={20}/>}
                    <span>{option}</span>
                </div>
            </button>
          ))}
        </div>
        {isAnswered && (
          <button
            onClick={handleNextQuestion}
            className="mt-6 float-right bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-6 rounded-lg flex items-center gap-2"
          >
            Next Question <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizView;
