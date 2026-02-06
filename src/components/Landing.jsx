const archetypes = [
  {
    label: 'Governante',
    desc: 'Liderança, firmeza e autoridade na venda',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#999999" aria-hidden="true">
        <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1h14v1z"/>
      </svg>
    ),
  },
  {
    label: 'Cuidadora',
    desc: 'Segurança emocional, vínculo e confiança',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#999999" aria-hidden="true">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    ),
  },
  {
    label: 'Amante',
    desc: 'Imagem, presença e magnetismo',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#999999" aria-hidden="true">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
      </svg>
    ),
  },
];

const steps = [
  '15 perguntas rápidas sobre seu comportamento profissional',
  'Escala de 1 a 5 — de Nunca a Sempre',
  'Resultado personalizado imediato',
];

export default function Landing({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center max-w-[580px] mx-auto px-6 py-12">
      <div
        className="w-full bg-[#111111] rounded-2xl p-8 md:p-10 flex flex-col items-center"
        style={{ border: '1px solid #222222' }}
      >
        {/* Header */}
        <p
          className="text-center text-[13px] text-[#666666] uppercase font-normal"
          style={{ letterSpacing: '0.05em' }}
        >
          Método Patrícia Andrade
        </p>

        {/* Headline */}
        <h1 className="text-[28px] md:text-[36px] font-bold text-white text-center leading-[1.2] max-w-[460px] mt-6 mb-4">
          Descubra o que Está Travando seu Posicionamento
        </h1>

        {/* Subheadline */}
        <p className="text-[15px] text-[#999999] text-center leading-[1.5] max-w-[420px] mb-8">
          Mapeie seus pontos fortes e fracos nos três arquétipos que impactam sua percepção de valor e capacidade de venda.
        </p>

        {/* Archetype Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full mb-8">
          {archetypes.map((arch) => (
            <div
              key={arch.label}
              className="bg-[#0A0A0A] rounded-xl text-center py-5 px-4 flex flex-col items-center"
              style={{ border: '1px solid #1A1A1A' }}
            >
              <div className="mb-2">{arch.icon}</div>
              <p className="text-[15px] font-semibold text-white">{arch.label}</p>
              <p className="text-[13px] text-[#666666] mt-1">{arch.desc}</p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-[#222222] mb-8" />

        {/* Como funciona */}
        <div className="w-full mb-8">
          <p
            className="text-[13px] font-semibold text-white uppercase mb-3"
            style={{ letterSpacing: '0.05em' }}
          >
            Como funciona:
          </p>
          <div className="flex flex-col gap-1.5">
            {steps.map((step) => (
              <p key={step} className="text-[14px] text-[#999999] leading-[1.6]">
                <span className="text-[#333333]">— </span>{step}
              </p>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={onStart}
          className="w-full rounded-lg bg-white text-black font-semibold text-[16px] py-4 border-0 cursor-pointer transition-colors hover:bg-[#E5E5E5]"
          type="button"
          aria-label="Iniciar diagnóstico arquetípico"
        >
          Iniciar Diagnóstico
        </button>

        {/* Tempo estimado */}
        <p className="text-[13px] text-[#444444] text-center mt-3">
          2 minutos. Resultado imediato.
        </p>
      </div>

      {/* Footer */}
      <p className="text-[12px] text-[#333333] text-center mt-10">
        Método Patrícia Andrade
      </p>
    </div>
  );
}
