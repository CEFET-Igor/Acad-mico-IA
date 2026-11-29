import * as cheerio from "cheerio";
import { extractText } from "unpdf";
import {
  ALLOWED_URLS,
  type AcademicProfile,
  SOURCES_BY_ID,
  TIMEZONE_SP,
  getSpDateParts,
} from "./config.ts";

export type EventStatus =
  | "Futuro"
  | "Em andamento"
  | "Encerrado"
  | "Data não confirmada";

export interface CalendarEvent {
  id: string;
  name: string;
  category: string;
  start_date: string | null; // ISO YYYY-MM-DD
  end_date: string | null; // ISO YYYY-MM-DD
  is_milestone: boolean;
  open_until_deadline: boolean;
  source_id: string;
  source_label: string;
  source_url: string;
  notes?: string;
}

export const SEMESTER_2026_2_START_ISO = "2026-08-05";

export function classifyEventStatus(
  event: Pick<
    CalendarEvent,
    "start_date" | "end_date" | "is_milestone" | "open_until_deadline"
  >,
  todayIso?: string,
  semesterStartIso: string = SEMESTER_2026_2_START_ISO
): EventStatus {
  const today = todayIso ?? getSpDateParts().isoDate;
  const sDate = event.start_date;
  const eDate = event.end_date;

  if (!sDate && !eDate) {
    return "Data não confirmada";
  }

  if (sDate && eDate) {
    if (today < sDate) return "Futuro";
    if (today >= sDate && today <= eDate) return "Em andamento";
    return "Encerrado";
  }

  const target = eDate ?? sDate!;
  if (today > target) return "Encerrado";
  if (today === target) return "Em andamento";

  if (event.open_until_deadline && semesterStartIso && today >= semesterStartIso) {
    return "Em andamento";
  }
  return "Futuro";
}

export function formatIsoToBr(isoDate: string | null): string {
  if (!isoDate) return "Data não confirmada";
  const [y, m, d] = isoDate.split("-");
  if (!y || !m || !d) return "Data não confirmada";
  return `${d}/${m}/${y}`;
}

