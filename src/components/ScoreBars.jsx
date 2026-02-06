import { classifyScore } from '../lib/scoring';

const archetypeColors = {
  governante: '#F59E0B',
  cuidadora: '#EF4444',
  amante: '#8B5CF6',
};

const archetypeLabels = {
  governante: 'Governante',
  cuidadora: 'Cuidadora',
  amante: 'Amante',
};

const badgeStyles = {
  Ativo: { bg: 'rgba(34,197,94,0.1)', color: '#22C55E' },
  Funcional: { bg: 'rgba(245,158,11,0.1)', color: '#F59E0B' },
  Reprimido: { bg: 'rgba(239,68,68,0.1)', color: '#EF4444' },
};

export default function ScoreBars({ scores }) {
  const archetypes = ['governante', 'cuidadora', 'amante'];

  return (
    <div className="flex flex-col gap-4 mb-8">
      {archetypes.map((key) => {
        const score = scores[key];
        const classification = classifyScore(score);
        const color = archetypeColors[key];
        const badge = badgeStyles[classification];
        const widthPercent = (score / 25) * 100;

        return (
          <div key={key}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: color }}
                />
                <span className="text-[16px] font-bold text-white">
                  {archetypeLabels[key]}
                </span>
                <span
                  className="px-2 py-0.5 rounded-full text-xs"
                  style={{ backgroundColor: badge.bg, color: badge.color }}
                >
                  {classification}
                </span>
              </div>
              <span className="text-[14px] text-[#999999]">{score}/25</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#222222]">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${widthPercent}%`, backgroundColor: color }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
