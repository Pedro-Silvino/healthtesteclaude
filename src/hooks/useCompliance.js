import { useMemo } from 'react';
import { KNOWLEDGE_BASE } from '../data/knowledgeBase';

/**
 * FUNÇÃO PURA: Pode ser chamada em qualquer lugar, incluindo dentro do handleRegister.
 * Isso resolve o erro "Invalid Hook Call" visto no console.
 */
export const calculateComplianceScore = (answers) => {
  if (!answers) return 0;
  
  let totalWeight = 0;
  let achievedWeight = 0;

  KNOWLEDGE_BASE.forEach(q => {
    totalWeight += q.weight;
    const ans = answers[q.id];
    if (!ans) return; 

    // Se o valor for 1 (conforme), ganha o peso total da questão
    if (ans.value === 1) {
      achievedWeight += q.weight;
    } else {
      // Se for parcial ou zero, ganha proporcionalmente ao valor da resposta
      achievedWeight += q.weight * (ans.value || 0);
    }
  });

  return totalWeight > 0 ? Math.round((achievedWeight / totalWeight) * 100) : 0;
};

/**
 * HOOK: Para uso exclusivo dentro de Componentes Funcionais (como o Dashboard).
 */
export const useCompliance = (answers, selectedLensIds = []) => {
  return useMemo(() => {
    // 1. Definição do Escopo (Filtro por Framework ou Lente escolhida)
    let questionsToEvaluate = KNOWLEDGE_BASE;

    if (Array.isArray(selectedLensIds) && selectedLensIds.length > 0 && !selectedLensIds.includes('ALL')) {
      questionsToEvaluate = KNOWLEDGE_BASE.filter(q => 
        q.frameworks.some(fw => selectedLensIds.includes(fw))
      );
    }

    let totalWeight = 0;
    let achievedWeight = 0;
    const tasks = [];

    // 2. Cálculo de Conformidade e Geração Automática de Tarefas
    questionsToEvaluate.forEach(q => {
      totalWeight += q.weight;
      const ans = answers[q.id];

      if (!ans) return; 

      if (ans.value === 1) {
        achievedWeight += q.weight;
      } else {
        achievedWeight += q.weight * (ans.value || 0);
        
        // Se houver um gap identificado, gera a tarefa correspondente
        if (ans.task) {
          tasks.push({
            id: `t_${q.id}`,
            originalQId: q.id,
            title: ans.task,
            category: q.category,
            risk: ans.risk,
            frameworks: q.frameworks,
            xp: Math.round((1 - (ans.value || 0)) * q.weight * 10)
          });
        }
      }
    });

    const score = totalWeight > 0 ? Math.round((achievedWeight / totalWeight) * 100) : 0;
    
    // 3. Classificação do Nível de Blindagem
    let level = 'Bronze';
    if (score >= 90) level = 'Ouro';
    else if (score >= 70) level = 'Prata';

    return { score, level, tasks, totalWeight, achievedWeight };
  }, [answers, selectedLensIds]);
};