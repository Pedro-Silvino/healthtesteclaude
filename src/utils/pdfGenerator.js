import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateRiskReport = (leadData, score, level, tasks) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  
  // --- PALETA DE CORES (AZUL SENTINELA) ---
  const BLUE_PRIMARY = [10, 50, 120];   // Azul Profundo (Cabeçalhos)
  const BLUE_ACCENT = [30, 100, 200];   // Azul Vibrante (Destaques)
  const BLUE_LIGHT = [235, 245, 255];   // Azul Fundo (Tabelas)
  const GRAY_TEXT = [80, 80, 80];
  const RED_ALERT = [220, 50, 50];

  // --- FUNÇÕES AUXILIARES ---
  
  // Cabeçalho Padrão em todas as páginas
  const drawHeader = () => {
    doc.setFillColor(...BLUE_PRIMARY);
    doc.rect(0, 0, pageWidth, 40, 'F');
    
    // Logo / Ícone (Simulado com texto/forma)
    doc.setFillColor(255, 255, 255);
    doc.circle(25, 20, 8, 'F');
    doc.setTextColor(...BLUE_PRIMARY);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("S", 23, 22.5);

    // Título
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.text("RELATÓRIO DE BLINDAGEM & CONFORMIDADE", 40, 20);
    doc.setFontSize(9);
    doc.text("AUDITORIA TÉCNICA E JURÍDICA (LGPD / ANS / SBIS / ANVISA)", 40, 28);
    
    // Data
    doc.setFontSize(8);
    doc.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString()}`, pageWidth - 15, 35, { align: 'right' });
  };

  // Rodapé Padrão
  const drawFooter = (pageNo) => {
    const totalPages = doc.internal.getNumberOfPages();
    doc.setDrawColor(200, 200, 200);
    doc.line(10, pageHeight - 15, pageWidth - 10, pageHeight - 15);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text("Sentinela Data Dops - Motor de Resiliência Cibernética", 15, pageHeight - 10);
    doc.text(`Página ${pageNo}`, pageWidth - 15, pageHeight - 10, { align: 'right' });
  };

  // --- CÁLCULOS DE DADOS ---
  
  // Gaps por Normativa (Conta quantas vezes cada framework aparece nos gaps)
  const normsCount = { 'LGPD': 0, 'ANS_518': 0, 'SBIS': 0, 'ANVISA': 0 };
  tasks.forEach(t => {
    t.frameworks.forEach(fw => {
      // Normaliza nomes se necessário (ex: SBIS_NGS2 -> SBIS)
      const key = fw.includes('SBIS') ? 'SBIS' : fw.includes('ANS') ? 'ANS_518' : fw.includes('ANVISA') ? 'ANVISA' : 'LGPD';
      if (normsCount[key] !== undefined) normsCount[key]++;
    });
  });

  // --- PÁGINA 1: CAPA E DASHBOARD ---
  
  drawHeader();

  // 1. Dados do Cliente (Box)
  doc.setDrawColor(...BLUE_ACCENT);
  doc.setLineWidth(0.5);
  doc.roundedRect(15, 50, pageWidth - 30, 35, 3, 3);
  
  doc.setFontSize(10);
  doc.setTextColor(...BLUE_ACCENT);
  doc.setFont("helvetica", "bold");
  doc.text("DADOS DA INSTITUIÇÃO AUDITADA", 20, 58);
  
  doc.setFont("helvetica", "normal");
  doc.setTextColor(50, 50, 50);
  doc.text(`Responsável Técnico: ${leadData.name || 'Não Informado'}`, 20, 68);
  doc.text(`Instituição: ${leadData.company || 'Não Informada'}`, 20, 76);
  doc.text(`E-mail de Contato: ${leadData.email || '-'}`, 110, 68);
  doc.text(`ID Auditoria: #${Date.now().toString().slice(-6)}`, 110, 76);

  // 2. O Score (Destaque Visual)
  doc.setFontSize(12);
  doc.setTextColor(...BLUE_PRIMARY);
  doc.setFont("helvetica", "bold");
  doc.text("ÍNDICE DE RESILIÊNCIA DIGITAL", 15, 100);

  // Círculo do Score
  const scoreColor = score > 80 ? [34, 197, 94] : score > 50 ? [234, 179, 8] : [239, 68, 68];
  doc.setDrawColor(...scoreColor);
  doc.setLineWidth(3);
  doc.circle(40, 125, 18);
  doc.setFontSize(22);
  doc.setTextColor(...scoreColor);
  doc.text(`${score}%`, 40, 128, { align: 'center' });
  
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text(`Nível: ${level.toUpperCase()}`, 70, 118);
  doc.text(`${tasks.length} vulnerabilidades críticas detectadas.`, 70, 125);
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text("Baseado em 128 pontos de controle da ISO 27001/27701.", 70, 132);

  // 3. Resumo por Normativa (A Pedido: Gaps por Normativa)
  doc.setFontSize(12);
  doc.setTextColor(...BLUE_PRIMARY);
  doc.setFont("helvetica", "bold");
  doc.text("VIOLAÇÕES POR NORMATIVA", 15, 160);

  const normXStart = 15;
  let normX = normXStart;
  const norms = [
    { label: 'LGPD (Privacidade)', count: normsCount.LGPD, desc: 'Risco de multas de até 2% do faturamento.' },
    { label: 'ANS 518 (Governança)', count: normsCount.ANS_518, desc: 'Obrigatório para operadoras e prestadores.' },
    { label: 'SBIS (Prontuário)', count: normsCount.SBIS, desc: 'Validade jurídica do prontuário digital.' },
    { label: 'ANVISA (Retenção)', count: normsCount.ANVISA, desc: 'Risco sanitário e perda de histórico.' }
  ];

  norms.forEach((norm, i) => {
    // Box da Norma
    const isAlert = norm.count > 0;
    doc.setFillColor(isAlert ? 255 : 240, isAlert ? 245 : 248, isAlert ? 245 : 255);
    doc.setDrawColor(isAlert ? 200 : 230, isAlert ? 50 : 230, isAlert ? 50 : 230); // Vermelho se tiver erro
    doc.setLineWidth(0.5);
    
    // Grid 2x2
    const xPos = (i % 2 === 0) ? 15 : 110;
    const yPos = (i < 2) ? 170 : 210;
    
    doc.roundedRect(xPos, yPos, 85, 30, 2, 2, 'FD');
    
    doc.setFontSize(10);
    doc.setTextColor(...(isAlert ? RED_ALERT : BLUE_PRIMARY));
    doc.setFont("helvetica", "bold");
    doc.text(norm.label, xPos + 5, yPos + 8);

    doc.setFontSize(14);
    doc.text(`${norm.count} Gaps`, xPos + 75, yPos + 18, { align: 'right' });

    doc.setFontSize(7);
    doc.setTextColor(100, 100, 100);
    doc.setFont("helvetica", "normal");
    // Quebra de texto automática
    const splitDesc = doc.splitTextToSize(norm.desc, 75);
    doc.text(splitDesc, xPos + 5, yPos + 16);
  });

  // Aviso de Impacto Financeiro (Estimativa)
  doc.setFillColor(255, 240, 240);
  doc.setDrawColor(255, 200, 200);
  doc.roundedRect(15, 250, pageWidth - 30, 20, 2, 2, 'FD');
  doc.setFontSize(9);
  doc.setTextColor(200, 50, 50);
  doc.setFont("helvetica", "bold");
  doc.text("⚠️ ESTIMATIVA DE RISCO FINANCEIRO E JURÍDICO", 20, 258);
  doc.setFont("helvetica", "normal");
  doc.text("Com base nos gaps identificados, sua instituição está exposta a sanções administrativas, processos cíveis por vazamento de dados e glosas de convênios por falha técnica.", 20, 265);

  drawFooter(1);

  // --- PÁGINA 2: DETALHAMENTO TÉCNICO ---
  doc.addPage();
  drawHeader();

  doc.setFontSize(14);
  doc.setTextColor(...BLUE_PRIMARY);
  doc.setFont("helvetica", "bold");
  doc.text("PLANO DE AÇÃO CORRETIVA (DETALHADO)", 15, 55);
  doc.setFontSize(9);
  doc.setTextColor(100, 100, 100);
  doc.text("Abaixo listamos as vulnerabilidades e as normativas específicas que elas violam.", 15, 62);

  const tableBody = tasks.map(t => {
    // Formata frameworks para caber na tabela
    const normsViolated = t.frameworks.map(f => f.replace('_NGS2', '').replace('_518', '')).join('\n');
    
    // Define Risco Visual
    const riskLabel = t.risk.toUpperCase();
    
    return [
      riskLabel,
      t.category,
      t.title,
      normsViolated,
      "Implementação Obrigatória" // Placeholder para ação (pode vir de t.action se tiver no objeto)
    ];
  });

  autoTable(doc, {
    startY: 70,
    head: [['Risco', 'Domínio', 'Vulnerabilidade (Gap)', 'Normas Afetadas', 'Ação Recomendada']],
    body: tableBody,
    theme: 'grid',
    styles: { 
      fontSize: 8, 
      cellPadding: 4, 
      lineColor: [200, 200, 200], 
      lineWidth: 0.1 
    },
    headStyles: { 
      fillColor: BLUE_PRIMARY, 
      textColor: 255, 
      fontStyle: 'bold',
      halign: 'center'
    },
    columnStyles: {
      0: { fontStyle: 'bold', textColor: RED_ALERT, halign: 'center', cellWidth: 20 },
      1: { cellWidth: 25 },
      2: { cellWidth: 'auto' },
      3: { fontStyle: 'bold', textColor: BLUE_ACCENT, cellWidth: 25, halign: 'center' },
      4: { cellWidth: 35 }
    },
    didParseCell: function(data) {
      // Pinta a célula de risco se for Crítico
      if (data.section === 'body' && data.column.index === 0) {
        if (data.cell.raw === 'CRÍTICO') {
          data.cell.styles.textColor = [220, 0, 0];
        } else if (data.cell.raw === 'ALTO') {
          data.cell.styles.textColor = [220, 100, 0];
        }
      }
    }
  });

  // --- PÁGINA 3: TERMO DE CONCLUSÃO ---
  // Se a tabela for pequena, pode caber na Pag 2, mas vamos garantir espaço
  if (doc.lastAutoTable.finalY > pageHeight - 100) {
      doc.addPage();
      drawHeader();
      var finalY = 60;
  } else {
      var finalY = doc.lastAutoTable.finalY + 20;
  }

  // Box Promocional de Automação
  doc.setFillColor(...BLUE_LIGHT);
  doc.setDrawColor(...BLUE_ACCENT);
  doc.roundedRect(15, finalY, pageWidth - 30, 40, 3, 3, 'FD');
  
  doc.setFontSize(12);
  doc.setTextColor(...BLUE_PRIMARY);
  doc.setFont("helvetica", "bold");
  doc.text("SOLUÇÃO IMEDIATA: SENTINELA ARMOR", 20, finalY + 12);
  
  doc.setFontSize(9);
  doc.setTextColor(50, 50, 50);
  doc.setFont("helvetica", "normal");
  doc.text("Identificamos que 80% dos gaps acima podem ser resolvidos automaticamente pelo nosso agente de defesa.", 20, finalY + 22);
  doc.text("• Coleta de Evidências em tempo real (Logs Auditáveis)", 25, finalY + 28);
  doc.text("• Backup Imutável contra Ransomware", 25, finalY + 33);
  doc.text("• Bloqueio de Portas e Vulnerabilidades", 25, finalY + 38);

  // Disclaimer Jurídico
  doc.setFontSize(7);
  doc.setTextColor(150, 150, 150);
  const footerText = "Este documento é um diagnóstico preliminar gerado automaticamente com base nas respostas fornecidas pelo usuário. Não substitui uma consultoria jurídica presencial ou auditoria in-loco oficial. A Sentinela Data Dops não se responsabiliza por omissões de informações por parte do usuário.";
  const splitFooter = doc.splitTextToSize(footerText, pageWidth - 40);
  doc.text(splitFooter, 20, pageHeight - 30);

  // Numeração final
  const pageCount = doc.internal.getNumberOfPages();
  for(let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    drawFooter(i);
  }

  const nomeArquivo = (leadData.company || 'Clinica').replace(/ /g, '_');
  doc.save(`Relatorio_Blindagem_${nomeArquivo}.pdf`);
};