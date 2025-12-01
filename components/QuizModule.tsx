import React, { useState, useEffect } from 'react';
import { generateLegalQuiz } from '../services/geminiService';
import { QuizQuestion } from '../types';
import { Loader2, Check, X, RefreshCw, Trophy } from 'lucide-react';

const QuizModule: React.FC = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const fetchQuiz = async () => {
    setLoading(true);
    setQuizFinished(false);
    setCurrentIndex(0);
    setScore(0);
    setQuestions([]);
    
    try {
      const data = await generateLegalQuiz("Fundamental Rights and Duties in India");
      setQuestions(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuiz();
  }, []);

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    setShowExplanation(true);
    
    if (index === questions[currentIndex].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
    } else {
      setQuizFinished(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-2" />
        <p className="text-slate-500">Generating quiz questions with AI...</p>
      </div>
    );
  }

  if (quizFinished) {
    return (
      <div className="text-center p-8 bg-white rounded-xl shadow-lg border border-slate-100">
        <div className="inline-block p-4 bg-yellow-100 rounded-full mb-4">
            <Trophy className="w-12 h-12 text-yellow-600" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Quiz Completed!</h2>
        <p className="text-xl text-slate-600 mb-6">You scored <span className="font-bold text-blue-600">{score}</span> out of {questions.length}</p>
        <button
          onClick={fetchQuiz}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-4 h-4" /> Play Again
        </button>
      </div>
    );
  }

  if (questions.length === 0) return null;

  const currentQ = questions[currentIndex];

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="bg-slate-900 p-4 text-white flex justify-between items-center">
        <h3 className="font-semibold">Legal Awareness Quiz</h3>
        <span className="text-sm bg-slate-700 px-2 py-1 rounded">Q {currentIndex + 1}/{questions.length}</span>
      </div>
      
      <div className="p-6">
        <h2 className="text-xl font-medium text-slate-800 mb-6">{currentQ.question}</h2>
        
        <div className="space-y-3">
          {currentQ.options.map((option, idx) => {
            let className = "w-full p-4 text-left rounded-lg border-2 transition-all flex justify-between items-center ";
            
            if (selectedOption === null) {
              className += "border-slate-100 hover:border-blue-200 hover:bg-blue-50";
            } else {
              if (idx === currentQ.correctAnswer) {
                className += "border-green-500 bg-green-50 text-green-800";
              } else if (idx === selectedOption) {
                className += "border-red-500 bg-red-50 text-red-800";
              } else {
                className += "border-slate-100 opacity-50";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionClick(idx)}
                className={className}
                disabled={selectedOption !== null}
              >
                <span>{option}</span>
                {selectedOption !== null && idx === currentQ.correctAnswer && <Check className="w-5 h-5 text-green-600" />}
                {selectedOption !== null && idx === selectedOption && idx !== currentQ.correctAnswer && <X className="w-5 h-5 text-red-600" />}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="mt-6 animate-fade-in">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-4">
              <p className="text-blue-900 text-sm"><span className="font-bold">Explanation:</span> {currentQ.explanation}</p>
            </div>
            <button
              onClick={nextQuestion}
              className="w-full bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-800 transition-colors"
            >
              {currentIndex === questions.length - 1 ? "Finish Quiz" : "Next Question"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizModule;