import { 
  Activity, FileText, Wifi, Layers, Shield, Lock, Globe, 
  HardDrive, Key, Search, Clock, Zap, Server, Archive, Database 
} from 'lucide-react';

export const FRAMEWORK_LENSES = [
  { 
    id: 'ALL', 
    name: 'Visão Geral', 
    icon: Layers, 
    color: 'blue', 
    description: 'Score unificado de risco.' 
  },
  { 
    id: 'ANS_518', 
    name: 'ANS 518', 
    icon: Shield, 
    color: 'red', 
    description: 'Governança para Operadoras (RN 518).',
    target: 'Obrigatório para Operadoras de Saúde.'
  },
  { 
    id: 'LGPD', 
    name: 'LGPD Saúde', 
    icon: Lock, 
    color: 'purple', 
    description: 'Proteção de Dados Sensíveis.',
    target: 'Clínicas e Consultórios.'
  },
  { 
    id: 'SBIS_NGS2', 
    name: 'SBIS/CFM', 
    icon: Activity, 
    color: 'green', 
    description: 'Prontuário Eletrônico (Papel Zero).',
    target: 'Softwares Médicos e Telemedicina.'
  },
  { 
    id: 'ANVISA', 
    name: 'ANVISA RDC 63', 
    icon: Globe, 
    color: 'orange', 
    description: 'Integridade e Retenção de Dados.',
    target: 'Hospitais e Laboratórios.'
  }
];