function buildDefault2026_2Events(): CalendarEvent[] {
  const calUrl = SOURCES_BY_ID.calendario_2026_2.url;
  const oriUrl = SOURCES_BY_ID.orientacoes_2026_2.url;
  const pfcUrl = SOURCES_BY_ID.pfc_tcc_page.url;

  return [
    { id: "ferias", name: "Férias Escolares", category: "Geral", start_date: "2026-07-20", end_date: "2026-08-02", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "mat_1", name: "1ª Fase de Matrícula dos Veteranos (SIGAA)", category: "Matrícula", start_date: "2026-07-23", end_date: "2026-07-26", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "res_1", name: "Resultado da 1ª Fase de Matrícula", category: "Matrícula", start_date: "2026-07-29", end_date: "2026-07-29", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "mat_2", name: "2ª Fase de Matrícula dos Veteranos (SIGAA)", category: "Matrícula", start_date: "2026-07-30", end_date: "2026-08-02", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "acolhimento", name: "Acolhimento dos Alunos Ingressantes", category: "Geral", start_date: "2026-08-03", end_date: "2026-08-04", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "res_2", name: "Resultado da 2ª Fase de Matrícula", category: "Matrícula", start_date: "2026-08-04", end_date: "2026-08-04", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "inicio_aulas", name: "Início do Semestre Letivo 2026/2 (1º dia letivo)", category: "Geral", start_date: "2026-08-05", end_date: "2026-08-05", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "ajuste_sol", name: "Solicitação de Ajustes de Matrícula (Formulário à Coordenação)", category: "Matrícula", start_date: "2026-08-05", end_date: "2026-08-06", is_milestone: false, open_until_deadline: false, source_id: "orientacoes_2026_2", source_label: "Orientações 2º/2026 (Eng. Elétrica)", source_url: oriUrl },
    { id: "ajuste_ana", name: "Análise e Realização dos Ajustes de Matrícula", category: "Matrícula", start_date: "2026-08-07", end_date: "2026-08-14", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "pfc_reuniao", name: "Reunião Obrigatória de Inscrição em PFC I e PFC II", category: "Conclusão / PFC", start_date: "2026-08-11", end_date: "2026-08-11", is_milestone: true, open_until_deadline: false, source_id: "pfc_tcc_page", source_label: "Página Oficial PFC (Eng. Elétrica)", source_url: pfcUrl, notes: "7h30, Auditório do Prédio 19" },
    { id: "pfc_insc", name: "Envio da Ficha de Inscrição em PFC I / PFC II (assinada GOV.br)", category: "Conclusão / PFC", start_date: "2026-08-11", end_date: "2026-08-14", is_milestone: false, open_until_deadline: false, source_id: "pfc_tcc_page", source_label: "Página Oficial PFC (Eng. Elétrica)", source_url: pfcUrl, notes: "Não fazer matrícula pelo SIGAA" },
    { id: "colacao_reg", name: "Início das Solenidades de Colação de Grau Regular", category: "Conclusão", start_date: "2026-08-14", end_date: "2026-08-14", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "mat_extra", name: "Matrícula Extraordinária para Veteranos (via WEB/SIGAA)", category: "Matrícula", start_date: "2026-08-17", end_date: "2026-08-19", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "aprov_est", name: "Solicitação de Aproveitamento de Estudos (com Memorial Descritivo)", category: "Aproveitamento", start_date: "2026-08-27", end_date: "2026-09-02", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "tranc_parcial", name: "Data-limite para Trancamento Parcial em Disciplina (SIGAA)", category: "Trancamento", start_date: null, end_date: "2026-09-03", is_milestone: false, open_until_deadline: true, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl, notes: "25º dia letivo" },
    { id: "tranc_total", name: "Data-limite para Trancamento Total de Matrícula (Coordenação)", category: "Trancamento", start_date: null, end_date: "2026-09-03", is_milestone: false, open_until_deadline: true, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl, notes: "Exceto Estágio, TG, TCC e PFC" },
    { id: "dispensa", name: "Solicitação de Dispensa de Disciplinas (próximo semestre)", category: "Dispensa", start_date: "2026-09-03", end_date: "2026-09-22", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "cpa", name: "Preenchimento da Avaliação Discente (CPA)", category: "Avaliação", start_date: "2026-09-10", end_date: "2026-10-16", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "cert_estagio_ac", name: "Data-limite para Solicitar Certificado de Estágio Não Obrigatório p/ AC", category: "Estágio / AC", start_date: null, end_date: "2026-09-15", is_milestone: false, open_until_deadline: true, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "tranc_pfc", name: "Data-limite para Trancamento de Matrícula em TG, TCC e PFC", category: "Trancamento / PFC", start_date: null, end_date: "2026-09-22", is_milestone: false, open_until_deadline: true, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "mobilidade", name: "Inscrição em Mobilidade Acadêmica", category: "Mobilidade", start_date: "2026-10-03", end_date: "2026-10-16", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "ac_cadastro", name: "Cadastro de Atividades Complementares no SIGAA", category: "Atividades Complementares", start_date: "2026-10-06", end_date: "2026-10-22", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "aprov_aval", name: "Data-limite para Realização das Avaliações de Aproveitamento de Estudos", category: "Aproveitamento", start_date: null, end_date: "2026-10-14", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "sct", name: "Semana de Ciência e Tecnologia", category: "Eventos", start_date: "2026-10-19", end_date: "2026-10-23", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "tranc_estagio", name: "Data-limite para Trancamento de Estágio Supervisionado Obrigatório", category: "Trancamento / Estágio", start_date: null, end_date: "2026-10-21", is_milestone: false, open_until_deadline: true, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "ac_analise", name: "Análise e Divulgação de Resultados de Atividades Complementares", category: "Atividades Complementares", start_date: "2026-10-23", end_date: "2026-11-23", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "vagas_rem_edital", name: "Divulgação do Edital de Vagas Remanescentes (DIRGRAD)", category: "Ingresso", start_date: null, end_date: "2026-11-05", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "defesas_div", name: "Divulgação de Dias e Horários das Defesas de PFC/TCC nas Páginas dos Cursos", category: "Conclusão / PFC", start_date: null, end_date: "2026-11-13", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "estagio_val", name: "Data-limite para Solicitar Reconhecimento e Validação de Estágio Obrigatório", category: "Estágio", start_date: null, end_date: "2026-11-23", is_milestone: false, open_until_deadline: true, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "pfc1_entrega", name: "Entrega do Projeto de PFC I (20%)", category: "Conclusão / PFC", start_date: null, end_date: "2026-11-28", is_milestone: false, open_until_deadline: true, source_id: "pfc_tcc_page", source_label: "Página Oficial PFC (Eng. Elétrica)", source_url: pfcUrl },
    { id: "estagio_res", name: "Divulgação do Resultado de Validação de Estágio Obrigatório (CDCA)", category: "Estágio", start_date: null, end_date: "2026-11-30", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "aex_sub", name: "Data-limite para Submissão de Proposta de Atividade de Extensão (AEX) p/ Próximo Semestre", category: "Extensão", start_date: null, end_date: "2026-11-30", is_milestone: false, open_until_deadline: true, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "pfc1_barema", name: "Entrega do Barema Preenchido e Assinado pelo Orientador (PFC I)", category: "Conclusão / PFC", start_date: null, end_date: "2026-12-05", is_milestone: false, open_until_deadline: true, source_id: "pfc_tcc_page", source_label: "Página Oficial PFC (Eng. Elétrica)", source_url: pfcUrl },
    { id: "colacao_req", name: "Data-limite para Concluintes Requererem Colação de Grau à SRCA", category: "Conclusão", start_date: null, end_date: "2026-12-07", is_milestone: false, open_until_deadline: true, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "pfc_defesa_max", name: "Prazo Máximo para Apresentações e Defesas de TG, TCC e PFC II", category: "Conclusão / PFC", start_date: null, end_date: "2026-12-07", is_milestone: false, open_until_deadline: true, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "termino_sem", name: "Término do Semestre Letivo 2026/2 (100º dia letivo)", category: "Geral", start_date: "2026-12-07", end_date: "2026-12-07", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "exames_esp", name: "Período de Realização dos Exames Especiais", category: "Avaliação", start_date: "2026-12-10", end_date: "2026-12-16", is_milestone: false, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "pfc_repo", name: "Data-limite para Entrega Corrigida e Depósito de PFC/TCC no Repositório Institucional", category: "Conclusão / PFC", start_date: null, end_date: "2026-12-16", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026 & Página PFC", source_url: pfcUrl },
    { id: "estagio_cons", name: "Consolidação de Estágio Obrigatório e Finalização de AEX no Sistema Acadêmico", category: "Estágio / Extensão", start_date: null, end_date: "2026-12-16", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
    { id: "diarios", name: "Data-limite para Entrega dos Diários de Classe", category: "Geral", start_date: null, end_date: "2026-12-23", is_milestone: true, open_until_deadline: false, source_id: "calendario_2026_2", source_label: "Deliberação CGRAD nº 25/2026", source_url: calUrl },
  ];
}

class CalendarService {
  private events2026_2: CalendarEvent[] = buildDefault2026_2Events();
  public lastRefreshedAt: string = `${getSpDateParts().brDateTime} (${TIMEZONE_SP})`;
  public lastRefreshNote =
    "Carregado a partir da Deliberação CGRAD/CEPE nº 25/2026 e páginas oficiais de Engenharia Elétrica (NG).";

  public getCalendarForProfile(profile: AcademicProfile) {
    const { isoDate: todayIso, brDate } = getSpDateParts();
    const institution = profile.institution || "CEFET-MG";
    const campus = profile.campus || "Nova Gameleira";
    const course = profile.course || "Engenharia Elétrica";
    const level = profile.level || "Graduação";
    const semester = profile.semester || "2026/2";

    const isBhGrad =
      institution === "CEFET-MG" &&
      level === "Graduação" &&
      ["Nova Gameleira", "Nova Suíça", "Gameleira"].includes(campus) &&
      semester === "2026/2";

    if (!isBhGrad) {
      return {
        profile,
        reference_date: brDate,
        timezone: TIMEZONE_SP,
        calendar_found: false,
        message: `Não há calendário oficial carregado nas fontes autorizadas para o perfil ${institution} • Campus ${campus} • ${course} • ${level} • ${semester}. Para evitar datas fictícias ou confundir o calendário da Graduação BH (2026/2) com o Ensino Técnico, Pós-Graduação ou outro semestre/campus, nenhum evento foi exibido.`,
        events: [],
        last_refreshed_at: this.lastRefreshedAt,
        last_refresh_note: this.lastRefreshNote,
      };
    }

    const filtered = this.events2026_2
      .filter((ev) => {
        if (
          (ev.source_id === "pfc_tcc_page" || ev.source_id === "orientacoes_2026_2") &&
          course !== "Engenharia Elétrica"
        ) {
          return false;
        }
        return true;
      })
      .map((ev) => ({
        id: ev.id,
        name: ev.name,
        category: ev.category,
        start_date: ev.start_date ? formatIsoToBr(ev.start_date) : "—",
        end_date: ev.end_date ? formatIsoToBr(ev.end_date) : "Data não confirmada",
        start_date_iso: ev.start_date,
        end_date_iso: ev.end_date,
        status: classifyEventStatus(ev, todayIso),
        source_label: ev.source_label,
        source_url: ev.source_url,
        notes: ev.notes ?? "",
      }));

    return {
      profile,
      reference_date: brDate,
      timezone: TIMEZONE_SP,
      calendar_found: true,
      message:
        `Calendário oficial localizado para ${level} em Belo Horizonte (${semester}) — Deliberação CGRAD/CEPE nº 25/2026` +
        (course === "Engenharia Elétrica"
          ? " + cronograma específico de Engenharia Elétrica (NG)."
          : "."),
      events: filtered,
      last_refreshed_at: this.lastRefreshedAt,
      last_refresh_note: this.lastRefreshNote,
    };
  }

  public async refreshFromOfficialSources() {
    const targets = [
      SOURCES_BY_ID.calendario_2026_2.url,
      SOURCES_BY_ID.orientacoes_2026_2.url,
      SOURCES_BY_ID.pfc_tcc_page.url,
    ];

    const checked: string[] = [];
    const errors: string[] = [];
    const verifiedMarkers: string[] = [];

    for (const url of targets) {
      if (!ALLOWED_URLS.has(url)) continue;
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 10000);
        const resp = await fetch(url, {
          signal: controller.signal,
          redirect: "follow",
          headers: { "User-Agent": "AcademicoIA-CEFETMG/1.0" },
        });
        clearTimeout(timer);

        if (!resp.ok) {
          throw new Error(`HTTP ${resp.status}`);
        }
        // Verify final redirected URL stays within CEFET-MG domain
        const finalUrl = resp.url || url;
        if (!finalUrl.includes("cefetmg.br")) {
          throw new Error("Redirecionamento fora do domínio institucional");
        }

        if (url.endsWith(".pdf")) {
          const buf = new Uint8Array(await resp.arrayBuffer());
          const result = await extractText(buf, { mergePages: true });
          const text = Array.isArray(result.text)
            ? result.text.join("\n")
            : String(result.text ?? "");
          if (text.includes("07/12") && text.includes("03/09")) {
            verifiedMarkers.push("Deliberação CGRAD 25/2026 validada online (PDF)");
          }
        } else {
          const html = await resp.text();
          const $ = cheerio.load(html);
          const pageText = $("body").text().replace(/\s+/g, " ").trim();
          const m = pageText.match(/Última modificação:\s*([^|]+)/i);
          if (m) {
            verifiedMarkers.push(`${url}: ${m[1].slice(0, 60)}`);
          }
        }
        checked.push(url);
      } catch (err) {
        errors.push(`${url}: ${err instanceof Error ? err.message : "Erro de rede"}`);
      }
    }

    this.lastRefreshedAt = `${getSpDateParts().brDateTime} (${TIMEZONE_SP})`;
    if (checked.length > 0) {
      this.lastRefreshNote =
        `Fontes oficiais consultadas com sucesso (${checked.length}/${targets.length}). ` +
        (verifiedMarkers.length > 0 ? verifiedMarkers.slice(0, 3).join("; ") : "");
    } else {
      this.lastRefreshNote =
        "Não foi possível conectar aos servidores externos do CEFET-MG neste momento; mantida a base oficial pré-verificada localmente sem datas fictícias.";
    }

    return {
      refreshed_at: this.lastRefreshedAt,
      checked_urls: checked,
      errors,
      note: this.lastRefreshNote,
    };
  }
}

export const calendarService = new CalendarService();
