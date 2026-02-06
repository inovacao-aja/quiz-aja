import { useState, useEffect } from 'react';
import { questions, likertOptions } from '../lib/questions';
import ProgressBar from './ProgressBar';

const milestones = {
  5: 'Metade do caminho — continue!',
  10: 'Faltam só mais 5!',
  [questions.length - 1]: 'Última pergunta!',
};

export default function QuizQuestion({ currentQuestion, answers, onAnswer, onBack }) {
  const [transitioning, setTransitioning] = useState(false);
  const [milestone, setMilestone] = useState(null);
  const question = questions[currentQuestion];
  const selectedValue = answers[question.id] || null;

  useEffect(() => {
    setTransitioning(false);
    if (milestones[currentQuestion]) {
      setMilestone(milestones[currentQuestion]);
      const timer = setTimeout(() => setMilestone(null), 2000);
      return () => clearTimeout(timer);
    } else {
      setMilestone(null);
    }
  }, [currentQuestion]);

  const handleSelect = (value) => {
    setTransitioning(true);
    setTimeout(() => {
      onAnswer(question.id, value);
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col max-w-[600px] mx-auto px-5 pt-8 pb-6">
      <ProgressBar current={currentQuestion} total={questions.length} />

      {milestone && (
        <div className="text-center py-2 mb-2 text-[12px] text-white font-semibold animate-pulse">
          {milestone}
        </div>
      )}

      {currentQuestion > 0 && (
        <button
          onClick={onBack}
          className="back-btn flex items-center gap-2 text-[14px] text-[#666666] mb-4 bg-transparent border-0 cursor-pointer p-0"
          aria-label="Voltar para pergunta anterior"
          type="button"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Voltar
        </button>
      )}

      <div
        className={`flex-1 transition-opacity duration-200 ${transitioning ? 'opacity-0' : 'opacity-100'}`}
        role="radiogroup"
        aria-label={`Pergunta ${currentQuestion + 1} de ${questions.length}`}
      >
        <h2 className="text-[18px] font-semibold text-white mb-6 leading-relaxed">
          {question.text}
        </h2>

        <div className="flex flex-col gap-3">
          {likertOptions.map((option) => {
            const isSelected = selectedValue === option.value;
            return (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                role="radio"
                aria-checked={isSelected}
                type="button"
                className="quiz-option flex items-center rounded-lg px-5 py-4 cursor-pointer border-0 bg-transparent"
                style={{
                  border: isSelected ? '1px solid #FFFFFF' : '1px solid #222222',
                  backgroundColor: isSelected ? '#1A1A1A' : '#111111',
                }}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 ${
                    isSelected
                      ? 'bg-white text-black'
                      : 'bg-[#222222] text-[#999999]'
                  }`}
                >
                  {option.value}
                </span>
                <span className="text-white text-[16px] ml-3">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