export const KNOWLEDGE_BASE = [
  {
    id: 'ans_518_governance',
    category: 'Governança',
    categoryIcon: Layers,
    question: 'A instituição possui estrutura de governança com testes de segurança e conciliação de dados?',
    frameworks: ['ANS_518', 'ISO_27001'],
    weight: 15,
    canAutomate: false,
    tutorial: `
### Guia de Governança (RN 518)
1. **Definição de Papéis:** Nomeie formalmente um CISO ou Encarregado de Dados (DPO).
2. **Auditoria:** Realize testes de intrusão (Pentest) anualmente.
3. **Documentação:** Crie a "Política de Segurança da Informação" (PSI) e faça todos os colaboradores assinarem.
4. **Evidência:** Guarde os relatórios de pentest e as atas de reunião do comitê de segurança.
    `,
    options: [
      { text: 'Sem estrutura formal de testes', value: 0, risk: 'Crítico', task: 'Implementar auditoria de sistemas conforme Art. 7º RN 518' },
      { text: 'Testes realizados anualmente', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'lgpd_ripd_health',
    category: 'Privacidade',
    categoryIcon: Lock,
    question: 'Existe Relatório de Impacto (RIPD) para o tratamento de dados sensíveis de saúde?',
    frameworks: ['LGPD'],
    weight: 12,
    canAutomate: false,
    tutorial: `
### Elaboração do RIPD
1. **Mapeamento:** Liste todos os processos que usam dados de saúde (Agendamento, Triagem, Prontuário).
2. **Riscos:** Para cada processo, identifique o risco (ex: vazamento de diagnóstico).
3. **Mitigação:** Descreva o que é feito para evitar (ex: uso de criptografia).
4. **Validação:** O DPO deve assinar este documento.
    `,
    options: [
      { text: 'Não possui RIPD', value: 0, risk: 'Alto', task: 'Elaborar RIPD detalhando riscos clínicos' },
      { text: 'RIPD atualizado e documentado', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'sbis_digital_cert',
    category: 'Identidade',
    categoryIcon: Key,
    question: 'O sistema utiliza certificado digital ICP-Brasil para autenticação e assinatura de prontuários?',
    frameworks: ['SBIS_NGS2', 'ANVISA'],
    weight: 14,
    canAutomate: true,
    tutorial: `
### Implementação ICP-Brasil
1. **Aquisição:** Adquira certificados A1 (arquivo) ou A3 (token) para o corpo clínico.
2. **Integração:** Configure seu PEP (Prontuário Eletrônico) para exigir o token na assinatura de evoluções.
3. **Validação:** Verifique se o sistema valida a cadeia de certificação junto à ITI.
**Automação:** O Sentinela pode monitorar o uso e validade dos certificados.
    `,
    options: [
      { text: 'Apenas usuário e senha simples', value: 0, risk: 'Crítico', task: 'Implementar certificação digital ICP-Brasil (NGS2)' },
      { text: 'Certificado digital em conformidade', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'backup_continuity_health',
    category: 'Continuidade',
    categoryIcon: HardDrive,
    question: 'O backup garante a integridade e restauração testada em caso de desastre ou ransomware?',
    frameworks: ['ANS_518', 'SBIS_NGS2'],
    weight: 15,
    canAutomate: true,
    tutorial: `
### Configuração Backup 3-2-1
1. **Cópia Local:** Mantenha um NAS ou Servidor local para recuperação rápida.
2. **Cópia Nuvem:** Envie dados criptografados para nuvem (S3/Azure/Acronis).
3. **Imutabilidade:** Ative a função "Object Lock" para impedir que ransomwares apaguem o backup.
4. **Teste:** Realize um "Restore" de teste todo dia 05 do mês.
**Automação:** O Plano Armor configura isso automaticamente.
    `,
    options: [
      { text: 'Backup sem teste de restauração', value: 0, risk: 'Crítico', task: 'Configurar backup imutável com planos de contingência' },
      { text: 'Backup 3-2-1 com restauração validada', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'encryption_at_rest',
    category: 'Proteção Técnica',
    categoryIcon: Shield,
    question: 'Dados sensíveis de saúde estão criptografados em repouso e em trânsito?',
    frameworks: ['LGPD', 'SBIS_NGS2'],
    weight: 13,
    canAutomate: true,
    tutorial: `
### Criptografia Aplicada
1. **Em Trânsito:** Force HTTPS/TLS 1.2+ em todas as conexões web.
2. **Em Repouso (Servidor):** Ative o BitLocker (Windows) ou LUKS (Linux) nos discos.
3. **Banco de Dados:** Ative TDE (Transparent Data Encryption) no SQL Server/Postgres.
**Automação:** O Sentinela verifica se os discos estão encriptados.
    `,
    options: [
      { text: 'Dados trafegam em texto claro', value: 0, risk: 'Crítico', task: 'Ativar criptografia AES-256 e SSL/TLS 1.3' },
      { text: 'Criptografia ativa em todas as camadas', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'audit_logs_medical',
    category: 'Rastreabilidade',
    categoryIcon: Search,
    question: 'Existem trilhas de auditoria (logs) que registram quem acessou cada dado do paciente?',
    frameworks: ['SBIS_NGS2', 'ANVISA', 'LGPD'],
    weight: 12,
    canAutomate: true,
    tutorial: `
### Configuração de Logs
1. **Nível de Log:** Configure o sistema para registrar: Login, Logout, Visualização de Prontuário, Edição e Impressão.
2. **Proteção:** Os arquivos de log não podem ser editáveis (WORM - Write Once Read Many).
3. **Retenção:** Mantenha os logs por no mínimo 5 anos.
    `,
    options: [
      { text: 'Logs insuficientes ou editáveis', value: 0, risk: 'Alto', task: 'Implementar trilha imutável conforme NGS2 e RDC 63' },
      { text: 'Logs completos com controle de integridade', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'session_timeout_clinical',
    category: 'Acesso',
    categoryIcon: Clock,
    question: 'Há bloqueio automático de sessão em terminais clínicos após inatividade?',
    frameworks: ['SBIS_NGS2', 'ANVISA'],
    weight: 10,
    canAutomate: true,
    tutorial: `
### Bloqueio de Sessão
1. **GPO Windows:** Configure a política de "Protetor de Tela com Senha" para 5 ou 10 minutos.
2. **Software Médico:** Configure o timeout da aplicação para deslogar após 15 min ociosos.
3. **Cultura:** Treine médicos a usarem "Win + L" ao sair da sala.
    `,
    options: [
      { text: 'Sessões permanecem abertas', value: 0, risk: 'Médio', task: 'Configurar timeout de sessão (NGS2 02.01)' },
      { text: 'Bloqueio automático ativo', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'vendor_compliance_health',
    category: 'Jurídico',
    categoryIcon: FileText,
    question: 'Operadores externos (Cloud/SaaS) possuem contratos com cláusulas de integridade e sigilo?',
    frameworks: ['LGPD', 'ANVISA'],
    weight: 11,
    canAutomate: false,
    tutorial: `
### Gestão de Terceiros
1. **Inventário:** Liste todos os fornecedores (Lab, Software, Nuvem).
2. **Aditivo:** Envie um DPA (Data Processing Agreement) exigindo conformidade com a LGPD.
3. **Auditoria:** Peça evidências de segurança (ISO 27001 ou Relatório SOC2) anualmente.
    `,
    options: [
      { text: 'Contratos sem cláusulas de TI/Privacidade', value: 0, risk: 'Alto', task: 'Revisar contratos conforme RDC 63 Art. 23 e LGPD' },
      { text: 'Cláusulas de conformidade estabelecidas', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'asset_inventory_health',
    category: 'Governança TI',
    categoryIcon: Activity,
    question: 'Existe inventário atualizado de todos os dispositivos médicos e ativos de TI?',
    frameworks: ['ANS_518', 'ISO_27799'],
    weight: 9,
    canAutomate: true,
    tutorial: `
### Inventário de Ativos
1. **Varredura:** Use um software de Network Scanner para listar IPs ativos.
2. **Classificação:** Separe o que é TI (Computadores) do que é Engenharia Clínica (Tomógrafos, Ultrassom).
3. **Mapeamento:** Registre: MAC Address, IP, Responsável e Localização.
**Automação:** O Sentinela mapeia ativos conectados automaticamente.
    `,
    options: [
      { text: 'Sem inventário formal', value: 0, risk: 'Médio', task: 'Mapear ativos e classificar riscos clínicos' },
      { text: 'Inventário automatizado e atualizado', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'telemedicine_security',
    category: 'Telemedicina',
    categoryIcon: Wifi,
    question: 'A plataforma de telemedicina utiliza assinatura eletrônica e guarda segura de dados?',
    frameworks: ['SBIS_NGS2'],
    weight: 14,
    canAutomate: false,
    tutorial: `
### Segurança em Telemedicina
1. **Plataforma:** Utilize apenas ferramentas que atendam à resolução do CFM (evite WhatsApp para envio de laudos sensíveis).
2. **Consentimento:** Colete o termo de consentimento para teleatendimento antes da sessão.
3. **Gravação:** Se gravar, armazene com criptografia forte e acesso restrito.
    `,
    options: [
      { text: 'Uso de ferramentas não homologadas', value: 0, risk: 'Crítico', task: 'Adequar à Resolução CFM nº 2.314' },
      { text: 'Plataforma em conformidade com CFM/SBIS', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'rn623_digital_channels',
    category: 'ANS RN 623',
    categoryIcon: Globe,
    question: 'A clínica possui canais digitais seguros com rastreabilidade de solicitações dos beneficiários?',
    frameworks: ['ANS_518'],
    weight: 13,
    canAutomate: false,
    tutorial: `
### Canais Digitais — RN 623/2024
A Resolução Normativa 623/2024 da ANS está vigente desde **01/07/2025** e exige:
1. **Canal digital seguro:** Disponibilize ao menos um canal digital (app, portal ou e-mail dedicado) para recebimento de solicitações dos beneficiários.
2. **Protocolo único rastreável:** Cada solicitação deve gerar um número de protocolo único, enviado automaticamente ao beneficiário no ato do registro.
3. **Prazo de resposta:** Todas as solicitações devem ser respondidas em até **5 dias úteis**.
4. **Histórico:** Mantenha registro das interações por no mínimo 2 anos.
5. **Evidência:** Documente o fluxo de atendimento digital e treine a equipe para operar o sistema.
    `,
    options: [
      { text: 'Não possui sistema de protocolo digital rastreável', value: 0, risk: 'Alto', task: 'Implementar canal digital conforme RN 623/2024' },
      { text: 'Canal digital com protocolo único ativo e dentro do prazo', value: 1, risk: 'Baixo', task: null }
    ]
  },
  {
    id: 'dpo_encarregado',
    category: 'LGPD',
    categoryIcon: Lock,
    question: 'A clínica possui Encarregado de Dados (DPO) nomeado e canal de contato divulgado aos pacientes?',
    frameworks: ['LGPD'],
    weight: 11,
    canAutomate: false,
    tutorial: `
### Encarregado de Dados (DPO) — LGPD Art. 41
A Lei Geral de Proteção de Dados (Lei 13.709/2018), Art. 41, exige que controladores de dados pessoais sensíveis — como clínicas médicas — nomeiem formalmente um Encarregado de Dados.
1. **Nomeação formal:** Documente a nomeação por escrito (contrato, portaria interna ou ata de reunião).
2. **Publicação do contato:** Divulgue o nome e e-mail do DPO no site da clínica, na política de privacidade e em contratos com pacientes.
3. **Canal de atendimento:** Crie um e-mail dedicado (ex.: privacidade@clinica.com.br) para solicitações de titulares (acesso, correção, exclusão de dados).
4. **Função na saúde:** O DPO é o ponto de contato com a ANPD e deve orientar colaboradores sobre o tratamento de dados sensíveis de saúde.
5. **Relatório:** Mantenha registro das solicitações recebidas e das respostas enviadas.
    `,
    options: [
      { text: 'Sem DPO nomeado ou canal de contato divulgado', value: 0, risk: 'Alto', task: 'Nomear Encarregado de Dados conforme LGPD Art. 41' },
      { text: 'DPO nomeado com canal público e registros de solicitações', value: 1, risk: 'Baixo', task: null }
    ]
  }
];