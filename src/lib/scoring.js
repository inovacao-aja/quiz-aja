export function calculateScores(answers) {
  const governante = [1, 2, 3, 4, 5].reduce((sum, id) => sum + (answers[id] || 0), 0);
  const cuidadora = [6, 7, 8, 9, 10].reduce((sum, id) => sum + (answers[id] || 0), 0);
  const amante = [11, 12, 13, 14, 15].reduce((sum, id) => sum + (answers[id] || 0), 0);
  return { governante, cuidadora, amante };
}

export function classifyScore(score) {
  if (score >= 20) return 'Ativo';
  if (score >= 13) return 'Funcional';
  return 'Reprimido';
}

export function rankArchetypes(scores) {
  const priority = { governante: 3, cuidadora: 2, amante: 1 };
  const sorted = Object.entries(scores)
    .sort(([aName, aScore], [bName, bScore]) => {
      if (bScore !== aScore) return bScore - aScore;
      return priority[bName] - priority[aName];
    });
  return {
    dominante: { name: sorted[0][0], score: sorted[0][1] },
    fragil: { name: sorted[1][0], score: sorted[1][1] },
    reprimido: { name: sorted[2][0], score: sorted[2][1] },
  };
}
