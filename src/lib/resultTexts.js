const diagnosisTexts = {
  governante: {
    leitura: 'Sua técnica é impecável — o problema é que seus leads não percebem. Sem autoridade clara na comunicação, a cliente sente permissão para questionar preço e buscar alternativas. A solução não é melhorar o serviço (já é ótimo). É fazer sua comunicação transmitir o que seu trabalho já entrega.',
    bullets: [
      'Você justifica demais o preço porque duvida que ele se sustenta sozinho',
      'Os leads que mais te interessam desaparecem na objeção de preço',
      'Você entrega mais do que cobra — e sente que precisa compensar',
    ],
    custo: 'Cada ano que passa, você conquista clientes com mais esforço e menos margem. A venda nunca escala porque depende do seu carisma, não do seu posicionamento. Os melhores clientes vão para quem sabe comunicar valor — mesmo com técnica inferior.',
  },
  cuidadora: {
    leitura: 'Você impressiona com autoridade e competência, mas depois do procedimento o vínculo enfraquece. Suas clientes admiram, mas não se sentem parte de algo maior — e indicações não vêm porque o relacionamento ficou na transação, não na conexão.',
    bullets: [
      'Clientes elogiam seu trabalho mas não indicam espontaneamente',
      'O pós-procedimento não gera vínculo duradouro',
      'Cada nova venda começa do zero — sem base de indicações',
    ],
    custo: 'Sem a Cuidadora ativa, você conquista clientes mas não as mantém. Cada venda começa do zero, sem base de indicações e sem LTV. O custo de aquisição nunca diminui porque falta retenção e advocacy.',
  },
  amante: {
    leitura: 'Você entrega transformação, mas sua marca não comunica isso. Seus conteúdos educam (informação), não encantam (desejo). O público que pagaria mais nunca te encontra porque seu posicionamento não gera atração aspiracional.',
    bullets: [
      'Conteúdo informa mas não gera desejo de agendar',
      'Sua imagem não transmite o nível real do seu trabalho',
      'Você atrai quem busca preço, não quem busca transformação',
    ],
    custo: 'Sem a Amante ativa, seu trabalho é invisível para quem paga mais. O lead certo nem chega até você. Enquanto isso, concorrentes com menos técnica atraem o público high ticket porque sabem se posicionar visualmente.',
  },
};

const funcionalTexts = {
  governante: {
    leitura: 'Sua Governante está funcional — você transmite competência, mas ainda não extrai todo o potencial de autoridade da sua comunicação. A diferença entre Funcional e Ativo é a distância entre ser boa e ser a referência.',
    bullets: [
      'Você tem autoridade mas ainda não a traduz em posicionamento premium',
      'Seus preços refletem competência, mas não todo o valor que entrega',
      'A comunicação funciona, mas não fecha sozinha',
    ],
    custo: 'No nível Funcional, a venda acontece mas exige mais esforço do que deveria. A margem existe, mas não escala. O salto para Ativo é o que separa profissionais boas de referências de mercado.',
  },
  cuidadora: {
    leitura: 'Sua Cuidadora está funcional — você cria relacionamento, mas ainda não transformou isso em uma máquina de indicações. O vínculo existe, mas falta consistência no pós-venda.',
    bullets: [
      'Clientes gostam de você, mas indicações são esporádicas',
      'O pós-procedimento existe mas não é sistematizado',
      'O relacionamento é bom, mas não gera advocacy ativa',
    ],
    custo: 'No nível Funcional, você retém clientes mas não multiplica. A base cresce linearmente, nunca exponencialmente. O custo de aquisição é controlado mas não diminui.',
  },
  amante: {
    leitura: 'Sua Amante está funcional — seu trabalho encanta, mas sua comunicação ainda não traduz todo o desejo que deveria. Você atrai clientes boas, mas não necessariamente as melhores.',
    bullets: [
      'Seu conteúdo é bonito mas não gera urgência de agendar',
      'A imagem profissional é boa, mas pode ser mais aspiracional',
      'Você atrai clientes qualificadas, mas não necessariamente high ticket',
    ],
    custo: 'No nível Funcional, você está visível mas não magnética. O lead certo chega, mas demora mais e precisa de mais convencimento. A diferença é sutil mas impacta diretamente o ticket médio.',
  },
};

const allActiveText = {
  leitura: 'Você está em um nível raro de equilíbrio. Os três arquétipos estão ativos — sua comunicação vende (Governante), suas clientes retornam (Cuidadora) e seu posicionamento atrai quem te valoriza (Amante). O próximo passo é aprofundar esse equilíbrio para escalar.',
};

const fixedSection = {
  title: 'Como os 3 Arquétipos Desbloqueiam Seu Faturamento',
  text: 'A Governante faz você sair do desconto — comunicação forte = cliente percebe valor. A Cuidadora transforma clientes em advogadas — experiência pós-venda = indicações automáticas. A Amante atrai quem te valoriza — imagem aspiracional = leads que pagam mais. Quando os três operam juntos, a venda deixa de ser esforço e vira consequência do posicionamento.',
};

export function getDiagnosisContent(ranking, classificacoes) {
  const allActive = Object.values(classificacoes).every(c => c === 'Ativo');

  if (allActive) {
    return {
      leitura: allActiveText.leitura,
      bullets: null,
      custo: null,
      fixedSection,
      reprimidoName: null,
    };
  }

  const weakestName = ranking.reprimido.name;
  const weakestClassification = classificacoes[weakestName];
  const hasReprimido = weakestClassification === 'Reprimido';

  const texts = hasReprimido ? diagnosisTexts[weakestName] : funcionalTexts[weakestName];

  return {
    leitura: texts.leitura,
    bullets: texts.bullets,
    custo: texts.custo,
    fixedSection,
    reprimidoName: weakestName,
  };
}
