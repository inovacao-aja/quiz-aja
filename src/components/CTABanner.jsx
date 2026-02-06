export default function CTABanner() {
  return (
    <div className="rounded-xl p-6 mb-8 bg-[#111111]" style={{ border: '1px solid #333333' }}>
      <h3 className="text-[20px] font-semibold text-white mb-1">
        Quer ativar seus 3 arquétipos?
      </h3>
      <p className="text-[14px] text-[#999999] mb-5">
        Governante + Cuidadora + Amante em equilíbrio = posicionamento que vende sozinho.
      </p>

      <div className="flex flex-col gap-3">
        <a
          href="https://wa.me/55XXXXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full h-12 rounded-lg bg-white text-black font-semibold text-[16px] no-underline transition-colors hover:bg-[#E5E5E5] active:bg-[#CCCCCC]"
          aria-label="Falar com o time da AJA Educação pelo WhatsApp"
        >
          Falar com o Time
        </a>
        <a
          href="https://instagram.com/ajaeducacao"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full h-12 rounded-lg text-white font-semibold text-[16px] no-underline transition-colors hover:bg-[#1A1A1A]"
          style={{ border: '1px solid #333333', backgroundColor: 'transparent' }}
          aria-label="Seguir AJA Educação no Instagram"
        >
          Ver Resultados de Alunas
        </a>
      </div>
    </div>
  );
}
