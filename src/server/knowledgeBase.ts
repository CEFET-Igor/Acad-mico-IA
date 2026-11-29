export interface OfficialProcedureChunk {
  chunk_id: string;
  topic: string;
  procedure_name: string;
  summary: string;
  source_id: string;
  keywords: string[];
  content: string;
  is_procedural: boolean;
  start_date: string | null;
  end_date: string | null;
  is_milestone: boolean;
  open_until_deadline: boolean;
  sector: string;
  email: string;
  platform_or_form: string;
  required_docs: string[];
  steps: string[];
  after_deadline: string;
  conflicts: string[];
  semester: string | null;
  level: string;
  campus: string;
  course: string;
}

export function buildOfficialKnowledgeBase(): OfficialProcedureChunk[] {
  return [
    {
      chunk_id: "matricula_fases_2026_2",
      topic: "matricula",
      procedure_name:
        "Matrícula Online de Veteranos (1ª Fase, 2ª Fase e Matrícula Extraordinária)",
      summary:
        "A matrícula em disciplinas dos cursos de graduação ocorre via SIGAA em etapas definidas no Calendário Acadêmico 2026.2 (Deliberação CGRAD/CEPE nº 25/2026) e detalhadas nas Orientações 2º/2026.",
      source_id: "orientacoes_2026_2",
      keywords: [
        "matricula",
        "matrícula",
        "veteranos",
        "sigaa",
        "1a fase",
        "2a fase",
        "extraordinaria",
        "vagas",
        "turmas",
        "disciplinas",
        "eletiva",
        "enad",
        "metodologia da pesquisa",
        "sociologia do trabalho",
        "fisica experimental",
        "flexibilizacao",
        "pre-requisito",
        "provavel formando",
      ],
      content:
        "Etapas de matrícula em 2026/2: " +
        "1ª Fase (via WEB no SIGAA): 23/07/2026 a 26/07/2026, resultado em 29/07/2026. " +
        "Visualiza turmas com reserva de vagas para o curso (ícone de folha com chave) e turmas extras/Física Experimental. " +
        "2ª Fase (via WEB no SIGAA): 30/07/2026 a 02/08/2026, resultado em 04/08/2026. " +
        "Vagas remanescentes preenchidas por rendimento global, sem prioridade de curso (inclui eletivas). " +
        "Atenção: na 2ª fase, remover uma turma matriculada na 1ª fase e confirmar faz o aluno perder a vaga. " +
        "Matrícula Extraordinária (via WEB no SIGAA): 17/08/2026 a 19/08/2026, por ordem de solicitação em vagas ociosas, sem exclusão de turmas. " +
        "Atenção Engenharia Elétrica 2026/2: " +
        "(a) Tópicos Especiais em Prática Profissional e Formação Diversificada é exclusiva para inscritos no ENADE 2026; " +
        "(b) Matrícula em TCC I/II (PFC I/II) NÃO deve ser feita no SIGAA; " +
        "(c) Sociologia do Trabalho (G00STRA0.01) para matriz nova/transição é equivalente a Introdução à Sociologia (2DG.024); " +
        "(d) Física Experimental II (2DB.013) da matriz antiga exige matrícula nos dois equivalentes: EOFM (G00FEOFM1.01) e MOFT (G00FEMOFT.01). " +
        "Provável formando pode solicitar Matrícula com Flexibilização de Pré-requisito no SIGAA (menu Ensino -> Matrícula On-Line) caso já tenha sido reprovado na disciplina pré-requisito com Nota Final >= 40 e frequência >= 75% (Res. CEPE-12/07 Art. 45).",
      is_procedural: true,
      start_date: "2026-07-23",
      end_date: "2026-08-19",
      is_milestone: false,
      open_until_deadline: false,
      sector:
        "Secretaria de Registro e Controle Acadêmico (SRCA) / Coordenação do Curso de Engenharia Elétrica",
      email: "engeletrica-ng@cefetmg.br",
      platform_or_form:
        "SIGAA — Portal do Discente (Ensino -> Matrícula On-Line)",
      required_docs: [
        "Acesso ao SIGAA (Identificação Única)",
        "Senha e número de RG (sem pontuação/espaços, incluindo letras M/G se houver) para confirmação no SIGAA",
      ],
      steps: [
        "Acessar o SIGAA -> Portal do Discente -> Ensino -> Matrícula On-Line.",
        "Na 1ª fase (23/07 a 26/07/2026), priorizar turmas com reserva de vagas (ícone de folha com chave).",
        "Verificar o padrão de horário (ex.: 35N34 = terça e quinta, noturno, 3º e 4º horários) e confirmar com senha/RG.",
        "Acompanhar o resultado em 29/07/2026; se necessário, participar da 2ª fase (30/07 a 02/08/2026, resultado em 04/08/2026).",
        "Se houver necessidade de inclusão/correção fora do processamento WEB, utilizar o Ajuste de Matrícula (05/08 e 06/08/2026).",
        "Para vagas ociosas remanescentes, utilizar a Matrícula Extraordinária via WEB (17/08 a 19/08/2026).",
      ],
      after_deadline:
        "Após o encerramento de todas as fases (19/08/2026), não há matrícula ordinária via SIGAA. Em casos excepcionais devidamente justificados, entre em contato com a Coordenação de Engenharia Elétrica (engeletrica-ng@cefetmg.br) ou aguarde o próximo semestre letivo.",
      conflicts: [
        "Na Engenharia Elétrica (Orientações 2º/2026), a matrícula em TCC I / TCC II (PFC I / PFC II) NÃO deve ser feita pelo SIGAA, seguindo rito próprio presencial e por formulário eletrônico.",
      ],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "ajuste_matricula_2026_2",
      topic: "ajuste_matricula",
      procedure_name: "Solicitação de Ajuste de Matrícula",
      summary:
        "Permite ao aluno veterano solicitar inclusões ou ajustes de matrícula diretamente à Coordenação do Curso após os resultados da 1ª e 2ª fases.",
      source_id: "orientacoes_2026_2",
      keywords: [
        "ajuste de matricula",
        "ajustes",
        "alterar turma",
        "incluir disciplina",
        "coordenacao",
        "formulario eletronico",
        "choque de horario",
      ],
      content:
        "A solicitação de ajuste de matrícula pelos alunos veteranos é feita diretamente à Coordenação do Curso nos dias 05/08/2026 e 06/08/2026 (até 23h59min), por meio de formulário eletrônico divulgado na página de Orientações 2º/2026. A Coordenação analisa e realiza os ajustes entre 07/08/2026 e 14/08/2026.",
      is_procedural: true,
      start_date: "2026-08-05",
      end_date: "2026-08-06",
      is_milestone: false,
      open_until_deadline: false,
      sector: "Coordenação do Curso de Engenharia Elétrica — Campus Nova Gameleira",
      email: "engeletrica-ng@cefetmg.br",
      platform_or_form:
        "Formulário eletrônico disponibilizado na página Orientações 2º/2026 (eng-eletrica.bh.cefetmg.br/orientacoes-2o-2026/)",
      required_docs: [
        "Dados de matrícula e identificação do estudante no formulário eletrônico",
        "Relação das disciplinas/turmas pretendidas e justificativa acadêmica",
      ],
      steps: [
        "Acessar a página Orientações 2º/2026 no portal da Engenharia Elétrica.",
        "Preencher e enviar o formulário eletrônico de Ajuste de Matrícula nos dias 05/08 ou 06/08/2026 até 23h59min.",
        "Aguardar a análise e efetivação pela Coordenação entre 07/08/2026 e 14/08/2026 e conferir no SIGAA.",
      ],
      after_deadline:
        "Caso o prazo de ajuste (06/08/2026) tenha terminado, o estudante ainda podia tentar vagas ociosas na Matrícula Extraordinária via WEB (17/08 a 19/08/2026). Encerrada também a Matrícula Extraordinária, somente em casos excepcionais junto à Coordenação (engeletrica-ng@cefetmg.br).",
      conflicts: [],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "trancamento_parcial_total_2026_2",
      topic: "trancamento",
      procedure_name:
        "Trancamento de Matrícula (Parcial em Disciplina ou Total do Semestre)",
      summary:
        "O trancamento parcial cancela a matrícula em uma ou mais disciplinas específicas via SIGAA; o trancamento total suspende todas as atividades do semestre mediante requerimento justificado à Coordenação do Curso.",
      source_id: "calendario_2026_2",
      keywords: [
        "trancamento",
        "trancar",
        "trancamento parcial",
        "trancamento total",
        "desistir de materia",
        "cancelar disciplina",
        "historico escolar parcial",
        "justificativa",
      ],
      content:
        "De acordo com a Deliberação CGRAD/CEPE nº 25/2026 (Calendário 2026.2): " +
        "1) Trancamento Parcial (em disciplina): data-limite 03/09/2026 (25º dia letivo), feito diretamente pelo aluno no SIGAA. " +
        "2) Trancamento Total de matrícula (exceto Estágio Supervisionado, TG, TCC e Projeto Final de Curso): data-limite 03/09/2026 (25º dia letivo), protocolado na Coordenação do Curso acompanhado de Histórico Escolar Parcial e justificativa. As Coordenações encaminham os pedidos analisados à CRA até 15/09/2026. " +
        "3) Trancamento específico de TG, TCC e PFC: data-limite 22/09/2026 (40º dia letivo). " +
        "4) Trancamento específico de Estágio Supervisionado Obrigatório: data-limite 21/10/2026 (64º dia letivo), por e-mail à Coordenação do Curso.",
      is_procedural: true,
      start_date: null,
      end_date: "2026-09-03",
      is_milestone: false,
      open_until_deadline: true,
      sector:
        "SIGAA (Parcial) / Coordenação de Curso e Coordenação de Registro Acadêmico — CRA (Total)",
      email: "engeletrica-ng@cefetmg.br",
      platform_or_form:
        "SIGAA (para trancamento parcial) / Requerimento à Coordenação do Curso (para trancamento total)",
      required_docs: [
        "Trancamento Parcial: não exige envio documental, é realizado diretamente no SIGAA.",
        "Trancamento Total: Requerimento de Trancamento Total + Histórico Escolar Parcial + Justificativa documentada.",
      ],
      steps: [
        "Identificar se o objetivo é trancar apenas disciplina(s) (Trancamento Parcial) ou todo o semestre (Trancamento Total).",
        "Se Parcial (disciplina regular): acessar o SIGAA até 03/09/2026 e efetuar o trancamento diretamente no sistema.",
        "Se Total: reunir Histórico Escolar Parcial e justificativa e encaminhar o pedido à Coordenação do Curso até 03/09/2026.",
        "Se for TG/TCC/PFC: o prazo limite específico vai até 22/09/2026; se for Estágio Supervisionado Obrigatório, até 21/10/2026 por e-mail à Coordenação.",
      ],
      after_deadline:
        "Após 03/09/2026 (ou 22/09 para PFC e 21/10 para Estágio), o trancamento ordinário está encerrado. Situações excepcionais supervenientes (ex.: motivos de saúde ou força maior previstos nas Normas Acadêmicas) devem ser consultadas formalmente junto à Coordenação do Curso (engeletrica-ng@cefetmg.br) e/ou CAA.",
      conflicts: [],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "dispensa_disciplina",
      topic: "dispensa",
      procedure_name:
        "Dispensa de Disciplina (Aproveitamento de Disciplinas Cursadas em Outra IES / Matriz)",
      summary:
        "Permite aproveitar estudos já realizados com aprovação em cursos de graduação reconhecidos pelo CNE (em outra instituição de ensino superior ou em matriz anterior), dispensando o estudante de cursar a disciplina equivalente.",
      source_id: "dispensa_page",
      keywords: [
        "dispensa",
        "dispensa de disciplina",
        "aproveitar materia",
        "outra faculdade",
        "outra instituicao",
        "ies",
        "transferencia",
        "plano de ensino",
        "ementa",
        "declaracao de autenticidade",
        "historico escolar",
        "caa",
        "secretaria-caa-ng",
      ],
      content:
        "Normas Acadêmicas (Res. CEPE 14/22): " +
        "Art. 91: A dispensa permite o aproveitamento de estudos feitos em cursos de graduação reconhecidos pelo CNE. " +
        "Art. 92: Disciplinas cursadas com aprovação em outra IES antes do ingresso no CEFET-MG podem ser aproveitadas até o limite de 2/3 da carga horária total do currículo pleno. " +
        "Art. 93: Disciplinas cursadas em outra IES após o ingresso no CEFET-MG (isolada, eletiva ou extracurricular) podem ser aproveitadas até o limite de 2 disciplinas, a critério do Colegiado. " +
        "Procedimento na Engenharia Elétrica NG: enviar e-mail para Coordenação de Assuntos Acadêmicos (CAA) em secretaria-caa-ng@cefetmg.br com o título 'Dispensa de Disciplina'. " +
        "Deve ser preenchido 1 requerimento para cada disciplina solicitada (ex.: 2 disciplinas = 2 requerimentos). " +
        "No Calendário 2026.2, o período de solicitação de dispensa para o próximo semestre letivo é de 03/09/2026 a 22/09/2026 (25º ao 40º dia letivo). " +
        "A alteração da matrícula do aluno beneficiado ocorre desde que não tenham transcorrido 25% do semestre letivo.",
      is_procedural: true,
      start_date: "2026-09-03",
      end_date: "2026-09-22",
      is_milestone: false,
      open_until_deadline: false,
      sector:
        "Coordenação de Assuntos Acadêmicos (CAA-NG) / Coordenação do Curso / Departamento / SRCA",
      email: "secretaria-caa-ng@cefetmg.br",
      platform_or_form:
        "E-mail para secretaria-caa-ng@cefetmg.br com formulário padronizado (formulario_CCEE-NG-DISPENSA-DISCIPLINA_v3.docx)",
      required_docs: [
        "I — Requerimento de dispensa em modelo próprio (1 requerimento por disciplina)",
        "II — Histórico Escolar autenticado da Instituição de Origem",
        "III — Histórico Escolar autenticado do Curso de Engenharia Elétrica do CEFET-MG",
        "IV — Cópia(s) autenticada(s) do(s) plano(s) de ensino da(s) disciplina(s) de origem",
        "V — Declaração de autenticidade dos documentos apresentados",
      ],
      steps: [
        "Verificar no Calendário Acadêmico o período oficial de dispensa de disciplinas (em 2026/2: 03/09/2026 a 22/09/2026).",
        "Baixar o Requerimento de Dispensa e a Declaração de Autenticidade na página Dispensa de Disciplina do curso.",
        "Preencher um formulário de requerimento distinto para cada disciplina cuja dispensa é solicitada.",
        "Reunir os históricos escolares autenticados (origem e CEFET-MG) e os planos de ensino autenticados.",
        "Enviar tudo por e-mail para secretaria-caa-ng@cefetmg.br com o assunto 'Dispensa de Disciplina'.",
        "Acompanhar a tramitação (CAA -> Coordenação -> Chefia de Departamento -> Professor -> Homologação -> SRCA/CRCA).",
      ],
      after_deadline:
        "O pedido de dispensa de disciplinas para 2026/2 (visando o próximo semestre letivo) encerrou-se em 22/09/2026. Caso o prazo tenha terminado, você deverá aguardar a janela oficial de Dispensa de Disciplinas do próximo calendário letivo ou consultar a CAA (secretaria-caa-ng@cefetmg.br) / Coordenação (engeletrica-ng@cefetmg.br) em caso de ingressante em situação específica.",
      conflicts: [],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "aproveitamento_estudos",
      topic: "aproveitamento_estudos",
      procedure_name:
        "Aproveitamento de Estudos (Abreviação de Curso via Avaliação de Conhecimento)",
      summary:
        "Permite abreviar a duração do curso mediante avaliação específica aplicada por banca examinadora, comprovando domínio prévio de determinada disciplina (não confundir com Dispensa de Disciplina cursada em outra IES).",
      source_id: "aproveitamento_page",
      keywords: [
        "aproveitamento de estudos",
        "prova de aproveitamento",
        "banca examinadora",
        "memorial descritivo",
        "abreviar curso",
        "resolucao 02/2025",
        "extraordinario saber",
      ],
      content:
        "Normas Acadêmicas (Res. CEPE 14/22): " +
        "Art. 98: É facultado aos alunos da graduação abreviar a duração do curso por aproveitamento de estudos mediante avaliação específica aplicada por banca examinadora. " +
        "Art. 100: Limite de 1 tentativa por disciplina, máximo de 6 disciplinas até a conclusão do curso. " +
        "Art. 102: Requisitos: I — estar regularmente matriculado; II — requerer no prazo do Calendário Escolar; III — não estar nem ter sido matriculado na disciplina objeto da avaliação (salvo ingressantes no semestre inicial ou caso excepcional de provável formando deliberado pelo Colegiado). " +
        "Procedimento: enviar requerimento acompanhado do Memorial Descritivo (conforme Resolução CEELE/CCEE nº 02/2025, de 30/01/2025) para secretaria-caa-ng@cefetmg.br com o título 'Aproveitamento de Estudos'. " +
        "Prazos 2026.2: envio pelo aluno de 27/08 a 02/09/2026; divulgação dos deferimentos até 19/09/2026; divulgação de banca/cronograma pelos Departamentos até 26/09/2026; avaliações até 14/10/2026; resultados até 26/10/2026; envio à CRA até 11/11/2026.",
      is_procedural: true,
      start_date: "2026-08-27",
      end_date: "2026-09-02",
      is_milestone: false,
      open_until_deadline: false,
      sector:
        "Coordenação de Assuntos Acadêmicos (CAA-NG) / Coordenação de Curso / Departamentos",
      email: "secretaria-caa-ng@cefetmg.br",
      platform_or_form:
        "E-mail para secretaria-caa-ng@cefetmg.br com título 'Aproveitamento de Estudos'",
      required_docs: [
        "Requerimento de Aproveitamento de Estudos",
        "Memorial Descritivo elaborado conforme a Resolução CCEE/CEELE nº 02/2025 (30/01/2025)",
      ],
      steps: [
        "Confirmar se atende aos requisitos do Art. 102 (não ter cursado nem estar matriculado na disciplina, salvo exceções regulamentares).",
        "Redigir o Memorial Descritivo seguindo os critérios da Resolução CEELE nº 02/2025.",
        "Enviar o requerimento e o memorial para secretaria-caa-ng@cefetmg.br com assunto 'Aproveitamento de Estudos' entre 27/08 e 02/09/2026.",
        "Aguardar deferimento (até 19/09) e divulgação da banca e cronograma pelo Departamento (até 26/09) para realizar a prova até 14/10/2026.",
      ],
      after_deadline:
        "Como o período de requerimento em 2026/2 (27/08 a 02/09/2026) já foi encerrado, a solicitação só poderá ser feita na próxima abertura prevista no calendário acadêmico do semestre seguinte.",
      conflicts: [],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "atividades_complementares",
      topic: "atividades_complementares",
      procedure_name: "Atividades Complementares (Cadastro e Integralização)",
      summary:
        "Atividades diversificadas não disciplinares (iniciação científica, monitoria, eventos, palestras, visitas técnicas, estágio não obrigatório, representação discente etc.) exigidas para integralização curricular.",
      source_id: "calendario_2026_2",
      keywords: [
        "atividades complementares",
        "ac",
        "horas complementares",
        "180",
        "150",
        "certificado",
        "monitoria",
        "iniciacao cientifica",
        "palestra",
        "estagio nao obrigatorio",
      ],
      content:
        "No PPC 2023 de Engenharia Elétrica (Quadro 130), são exigidas 150 horas (180 horas-aula) em Atividades Complementares (4,15% do curso). " +
        "Regulamento Geral: Resolução CGRAD nº 05/2023 (de 14/11/2023). " +
        "No Calendário Acadêmico 2026.2: " +
        "- Data-limite para alunos solicitarem emissão de Certificado de Estágio Não Obrigatório para validação como Atividade Complementar: 15/09/2026 (emissão pela Coord. de Desenvolvimento de Carreiras até 29/09/2026). " +
        "- Período para os alunos cadastrarem no Sistema Acadêmico (SIGAA) as Atividades Complementares: 06/10/2026 a 22/10/2026 (52º ao 65º dia letivo). " +
        "- Período para as Coordenações de Curso analisarem e divulgarem o resultado no Sistema Acadêmico: 23/10/2026 a 23/11/2026.",
      is_procedural: true,
      start_date: "2026-10-06",
      end_date: "2026-10-22",
      is_milestone: false,
      open_until_deadline: false,
      sector:
        "Coordenação do Curso de Engenharia Elétrica / Coordenador de Atividades Complementares",
      email: "engeletrica-ng@cefetmg.br",
      platform_or_form: "Sistema Acadêmico (SIGAA)",
      required_docs: [
        "Certificados ou declarações comprobatórias das atividades (palestras, visitas técnicas, IC, monitoria, etc.)",
        "Para estágio não obrigatório: Certificado expedido pela Coordenação de Desenvolvimento de Carreiras (CDCA)",
      ],
      steps: [
        "Reunir comprovantes e certificados conforme os grupos previstos na Resolução CGRAD nº 05/2023.",
        "Se for validar estágio não obrigatório, solicitar primeiro o certificado à CDCA até o prazo do calendário (15/09/2026).",
        "Acessar o SIGAA dentro da janela oficial (06/10/2026 a 22/10/2026) e cadastrar as atividades com anexos.",
        "Acompanhar a análise e o resultado divulgado pela Coordenação no SIGAA entre 23/10 e 23/11/2026.",
      ],
      after_deadline:
        "O período de cadastro de Atividades Complementares de 2026/2 (06/10 a 22/10/2026) já se encerrou. Novos certificados deverão ser cadastrados na janela oficial do próximo semestre letivo; caso seja provável formando com pendência urgente de integralização, procure imediatamente a Coordenação (engeletrica-ng@cefetmg.br).",
      conflicts: [],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "extensao_pex_aex",
      topic: "extensao",
      procedure_name: "Atividades de Extensão Curricularizadas (PEX / AEX)",
      summary:
        "Componente obrigatório da matriz curricular do PPC 2023 correspondente a 10% da carga horária total do curso (362,5 horas / 435 horas-aula), articulado pelo PEX da Engenharia Elétrica.",
      source_id: "pex_eletrica",
      keywords: [
        "extensao",
        "aex",
        "pex",
        "435",
        "curricularizacao da extensao",
        "programa de extensao",
        "coppoli",
        "relatorio final",
        "horas de extensao",
      ],
      content:
        "Regulamentado pelas Resoluções CEPE nº 03/2022 e 04/2022 e CNE/CES nº 07/2018. " +
        "O PPC 2023 de Engenharia Elétrica exige 362,5 horas (435 horas-aula) em Integração das Ações de Extensão. " +
        "O Programa de Extensão do Curso (PEX código PG024-2022, vigência 31/12/2022 a 30/11/2027) tem como responsável o Prof. Eduardo Henrique da Rocha Coppoli (coppoli@cefetmg.br). " +
        "No Calendário 2026.2: " +
        "- Início de execução da AEX proposta no semestre anterior: 05/08/2026. " +
        "- Data-limite para submissão de proposta de AEX para o próximo semestre (docentes/coord.): 30/11/2026. " +
        "- Data-limite para finalização da AEX do semestre atual: 16/12/2026 (alunos integrantes devem cadastrar relatório final no módulo Extensão do SIGAA).",
      is_procedural: true,
      start_date: "2026-08-05",
      end_date: "2026-12-16",
      is_milestone: false,
      open_until_deadline: false,
      sector: "Coordenação do PEX / Departamento de Engenharia Elétrica (DEE) / DEDC",
      email: "coppoli@cefetmg.br (Coordenação do PEX) / engeletrica-ng@cefetmg.br",
      platform_or_form: "SIGAA — Módulo Extensão",
      required_docs: [
        "Inscrição na AEX via SIGAA e cumprimento do plano de trabalho",
        "Relatório final de atividades cadastrado pelo discente no módulo Extensão do SIGAA ao término da AEX",
      ],
      steps: [
        "Verificar as AEXs aprovadas e divulgadas pelos coordenadores antes/no início do semestre.",
        "Inscrever-se na ação vinculada ao PEX no SIGAA e executar o plano de trabalho.",
        "Ao término (até 16/12/2026 em 2026/2), cadastrar o relatório final de atividades no módulo Extensão do SIGAA para validação do coordenador da AEX.",
      ],
      after_deadline:
        "Se perder o prazo de encerramento/relatório no semestre, contate o coordenador da AEX específica ou o coordenador do PEX (coppoli@cefetmg.br) para verificar a situação do registro.",
      conflicts: [],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "pfc_tcc_matricula_cronograma",
      topic: "conclusao_pfc",
      procedure_name:
        "Projeto Final de Curso (PFC I e PFC II / TCC) — Matrícula, Cronograma, Defesa e Depósito",
      summary:
        "Componente curricular obrigatório de conclusão de curso em Engenharia Elétrica, realizado individualmente ou em grupo de até 3 alunos (em PFC I) com autorização do Colegiado, sob normas próprias da página de PFC.",
      source_id: "pfc_tcc_page",
      keywords: [
        "pfc",
        "pfc 1",
        "pfc 2",
        "pfc i",
        "pfc ii",
        "tcc",
        "projeto final",
        "defesa",
        "banca",
        "repositorio institucional",
        "ata de defesa",
        "gov.br",
        "assinador",
        "conclusao",
        "formatura",
        "monografia",
        "artigo",
      ],
      content:
        "Professores responsáveis pela atividade de PFC I e II: Rosilene Dias e Sandro Trindade. " +
        "MATRÍCULA EM 2026/2: NÃO deve ser feita pelo SIGAA (quem se matriculou no SIGAA deve cancelar). " +
        "É obrigatória a participação na reunião de apresentação (11/08/2026, 7h30, Auditório do Prédio 19). " +
        "A ficha de inscrição (PFC I ou II) deve ser preenchida no Adobe Acrobat Reader (sem salvar como imagem), assinada via GOV.br (https://assinador.iti.br), validada em https://validar.iti.gov.br, salva como PFC_X_NomeAluno_FichaAssinada e enviada pelo formulário eletrônico até 14/08/2026 (23h59). " +
        "CRONOGRAMA PFC I (2026/2): 11/08 reunião; 14/08 ficha (10%); 05/09 1º Relatório de Reuniões (5%); 12/09 Proposta até 5 pág. ABNT (40%); 21/10 Pôster via SIGAA (10%); 22/10 Seminário (10%); 14/11 2º Relatório de Reuniões (5%); 28/11 Projeto PFC 1 (20%); 05/12 Barema assinado. " +
        "CRONOGRAMA PFC II (2026/2): 11/08 reunião; 14/08 ficha; 04/09 Atualização e Planejamento (5%); 05 a 30/10 Marcação de defesa pelo orientador e Formulário de acompanhamento; 21/10 Pôster (5%); 22/10 Seminário (15%); 30/10 Autoavaliação do estudante (5%); 07/12/2026 Prazo máximo para defesa (40%); 16/12/2026 Data máxima para entrega do texto final corrigido e depósito no Repositório Institucional (30%). " +
        "Formato do texto final (PFC I e II): Artigo Científico (Manual de Normalização CEFET-MG), mínimo 12 e máximo 20 páginas. " +
        "Assinatura da ata de defesa ocorre via SIPAC (inclusive membros externos); demais documentos e anexos compactados via SIGAA.",
      is_procedural: true,
      start_date: "2026-08-11",
      end_date: "2026-12-16",
      is_milestone: false,
      open_until_deadline: false,
      sector:
        "Coordenação de Engenharia Elétrica / Coordenação da Atividade de PFC (Profs. Rosilene Dias e Sandro Trindade) / Biblioteca (BU)",
      email: "engeletrica-ng@cefetmg.br",
      platform_or_form:
        "Formulário eletrônico (inscrição), SIGAA (entregas/turma virtual), GOV.br Assinador (assinador.iti.br), SIPAC (ata de defesa), RI-CEFETMG",
      required_docs: [
        "Formulário de inscrição PFC I ou PFC II assinado via GOV.br e validado no validar.iti.gov.br",
        "Formulário de marcação de defesa (preenchido pelo orientador, entre 05 e 30/10)",
        "Texto final em formato Artigo Científico (12 a 20 páginas) com elementos obrigatórios (título PT/EN, afiliação, resumo, palavras-chave/keywords, introdução/desenvolvimento/conclusão, referências)",
        "Ata de defesa assinada via SIPAC + Parecer do orientador e Termo de autorização de depósito",
      ],
      steps: [
        "Para iniciar: participar da reunião obrigatória no início do semestre (11/08/2026) e enviar a ficha assinada via GOV.br pelo formulário até 14/08/2026 (sem matricular no SIGAA).",
        "Cumprir todas as entregas de acompanhamento no SIGAA (pôster, seminário, relatórios/autoavaliação — faltas são computadas por entrega).",
        "Em PFC II, garantir que o orientador preencha o formulário de marcação de defesa (05 a 30/10) e informe à Coordenação de PFC II com no mínimo 24h de antecedência para publicação do convite.",
        "Realizar a defesa até 07/12/2026 e providenciar assinatura da ata pelo SIPAC.",
        "Entregar o texto final corrigido, anexos compactados via SIGAA e concluir o depósito no Repositório Institucional até 16/12/2026.",
      ],
      after_deadline:
        "Se perdeu o prazo de inscrição (14/08/2026), aguarde o próximo semestre letivo. Se estiver em PFC II e perder os prazos de entrega/defesa (07/12) ou depósito pós-defesa (16/12), contate imediatamente o orientador e a Coordenação da Atividade de PFC / Coordenação de Curso (engeletrica-ng@cefetmg.br).",
      conflicts: [
        "Divergência normativa identificada entre páginas oficiais do curso para depósito pós-defesa no Repositório Institucional: a página 'Norma Acadêmica e Resoluções' (atualizada em 19/10/2026) referencia a PORTARIA BU – 03/25 (de 23/12/2025), enquanto a página 'Projeto Final de Curso (PFC)' (atualizada em 24/11/2026) cita a PORTARIA NORMATIVA BU/GDG/CEFET-MG Nº 6 (de 17/09/2026). Recomenda-se confirmar diretamente na página da Biblioteca/PFC qual versão do termo de depósito deve ser anexada.",
      ],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "colacao_grau_conclusao",
      topic: "colacao_grau",
      procedure_name:
        "Requerimento de Colação de Grau e Exames Especiais (Conclusão de Curso)",
      summary:
        "Procedimentos finais do semestre letivo para alunos concluintes: requerimento de Colação de Grau à SRCA e realização de Exames Especiais.",
      source_id: "calendario_2026_2",
      keywords: [
        "colacao de grau",
        "colação de grau",
        "formatura",
        "diploma",
        "concluinte",
        "formar",
        "srca",
        "exames especiais",
        "termino do semestre",
        "conclusao",
      ],
      content:
        "Conforme a Deliberação CGRAD/CEPE nº 25/2026 (Calendário Acadêmico 2026.2): " +
        "- Início do período de solenidades de colação de grau regular (referente ao ciclo anterior): 14/08/2026. " +
        "- Término do semestre letivo 2026/2 (100º dia letivo): 07/12/2026. " +
        "- Data-limite para alunos concluintes no semestre atual requererem Colação de Grau à Secretaria de Registro e Controle Acadêmico (SRCA): 07/12/2026. " +
        "- Período de realização dos Exames Especiais: 10/12/2026 a 16/12/2026. " +
        "- Data-limite para entrega dos diários de classe pelos docentes: 23/12/2026. " +
        "Para integralizar Engenharia Elétrica (PPC 2023), o estudante deve cumprir 3.612,5 horas (4.335 horas-aula): 3.135 ha obrigatórias, 300 ha optativas/eletivas (mínimo 180 ha optativas e máximo 120 ha eletivas), 180 ha Atividades Complementares, 435 ha Extensão, 15 ha Atividade de Estágio + 240 ha Estágio Obrigatório, 30 ha PFC I e II, além da regularidade no ENADE quando inscrito.",
      is_procedural: true,
      start_date: null,
      end_date: "2026-12-07",
      is_milestone: false,
      open_until_deadline: true,
      sector: "Secretaria de Registro e Controle Acadêmico (SRCA) / Coordenação de Curso",
      email: "engeletrica-ng@cefetmg.br",
      platform_or_form:
        "Requerimento à SRCA (Secretaria de Registro e Controle Acadêmico) / SIGAA",
      required_docs: [
        "Requerimento de Colação de Grau direcionado à SRCA",
        "Integralização de todas as disciplinas obrigatórias, optativas/eletivas, Estágio, AC, AEX, PFC I/II e regularidade no ENADE (se aplicável)",
      ],
      steps: [
        "Conferir no histórico do SIGAA se toda a carga horária do PPC está integralizada ou em curso no último semestre.",
        "Protocolar o requerimento de Colação de Grau junto à SRCA até 07/12/2026.",
        "Caso tenha exame especial em alguma disciplina, realizar entre 10/12/2026 e 16/12/2026.",
        "Concluir o depósito do PFC II no repositório até 16/12/2026 (se aplicável) e aguardar entrega dos diários (até 23/12/2026).",
      ],
      after_deadline:
        "Caso perca a data-limite de requerimento à SRCA (07/12/2026), procure imediatamente a SRCA e a Coordenação do Curso (engeletrica-ng@cefetmg.br) para verificar possibilidade de colação extemporânea ou inclusão na solenidade seguinte.",
      conflicts: [],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "estagio_supervisionado",
      topic: "estagio",
      procedure_name:
        "Estágio Curricular Supervisionado (Obrigatório e Não Obrigatório)",
      summary:
        "Atividade prática profissional obrigatória (200 h / 240 ha de estágio + 12,5 h / 15 ha de Atividade de Estágio) ou não obrigatória, gerenciada junto à Coordenação de Curso e Coordenação de Desenvolvimento de Carreiras (CDCA).",
      source_id: "calendario_2026_2",
      keywords: [
        "estagio",
        "estágio",
        "estagio obrigatorio",
        "estagio nao obrigatorio",
        "cdca",
        "validacao de estagio",
        "seminario de estagio",
        "carreiras",
      ],
      content:
        "Regulamentado pelas Resoluções CGRAD nº 14/2025 (17/10/2025), CEELE nº 08/2026 (30/07/2026) e CEELE 01/16. " +
        "Prazos do Estágio em 2026.2 (Deliberação CGRAD 25/2026): " +
        "- Divulgação do Calendário de Estágio Supervisionado Obrigatório pela CDCA e envio de validação de estágios não obrigatórios anteriores como obrigatório: 05/08 a 12/08/2026. " +
        "- Solicitação de Certificado de Estágio Não Obrigatório para Atividade Complementar: até 15/09/2026 (expedição pela CDCA até 29/09/2026). " +
        "- Trancamento de matrícula na disciplina Estágio Supervisionado Obrigatório: até 21/10/2026 (por e-mail à Coordenação). " +
        "- Divulgação do cronograma do Seminário de Apresentações de Estágios: até 06/11/2026. " +
        "- Data-limite para alunos solicitarem reconhecimento e validação do estágio supervisionado obrigatório no semestre atual: 23/11/2026. " +
        "- Resultado pela CDCA: até 30/11/2026; Consolidação no Sistema Acadêmico: até 16/12/2026.",
      is_procedural: true,
      start_date: "2026-08-05",
      end_date: "2026-11-23",
      is_milestone: false,
      open_until_deadline: false,
      sector: "Coordenação de Desenvolvimento de Carreiras (CDCA) / Coordenação de Curso",
      email: "engeletrica-ng@cefetmg.br",
      platform_or_form:
        "Sistema Acadêmico / E-mail da Coordenação (para trancamento) / CDCA",
      required_docs: [
        "Documentação de termo de compromisso, relatórios e comprovação exigidos pela CDCA e pela Resolução CEELE nº 08/2026",
      ],
      steps: [
        "Observar o Calendário de Estágio divulgado pela CDCA na 1ª semana letiva.",
        "Para validar estágio obrigatório no semestre 2026/2, protocolar o pedido de reconhecimento até 23/11/2026.",
        "Acompanhar resultado em 30/11/2026 e consolidação no SIGAA até 16/12/2026.",
      ],
      after_deadline:
        "Após 23/11/2026 (validação de estágio obrigatório no semestre atual), o reconhecimento ficará para o próximo semestre letivo.",
      conflicts: [],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "ppc_estrutura_e_ia",
      topic: "ppc_curriculo",
      procedure_name:
        "Estrutura Curricular do Curso de Engenharia Elétrica (PPC 2023) — Carga Horária e Disciplinas",
      summary:
        "Informações sobre o Projeto Pedagógico do Curso (PPC 2023), carga horária total, 8 eixos de conteúdo, duração do curso e disciplinas como Introdução à Inteligência Artificial.",
      source_id: "ppc_2023",
      keywords: [
        "ppc",
        "curriculo",
        "grade",
        "carga horaria",
        "inteligencia artificial",
        "eixos",
        "duracao",
        "semestres",
        "optativas",
        "eletivas",
        "frequencia",
        "nota",
        "reprovacao",
        "criterios",
        "4335",
        "3612",
        "ementa",
      ],
      content:
        "Ficha de Identificação do Curso (PPC 2023, Campus Nova Gameleira, código e-MEC 14596): " +
        "Bacharelado em Engenharia Elétrica, modalidade presencial, turno integral (matutino/vespertino; 9º e 10º períodos recomendados à noite para estágio). " +
        "Duração prevista: 10 semestres; máxima: 15 semestres. " +
        "Carga horária total: 3.612,5 horas (4.335 horas-aula): " +
        "- Disciplinas obrigatórias: 2.612,5 h (3.135 ha — 72,32%); " +
        "- Optativas e eletivas: 250 h (300 ha — 6,92%, sendo mínimo 180 ha optativas e máximo 120 ha / até 2 disciplinas eletivas); " +
        "- Atividades Complementares: 150 h (180 ha — 4,15%); " +
        "- Extensão (AEX): 362,5 h (435 ha — 10,03%); " +
        "- PFC I: 12,5 h (15 ha); PFC II: 12,5 h (15 ha); Atividade de Estágio: 12,5 h (15 ha); Estágio Obrigatório: 200 h (240 ha). " +
        "Critério de frequência mínima (Normas Acadêmicas): 75% da carga horária em cada conteúdo; notas de 0 a 100. " +
        "Disciplina 'Introdução à Inteligência Artificial' (06/3): 6º período, Eixo Computação Aplicada, 30 ha (25 h), obrigatória; pré-requisitos: PCII (03/3) e Laboratório de PCII (04/3); ementa: Fundamentos de IA, Redes Neurais Artificiais, Redes RBF, Sistemas Nebulosos (Fuzzy), Algoritmos Genéticos e aplicações em engenharia.",
      is_procedural: false,
      start_date: null,
      end_date: null,
      is_milestone: false,
      open_until_deadline: false,
      sector: "Núcleo Docente Estruturante (NDE) / Colegiado / Coordenação de Engenharia Elétrica",
      email: "engeletrica-ng@cefetmg.br",
      platform_or_form: "",
      required_docs: [],
      steps: [],
      after_deadline: "",
      conflicts: [],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "equivalencias_curriculares",
      topic: "equivalencias",
      procedure_name:
        "Tabelas de Equivalência entre Antigo PPC (2007) e Novo PPC (2023) / Matemática",
      summary:
        "Regras oficiais de equivalência de disciplinas para transição curricular ou dispensa entre o currículo antigo (2007 / CEPE 24/08) e o currículo atual (2023 / CGRAD 06/22).",
      source_id: "res_ceele_01_25",
      keywords: [
        "equivalencia",
        "equivalência",
        "antigo ppc",
        "novo ppc",
        "migracao",
        "calculo",
        "circuitos eletricos",
        "controle de sistemas",
        "eletromagnetismo",
        "maquinas eletricas",
        "matematica",
        "resolucao 01/2025",
        "ceele 01/25",
      ],
      content:
        "1) Resolução CCEE/CEELE nº 01/2025 (17/01/2025) — Engenharia Elétrica: " +
        "Estabelece equivalências para dispensa do novo PPC a partir do antigo (Tabela 1): " +
        "Análise de Redes Elétricas <- Eletrotécnica I + SEP; " +
        "Controle de Sistemas Dinâmicos* <- Controle de Processos (*retificação de equivalência anterior); " +
        "Eletrônica de Potência <- Eletrônica de Potência (Optativa); " +
        "Equipamentos Elétricos <- Equipamentos Elétricos (Optativa); " +
        "Fundamentos de Máquinas Elétricas <- Conversão de Energia; " +
        "Instalações Elétricas <- Instalações Elétricas + Lab. de Instalações Elétricas; " +
        "Produção e Transporte de Energia <- Eletrotécnica + SEP; " +
        "Teoria de Comunicações <- Transmissão e Recepção de Sinais; " +
        "PFC 1 <-> TCC I; PFC 2 <-> TCC II (Tabela 2023). " +
        "Tabela 2 (para antigo PPC a partir do novo): " +
        "Circuitos Elétricos I <- Análise de Circuitos CC + CA + Polifásicos; " +
        "Circuitos Elétricos II <- Análise de Circuitos CA + Transitórios; " +
        "Eletromagnetismo <- Teoria Eletromagnética Estática/Quase-Estática + Eletrodinâmica; " +
        "Sinais e Sistemas (dispensa no novo) <- Sistemas Controlados por Computador + Optativa de Proc. de Sinais. " +
        "2) Matemática (Relatório DIRGRAD 165/2022, CEPE 24/08 vs CGRAD 06/22): " +
        "Cálculo com Funções de 1 Variável Real <- Cálculo I; " +
        "Integração e Séries <- Cálculo I + Cálculo 2b OU Cálculo I + Cálculo IV; " +
        "Cálculo Várias Variáveis I <- GAAL/Geometria Analítica + Cálculo 2b (ou Cálculo II); " +
        "Cálculo Várias Variáveis II <- Cálculo II; " +
        "EDO <- Cálculo III; EDP <- Cálculo IV. " +
        "Para ingressantes anteriores a 2023-1 com Cálculo I: permitida quebra de pré-requisito de Integração e Séries para cursar EDO e Estatística (vedada para EDP).",
      is_procedural: false,
      start_date: null,
      end_date: null,
      is_milestone: false,
      open_until_deadline: false,
      sector: "Colegiado do Curso de Engenharia Elétrica / Departamento de Matemática (DM)",
      email: "engeletrica-ng@cefetmg.br",
      platform_or_form: "",
      required_docs: [],
      steps: [],
      after_deadline: "",
      conflicts: [
        "A Resolução CCEE nº 01/2025 (17/01/2025) retificou pontos da Tabela de Equivalência de agosto/2023 (por exemplo, ajustando a equivalência de Controle de Sistemas Dinâmicos exclusivamente para Controle de Processos, com asterisco de retificação, e especificando equivalências compostas como Eletrotécnica I + SEP).",
      ],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
    {
      chunk_id: "normas_resolucoes_vigentes",
      topic: "normas",
      procedure_name:
        "Normas Acadêmicas e Resoluções Aplicáveis à Graduação e Engenharia Elétrica",
      summary:
        "Conjunto de resoluções institucionais (CEPE, CGRAD) e do Colegiado de Curso (CEELE) que regem a graduação.",
      source_id: "normas_page",
      keywords: [
        "norma academica",
        "resolucao",
        "cepe 14/22",
        "ceele",
        "cgrad",
        "vagas remanescentes",
        "mobilidade",
        "monitoria",
        "portaria bu",
      ],
      content:
        "Principais normas listadas na página oficial do curso (atualizada em 19/10/2026): " +
        "- Resolução CEPE 14/22 (11/08/2022): Consolida as Normas Acadêmicas dos Cursos de Graduação do CEFET-MG. " +
        "- Resolução CEELE nº 9/2026 (10/10/2025): Critérios de seleção para vagas remanescentes (Reopção, Transferência Externa, Obtenção de Novo Título). " +
        "- Resolução CEELE nº 8/2026 (30/07/2026): Altera critérios de estágio curricular obrigatório e não obrigatório na Eng. Elétrica. " +
        "- Resolução CEELE nº 3/2025 (04/08/2025): Diretrizes e procedimentos do Projeto Final de Curso (PFC). " +
        "- Resolução CEELE nº 2/2025 (30/01/2025): Procedimentos de Aproveitamento de Estudos e Memorial Descritivo. " +
        "- Resolução CGRAD 14/25 (17/10/2025): Regulamento Geral de Estágios. " +
        "- Resolução CGRAD 05/23 (14/11/2023): Regulamento Geral de Atividades Complementares. " +
        "- Resolução CGRAD 16/22 (10/10/2022): Regulamento de TCC I e II. " +
        "- Resolução CEPE 08/23 (09/10/2023): Migração de Matriz Curricular. " +
        "- Portaria BU 03/25 (23/12/2025) vs Portaria Normativa BU/GDG/CEFET-MG nº 6 (17/09/2026) na página de PFC: depósito no Repositório Institucional.",
      is_procedural: false,
      start_date: null,
      end_date: null,
      is_milestone: false,
      open_until_deadline: false,
      sector: "Colegiado de Engenharia Elétrica / DIRGRAD / CEPE / CGRAD",
      email: "engeletrica-ng@cefetmg.br",
      platform_or_form: "",
      required_docs: [],
      steps: [],
      after_deadline: "",
      conflicts: [
        "A página de Normas Acadêmicas menciona a Portaria BU – 03/25 (23/12/2025) para depósito de TCC no Repositório Institucional, enquanto a página de PFC referencia a Portaria Normativa BU/GDG/CEFET-MG nº 6 (17/09/2026).",
      ],
      semester: "2026/2",
      level: "Graduação",
      campus: "Nova Gameleira",
      course: "Engenharia Elétrica",
    },
  ];
}
