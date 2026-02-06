import { getDiagnosisContent } from '../lib/resultTexts';

export default function DiagnosisText({ ranking, classificacoes }) {
  const content = getDiagnosisContent(ranking, classificacoes);

  return (
    <div className="flex flex-col gap-4 mb-8">
      <div className="bg-[#111111] rounded-xl p-6" style={{ border: '1px solid #222222' }}>
        <h3 className="text-[18px] font-semibold text-white mb-2">
          Leitura Arquetípica
        </h3>
        <p className="text-[14px] text-[#999999] leading-relaxed">
          {content.leitura}
        </p>
      </div>

      {content.bullets && (
        <div className="bg-[#111111] rounded-xl p-6" style={{ border: '1px solid #222222' }}>
          <h3 className="text-[18px] font-semibold text-white mb-2">
            Como aparece no dia a dia
          </h3>
          <ul className="flex flex-col gap-2">
            {content.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-2 text-[14px] text-[#999999]">
                <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-[#666666]" />
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      )}

      {content.custo && (
        <div className="bg-[#111111] rounded-xl p-6" style={{ border: '1px solid #222222' }}>
          <h3 className="text-[18px] font-semibold text-white mb-2">
            O Custo Invisível
          </h3>
          <p className="text-[14px] text-[#999999] leading-relaxed">
            {content.custo}
          </p>
        </div>
      )}

      <div className="bg-[#111111] rounded-xl p-6" style={{ border: '1px solid #222222' }}>
        <h3 className="text-[18px] font-semibold text-white mb-2">
          {content.fixedSection.title}
        </h3>
        <p className="text-[14px] text-[#999999] leading-relaxed">
          {content.fixedSection.text}
        </p>
      </div>
    </div>
  );
}
