import RadarChartComponent from './RadarChart';
import ScoreBars from './ScoreBars';
import ArchetypeCards from './ArchetypeCards';
import DiagnosisText from './DiagnosisText';
import CTABanner from './CTABanner';

const archetypeLabels = {
  governante: 'Governante',
  cuidadora: 'Cuidadora',
  amante: 'Amante',
};

export default function Result({ scores, classificacoes, ranking, submitError, onReset }) {
  const dominantLabel = archetypeLabels[ranking.dominante.name];
  const allActive = Object.values(classificacoes).every(c => c === 'Ativo');

  const handleReset = () => {
    if (window.confirm('Seus resultados atuais serão perdidos. Deseja continuar?')) {
      onReset();
    }
  };

  return (
    <div className="max-w-[600px] mx-auto px-5 py-8">
      {submitError && (
        <div className="rounded-lg p-4 mb-6 text-[14px] text-[#999999]" style={{ border: '1px solid #333333' }}>
          {submitError}
        </div>
      )}

      <h1 className="text-[28px] font-bold text-white mb-2">
        {allActive
          ? 'Seus 3 arquétipos estão ativos!'
          : `Seu arquétipo dominante: ${dominantLabel}`
        }
      </h1>
      <p className="text-[16px] text-[#999999] mb-8">
        {allActive
          ? 'Um equilíbrio raro. Veja como aprofundar cada um.'
          : 'Veja abaixo como isso impacta seu posicionamento e faturamento.'
        }
      </p>

      <RadarChartComponent scores={scores} />
      <ScoreBars scores={scores} />
      <ArchetypeCards ranking={ranking} />
      <DiagnosisText ranking={ranking} classificacoes={classificacoes} />
      <CTABanner />

      <div className="text-center mb-8">
        <button
          onClick={handleReset}
          className="text-[14px] text-[#666666] bg-transparent border-0 cursor-pointer transition-colors hover:text-white hover:underline"
          type="button"
        >
          Refazer Diagnóstico
        </button>
      </div>
    </div>
  );
}
