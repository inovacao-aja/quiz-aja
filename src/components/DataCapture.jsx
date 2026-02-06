import { useState } from 'react';

const faturamentoOptions = [
  'Até R$ 10 mil',
  'R$ 10 a 20 mil',
  'R$ 20 a 30 mil',
  'R$ 30 a 50 mil',
  'R$ 50 a 70 mil',
  'R$ 70 a 150 mil',
  'Acima de R$ 150 mil',
];

function formatWhatsApp(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateWhatsApp(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11;
}

export default function DataCapture({ userData, lgpdConsent, onUpdateUser, onToggleLgpd, onSubmit, isSubmitting }) {
  const [touched, setTouched] = useState({});

  const handleWhatsAppChange = (value) => {
    onUpdateUser('whatsapp', formatWhatsApp(value));
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const isValid =
    userData.nome.trim().length >= 3 &&
    validateWhatsApp(userData.whatsapp) &&
    validateEmail(userData.email) &&
    userData.faturamento !== '' &&
    lgpdConsent;

  return (
    <div className="min-h-screen flex flex-col justify-center items-center max-w-[600px] mx-auto px-5 py-8">
      <h1 className="text-[28px] font-bold text-white mb-2 text-center">
        Falta pouco para o seu diagnóstico.
      </h1>
      <p className="text-[16px] text-[#999999] mb-8 text-center">
        Seus dados ficam seguros. Usamos apenas para personalizar sua análise.
      </p>

      <form className="flex flex-col gap-4 w-full max-w-[480px]" onSubmit={(e) => { e.preventDefault(); if (isValid) onSubmit(); }}>
        <div>
          <input
            type="text"
            placeholder="Seu nome completo"
            value={userData.nome}
            onChange={(e) => onUpdateUser('nome', e.target.value)}
            onBlur={() => handleBlur('nome')}
            aria-label="Nome completo"
            aria-invalid={touched.nome && userData.nome.trim().length < 3}
            className="w-full h-12 rounded-lg py-3 px-4 bg-[#111111] text-white placeholder-[#666666] outline-none transition-colors"
            style={{
              border: touched.nome && userData.nome.trim().length < 3
                ? '1px solid #EF4444'
                : '1px solid #333333',
            }}
            onFocus={(e) => e.target.style.borderColor = '#FFFFFF'}
            onBlurCapture={(e) => e.target.style.borderColor = touched.nome && userData.nome.trim().length < 3 ? '#EF4444' : '#333333'}
          />
          {touched.nome && userData.nome.trim().length < 3 && (
            <p className="text-[#EF4444] text-[12px] mt-1">Mínimo 3 caracteres</p>
          )}
        </div>

        <div>
          <input
            type="tel"
            placeholder="(11) 99999-9999"
            value={userData.whatsapp}
            onChange={(e) => handleWhatsAppChange(e.target.value)}
            onBlur={() => handleBlur('whatsapp')}
            aria-label="WhatsApp"
            aria-invalid={touched.whatsapp && !validateWhatsApp(userData.whatsapp)}
            className="w-full h-12 rounded-lg py-3 px-4 bg-[#111111] text-white placeholder-[#666666] outline-none transition-colors"
            style={{
              border: touched.whatsapp && !validateWhatsApp(userData.whatsapp)
                ? '1px solid #EF4444'
                : '1px solid #333333',
            }}
            onFocus={(e) => e.target.style.borderColor = '#FFFFFF'}
            onBlurCapture={(e) => e.target.style.borderColor = touched.whatsapp && !validateWhatsApp(userData.whatsapp) ? '#EF4444' : '#333333'}
          />
          {touched.whatsapp && !validateWhatsApp(userData.whatsapp) && (
            <p className="text-[#EF4444] text-[12px] mt-1">Formato: (11) 99999-9999</p>
          )}
        </div>

        <div>
          <input
            type="email"
            placeholder="seu@email.com"
            value={userData.email}
            onChange={(e) => onUpdateUser('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-label="Email"
            aria-invalid={touched.email && !validateEmail(userData.email)}
            className="w-full h-12 rounded-lg py-3 px-4 bg-[#111111] text-white placeholder-[#666666] outline-none transition-colors"
            style={{
              border: touched.email && !validateEmail(userData.email)
                ? '1px solid #EF4444'
                : '1px solid #333333',
            }}
            onFocus={(e) => e.target.style.borderColor = '#FFFFFF'}
            onBlurCapture={(e) => e.target.style.borderColor = touched.email && !validateEmail(userData.email) ? '#EF4444' : '#333333'}
          />
          {touched.email && !validateEmail(userData.email) && (
            <p className="text-[#EF4444] text-[12px] mt-1">Formato: seu@email.com</p>
          )}
        </div>

        <div className="relative">
          <select
            value={userData.faturamento}
            onChange={(e) => onUpdateUser('faturamento', e.target.value)}
            onBlur={() => handleBlur('faturamento')}
            aria-label="Faturamento mensal"
            className="w-full h-12 rounded-lg py-3 px-4 bg-[#111111] text-white outline-none appearance-none cursor-pointer transition-colors pr-10"
            style={{
              border: '1px solid #333333',
              color: userData.faturamento ? '#FFFFFF' : '#666666',
            }}
            onFocus={(e) => e.target.style.borderColor = '#FFFFFF'}
            onBlurCapture={(e) => e.target.style.borderColor = '#333333'}
          >
            <option value="" disabled>Selecione sua faixa de faturamento</option>
            {faturamentoOptions.map(opt => (
              <option key={opt} value={opt} style={{ color: '#FFFFFF', backgroundColor: '#111111' }}>
                {opt}
              </option>
            ))}
          </select>
          <svg
            className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
            width="16" height="16" viewBox="0 0 16 16" fill="none"
            aria-hidden="true"
          >
            <path d="M4 6L8 10L12 6" stroke="#666666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <label className="flex items-start gap-3 mt-2 cursor-pointer">
          <div
            onClick={onToggleLgpd}
            role="checkbox"
            aria-checked={lgpdConsent}
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); onToggleLgpd(); }}}
            className={`w-5 h-5 rounded shrink-0 mt-0.5 flex items-center justify-center cursor-pointer transition-colors ${
              lgpdConsent ? 'bg-white' : 'bg-transparent'
            }`}
            style={{ border: lgpdConsent ? 'none' : '1px solid #333333' }}
          >
            {lgpdConsent && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 6L5 9L10 3" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
          <span className="text-[12px] text-[#666666] leading-relaxed" onClick={onToggleLgpd}>
            Aceito receber minha análise e conteúdos da AJA Educação. Posso cancelar a qualquer momento.
          </span>
        </label>

        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className={`w-full h-12 rounded-lg text-[16px] font-semibold mt-4 border-0 transition-colors ${
            isValid && !isSubmitting
              ? 'bg-white text-black cursor-pointer hover:bg-[#E5E5E5]'
              : 'bg-[#333333] text-[#666666] cursor-not-allowed'
          }`}
        >
          {isSubmitting ? 'Gerando seu diagnóstico...' : 'Ver Meu Diagnóstico'}
        </button>
      </form>
    </div>
  );
}
