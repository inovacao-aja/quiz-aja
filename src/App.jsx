import { Component } from 'react';
import { useQuiz } from './hooks/useQuiz';
import Landing from './components/Landing';
import QuizQuestion from './components/QuizQuestion';
import DataCapture from './components/DataCapture';
import Result from './components/Result';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Quiz error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center max-w-[600px] mx-auto px-5">
          <h1 className="text-[28px] font-bold text-white mb-3 text-center">
            Ops, algo não carregou.
          </h1>
          <p className="text-[16px] text-[#999999] mb-8 text-center">
            Suas respostas foram salvas. Recarregue para continuar de onde parou.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="h-12 px-8 rounded-lg text-black text-[16px] font-semibold cursor-pointer border-0 bg-white transition-colors hover:bg-[#E5E5E5]"
            type="button"
          >
            Recarregar Página
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const quiz = useQuiz();

  switch (quiz.step) {
    case 'landing':
      return <Landing onStart={quiz.startQuiz} />;

    case 'quiz':
      return (
        <QuizQuestion
          currentQuestion={quiz.currentQuestion}
          answers={quiz.answers}
          onAnswer={quiz.answerQuestion}
          onBack={quiz.goBack}
        />
      );

    case 'capture':
      return (
        <DataCapture
          userData={quiz.userData}
          lgpdConsent={quiz.lgpdConsent}
          onUpdateUser={quiz.updateUserData}
          onToggleLgpd={quiz.toggleLgpd}
          onSubmit={quiz.submitData}
          isSubmitting={quiz.isSubmitting}
        />
      );

    case 'result':
      return (
        <Result
          scores={quiz.scores}
          classificacoes={quiz.classificacoes}
          ranking={quiz.ranking}
          submitError={quiz.submitError}
          onReset={quiz.resetQuiz}
        />
      );

    default:
      return null;
  }
}

export default function AppWithBoundary() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}
