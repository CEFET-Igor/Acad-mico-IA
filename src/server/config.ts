export interface AcademicProfile {
  institution: string;
  campus: string;
  course: string;
  level: string;
  semester: string;
}

export interface OfficialSource {
  id: string;
  title: string;
  url: string;
  type: "pdf" | "html";
  campus: string;
  course: string;
  level: string;
  semester?: string;
  updated_at: string;
}

export const APP_NAME = "Acadêmico IA — Assistente Inteligente de Orientação Acadêmica";
export const APP_VERSION = "1.0.0";
export const TIMEZONE_SP = "America/Sao_Paulo";

export function getSpDateParts(date: Date = new Date()): {
  year: number;
  month: number;
  day: number;
  isoDate: string;
  brDate: string;
  brDateTime: string;
} {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE_SP,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== "literal") {
      map[p.type] = p.value;
    }
  }

  const year = Number(map.year);
  const month = Number(map.month);
  const day = Number(map.day);
  const hour = map.hour === "24" ? "00" : map.hour;
  const isoDate = `${map.year}-${map.month}-${map.day}`;
  const brDate = `${map.day}/${map.month}/${map.year}`;
  const brDateTime = `${brDate} ${hour}:${map.minute}:${map.second}`;

  return { year, month, day, isoDate, brDate, brDateTime };
}

export const DEFAULT_PROFILE: AcademicProfile = {
  institution: "CEFET-MG",
  campus: "Nova Gameleira",
  course: "Engenharia Elétrica",
  level: "Graduação",
  semester: "2026/2",
};

export const PROFILE_OPTIONS = {
  institutions: ["CEFET-MG"],
  campuses: ["Nova Gameleira", "Nova Suíça", "Gameleira", "Outro Campus"],
  courses: [
    "Engenharia Elétrica",
    "Engenharia Mecânica",
    "Engenharia de Computação",
    "Outro Curso",
  ],
  levels: ["Graduação", "Ensino Técnico", "Pós-Graduação"],
  semesters: ["2026/1", "2026/2", "2027/1"],
};

export const OFFICIAL_SOURCES: OfficialSource[] = [
  {
    id: "ppc_2023",
    title: "PPC do Curso de Engenharia Elétrica — Campus Nova Gameleira (Currículo 2023)",
    url: "https://www.eng-eletrica.bh.cefetmg.br/wp-content/uploads/sites/191/2023/02/PPC_do_Curso_de_Engenharia_Eletrica-NG_-_Currculo_2023_-_Ajustes_Aprovao_CGRA-1.pdf",
    type: "pdf",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    updated_at: "Novembro/2022 (Implantação 2023)",
  },
  {
    id: "pex_eletrica",
    title: "Programa de Extensão da Engenharia Elétrica (PEX — PG024-2022)",
    url: "https://www.eng-eletrica.bh.cefetmg.br/wp-content/uploads/sites/191/2023/03/PEX_EngEletricaAprovado.pdf",
    type: "pdf",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    updated_at: "Vigência 31/12/2022 a 30/11/2027",
  },
  {
    id: "res_ceele_01_25",
    title: "Resolução CCEE/CEELE Nº 01/2025 — Equivalências Antigo PPC vs Novo PPC",
    url: "https://www.eng-eletrica.bh.cefetmg.br/wp-content/uploads/sites/191/2025/01/Res-CEELE-01_25.pdf",
    type: "pdf",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    updated_at: "17/01/2025",
  },
  {
    id: "tab_equiv_eletrica",
    title: "Tabela de Equivalência entre Currículos — Departamento de Engenharia Elétrica",
    url: "https://www.eng-eletrica.bh.cefetmg.br/wp-content/uploads/sites/191/2023/08/Tabela_equivalencia_eletrica.pdf",
    type: "pdf",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    updated_at: "Agosto/2023",
  },
  {
    id: "rel_equiv_mat",
    title: "Relatório de Equivalências — Área Matemática (CEPE 24/08 vs CGRAD 06/22)",
    url: "https://www.eng-eletrica.bh.cefetmg.br/wp-content/uploads/sites/191/2023/08/Relatorio_Equivalencias_Matematica.pdf",
    type: "pdf",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    updated_at: "Parecer 06/10/2022",
  },
  {
    id: "calendario_2026_2",
    title: "Deliberação CGRAD/CEPE Nº 25/2026 — Calendário Acadêmico BH 2026.2 (Graduação)",
    url: "https://www.dirgrad.cefetmg.br/wp-content/uploads/sites/81/2026/07/Deliberacao-CGRAD-25.2026-Calendario-BH_2026.02-1.pdf",
    type: "pdf",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    semester: "2026/2",
    updated_at: "13/07/2026",
  },
  {
    id: "tutorial_matricula",
    title: "Matrícula Online Alunos Veteranos da Graduação — Guia SIGAA (SIS-TI)",
    url: "https://www.sistemas.cefetmg.br/matricula-online-alunos-veteranos-da-graduacao/",
    type: "html",
    campus: "Todos",
    course: "Todos",
    level: "Graduação",
    updated_at: "Guia SIGAA",
  },
  {
    id: "novo_ppc_page",
    title: "Página Novo PPC — Matriz Curricular e Equivalências (Engenharia Elétrica)",
    url: "https://www.eng-eletrica.bh.cefetmg.br/novo-ppc/",
    type: "html",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    updated_at: "16/07/2026",
  },
  {
    id: "orientacoes_2026_2",
    title: "Orientações 2º/2026 — Coordenação de Engenharia Elétrica (Campus NG)",
    url: "https://www.eng-eletrica.bh.cefetmg.br/orientacoes-2o-2026/",
    type: "html",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    semester: "2026/2",
    updated_at: "04/08/2026",
  },
  {
    id: "pfc_tcc_page",
    title: "Projeto Final de Curso (PFC I e II / TCC) — Engenharia Elétrica (Campus NG)",
    url: "https://www.eng-eletrica.bh.cefetmg.br/tcc-2-2/",
    type: "html",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    semester: "2026/2",
    updated_at: "24/11/2026",
  },
  {
    id: "dispensa_page",
    title: "Requerimento: Dispensa de Disciplina — Engenharia Elétrica (Campus NG)",
    url: "https://www.eng-eletrica.bh.cefetmg.br/requerimento-para-alunos/dispensa-de-disciplinas/",
    type: "html",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    updated_at: "15/09/2026",
  },
  {
    id: "aproveitamento_page",
    title: "Requerimento: Aproveitamento de Estudos — Engenharia Elétrica (Campus NG)",
    url: "https://www.eng-eletrica.bh.cefetmg.br/requerimento-para-alunos/aproveitamento-de-estudos/",
    type: "html",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    updated_at: "07/10/2025",
  },
  {
    id: "normas_page",
    title: "Norma Acadêmica e Resoluções — Engenharia Elétrica (Campus NG)",
    url: "https://www.eng-eletrica.bh.cefetmg.br/norma-academica/",
    type: "html",
    campus: "Nova Gameleira",
    course: "Engenharia Elétrica",
    level: "Graduação",
    updated_at: "19/10/2026",
  },
];

export const ALLOWED_URLS = new Set(OFFICIAL_SOURCES.map((src) => src.url));
export const SOURCES_BY_ID: Record<string, OfficialSource> = Object.fromEntries(
  OFFICIAL_SOURCES.map((src) => [src.id, src])
);
