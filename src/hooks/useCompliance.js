import { useMemo } from 'react';
import { KNOWLEDGE_BASE } from '../data/knowledgeBase';

export const useCompliance = (answers, selectedLensIds = []) => {
  
  const calculation = useMemo(() => {
    // 1. Definição do Escopo
    // Se selectedLensIds for 'ALL' ou vazio, usa tudo. 
    // Senão, filtra perguntas que pertencem a Pelo Menos Uma das lentes escolhidas.
    let questionsToEvaluate = KNOWLEDGE_BASE;

    if (Array.isArray(selectedLensIds) && selectedLensIds.length > 0 && !selectedLensIds.includes('ALL')) {
      questionsToEvaluate = KNOWLEDGE_BASE.filter(q => 
        q.frameworks.some(fw => selectedLensIds.includes(fw))
      );
    }

    let totalWeight = 0;
    let achievedWeight = 0;
    const tasks = [];

    // 2. Cálculo
    questionsToEvaluate.forEach(q => {
      totalWeight += q.weight;
      const ans = answers[q.id];

      // Se não respondeu ainda, conta como zero (penalidade por omissão no score dinâmico) 
      // ou ignora se quiser score progressivo. Aqui penalizamos para incentivar resposta.
      if (!ans) return; 

      if (ans.value === 1) {
        achievedWeight += q.weight;
      } else {
        achievedWeight += q.weight * ans.value;
        
        // Gera Task se houver gap
        if (ans.task) {
          tasks.push({
            id: `t_${q.id}`,
            originalQId: q.id,
            title: ans.task,
            category: q.category,
            risk: ans.risk,
            frameworks: q.frameworks,
            xp: Math.round((1 - ans.value) * q.weight * 10)
          });
        }
      }
    });

    // Proteção contra divisão por zero
    const score = totalWeight > 0 ? Math.round((achievedWeight / totalWeight) * 100) : 0;
    
    // 3. Nível
    let level = 'Bronze';
    if (score >= 90) level = 'Ouro';
    else if (score >= 70) level = 'Prata';

    return { score, level, tasks, totalWeight, achievedWeight };
  }, [answers, selectedLensIds]);

  return calculation;
};