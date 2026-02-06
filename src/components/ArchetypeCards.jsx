const rankConfig = {
  dominante: { label: 'DOMINANTE', color: '#22C55E' },
  fragil: { label: 'FRÁGIL', color: '#F59E0B' },
  reprimido: { label: 'REPRIMIDO', color: '#EF4444' },
};

const archetypeLabels = {
  governante: 'Governante',
  cuidadora: 'Cuidadora',
  amante: 'Amante',
};

export default function ArchetypeCards({ ranking }) {
  const ranks = ['dominante', 'fragil', 'reprimido'];

  return (
    <div className="flex flex-col gap-4 mb-8">
      {ranks.map((rank) => {
        const config = rankConfig[rank];
        const archetype = ranking[rank];
        const isReprimido = rank === 'reprimido';

        return (
          <div
            key={rank}
            className="bg-[#111111] rounded-lg p-4"
            style={{
              borderLeft: `3px solid ${config.color}`,
              borderTop: '1px solid #222222',
              borderRight: '1px solid #222222',
              borderBottom: '1px solid #222222',
            }}
          >
            <span
              className="text-[12px] uppercase tracking-wider"
              style={{ color: config.color }}
            >
              {config.label}
            </span>
            <p className="text-white text-[16px] font-semibold mt-1">
              {archetypeLabels[archetype.name]} — {archetype.score}/25
            </p>
            {isReprimido && (
              <p className="text-[12px] text-[#666666] mt-1">
                O padrão que suas clientes sentem — mesmo que você não perceba
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
