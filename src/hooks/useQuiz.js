import { useState, useCallback, useRef } from 'react';
import { questions } from '../lib/questions';
import { calculateScores, classifyScore, rankArchetypes } from '../lib/scoring';
import { supabase } from '../lib/supabase';

const PROGRESS_KEY = 'quiz_progress';

const initialState = {
  step: 'landing',
  currentQuestion: 0,
  answers: {},
  userData: { nome: '', whatsapp: '', email: '', faturamento: '' },
  lgpdConsent: false,
  scores: null,
  classificacoes: null,
  ranking: null,
  isSubmitting: false,
  submitError: null,
};

function loadProgress() {
  try {
    const saved = localStorage.getItem(PROGRESS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.step === 'quiz' && parsed.answers && typeof parsed.currentQuestion === 'number') {
        return { ...initialState, step: parsed.step, currentQuestion: parsed.currentQuestion, answers: parsed.answers };
      }
    }
  } catch {}
  return null;
}

function saveProgress(state) {
  try {
    if (state.step === 'quiz') {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify({
        step: state.step,
        currentQuestion: state.currentQuestion,
        answers: state.answers,
      }));
    }
  } catch {}
}

function clearProgress() {
  try { localStorage.removeItem(PROGRESS_KEY); } catch {}
}

async function retryInsert(record, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const { error } = await supabase.from('quiz_results').insert(record);
      if (!error) return true;
    } catch {}
    if (attempt < maxRetries - 1) {
      await new Promise(r => setTimeout(r, 1000 * Math.pow(2, attempt)));
    }
  }
  return false;
}

function saveFallback(record) {
  try {
    const existing = JSON.parse(localStorage.getItem('quiz_fallback_results') || '[]');
    existing.push({ ...record, saved_at: new Date().toISOString() });
    localStorage.setItem('quiz_fallback_results', JSON.stringify(existing));
    return true;
  } catch {
    return false;
  }
}

function trackAnalytics(ranking, classificacoes) {
  try {
    const stats = JSON.parse(localStorage.getItem('quiz_analytics') || '{}');
    stats.dominante = stats.dominante || {};
    stats.dominante[ranking.dominante.name] = (stats.dominante[ranking.dominante.name] || 0) + 1;
    stats.classificacoes = stats.classificacoes || {};
    for (const [arch, cls] of Object.entries(classificacoes)) {
      stats.classificacoes[`${arch}_${cls}`] = (stats.classificacoes[`${arch}_${cls}`] || 0) + 1;
    }
    stats.total = (stats.total || 0) + 1;
    stats.lastUpdated = new Date().toISOString();
    localStorage.setItem('quiz_analytics', JSON.stringify(stats));
  } catch {}
}

export function useQuiz() {
  const [state, setState] = useState(() => loadProgress() || initialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  const startQuiz = useCallback(() => {
    setState(prev => {
      const next = { ...prev, step: 'quiz', currentQuestion: 0 };
      saveProgress(next);
      return next;
    });
  }, []);

  const answerQuestion = useCallback((questionId, value) => {
    setState(prev => {
      const newAnswers = { ...prev.answers, [questionId]: value };
      const isLast = prev.currentQuestion === questions.length - 1;

      if (isLast) {
        const scores = calculateScores(newAnswers);
        const classificacoes = {
          governante: classifyScore(scores.governante),
          cuidadora: classifyScore(scores.cuidadora),
          amante: classifyScore(scores.amante),
        };
        const ranking = rankArchetypes(scores);
        clearProgress();

        return {
          ...prev,
          answers: newAnswers,
          scores,
          classificacoes,
          ranking,
          step: 'capture',
        };
      }

      const next = {
        ...prev,
        answers: newAnswers,
        currentQuestion: prev.currentQuestion + 1,
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const goBack = useCallback(() => {
    setState(prev => {
      const next = {
        ...prev,
        currentQuestion: Math.max(0, prev.currentQuestion - 1),
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const updateUserData = useCallback((field, value) => {
    setState(prev => ({
      ...prev,
      userData: { ...prev.userData, [field]: value },
    }));
  }, []);

  const toggleLgpd = useCallback(() => {
    setState(prev => ({ ...prev, lgpdConsent: !prev.lgpdConsent }));
  }, []);

  const submitData = useCallback(async () => {
    setState(prev => ({ ...prev, isSubmitting: true, submitError: null }));

    const current = stateRef.current;
    const { scores, classificacoes, ranking, userData, answers, lgpdConsent } = current;
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source') || 'fullface';

    const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

    const record = {
      nome: userData.nome,
      whatsapp: userData.whatsapp.replace(/\D/g, ''),
      email: userData.email,
      faturamento: userData.faturamento,
      lgpd_consent: lgpdConsent,
      score_governante: scores.governante,
      score_cuidadora: scores.cuidadora,
      score_amante: scores.amante,
      classificacao_governante: classificacoes.governante,
      classificacao_cuidadora: classificacoes.cuidadora,
      classificacao_amante: classificacoes.amante,
      arquetipo_dominante: capitalize(ranking.dominante.name),
      arquetipo_reprimido: capitalize(ranking.reprimido.name),
      respostas: answers,
      utm_source: utmSource,
      user_agent: navigator.userAgent,
    };

    let persisted = false;

    if (supabase) {
      persisted = await retryInsert(record);
      if (!persisted) {
        persisted = saveFallback(record);
      }
    } else {
      persisted = saveFallback(record);
    }

    trackAnalytics(ranking, classificacoes);

    setState(prev => ({
      ...prev,
      step: 'result',
      isSubmitting: false,
      submitError: persisted ? null : 'Não foi possível salvar seus dados. Tire um print do resultado.',
    }));
  }, []);

  const resetQuiz = useCallback(() => {
    clearProgress();
    setState(initialState);
  }, []);

  return {
    ...state,
    startQuiz,
    answerQuestion,
    goBack,
    updateUserData,
    toggleLgpd,
    submitData,
    resetQuiz,
  };
}
