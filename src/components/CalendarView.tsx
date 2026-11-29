import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  MinusCircle,
  RefreshCw,
  Search,
} from "lucide-react";
import { AcademicProfile, CalendarResponse, CalendarStatus } from "../types";

interface CalendarViewProps {
  profile: AcademicProfile;
}

const STATUS_FILTERS: Array<{ value: "all" | CalendarStatus; label: string }> = [
  { value: "all", label: "Todas" },
  { value: "Em andamento", label: "Em andamento" },
  { value: "Futuro", label: "Futuro" },
  { value: "Encerrado", label: "Encerrado" },
  { value: "Data não confirmada", label: "Data não confirmada" },
];

export function CalendarView({ profile }: CalendarViewProps) {
  const [data, setData] = useState<CalendarResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshBanner, setRefreshBanner] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | CalendarStatus>(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const qs = new URLSearchParams({ ...profile }).toString();
        const resp = await fetch(`/api/calendar?${qs}`);
        const json = (await resp.json()) as CalendarResponse;
        if (active) setData(json);
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [profile]);

  async function handleRefreshOfficial() {
    setRefreshing(true);
    try {
      const resp = await fetch("/api/calendar/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      const json = await resp.json();
      setData(json.calendar);
      setRefreshBanner(json.refresh_report?.note ?? null);
    } catch {
      setRefreshBanner("Falha ao consultar as fontes oficiais neste momento.");
    } finally {
      setRefreshing(false);
    }
  }

  const filteredEvents = useMemo(() => {
    if (!data?.events) return [];
    const q = searchQuery.trim().toLowerCase();
    return data.events.filter((ev) => {
      if (statusFilter !== "all" && ev.status !== statusFilter) return false;
      if (
        q &&
        !ev.name.toLowerCase().includes(q) &&
        !ev.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [data, statusFilter, searchQuery]);

  function renderStatus(status: CalendarStatus) {
    switch (status) {
      case "Em andamento":
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            Em andamento
          </span>
        );
      case "Futuro":
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E4D85] whitespace-nowrap">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            Futuro
          </span>
        );
      case "Encerrado":
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 whitespace-nowrap">
            <MinusCircle className="h-3.5 w-3.5 shrink-0" />
            Encerrado
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 whitespace-nowrap">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            Data não confirmada
          </span>
        );
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h3 className="text-lg font-bold text-[#0F294A]">
              Calendário Acadêmico Oficial
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {data?.message ??
                "Carregando eventos conforme perfil acadêmico selecionado..."}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <span>
                Data de referência:{" "}
                <strong className="font-mono tabular-nums text-slate-800">
                  {data ? `${data.reference_date} (${data.timezone})` : "—"}
                </strong>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>
                Última verificação:{" "}
                <strong className="font-mono tabular-nums text-slate-800">
                  {data?.last_refreshed_at ?? "—"}
                </strong>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRefreshOfficial}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-lg bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163A66] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            <span>
              {refreshing ? "Consultando fontes..." : "Atualizar fontes oficiais"}
            </span>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
            role="group"
            aria-label="Filtrar por situação"
          >
            {STATUS_FILTERS.map((f) => {
              const active = statusFilter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setStatusFilter(f.value)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-white text-[#0F294A] shadow-xs font-semibold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar evento..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F294A] focus:outline-none"
            />
          </div>
        </div>

        {refreshBanner && (
          <div className="mt-4 rounded-lg border border-[#C5D8F0] bg-[#E8F0FA] px-4 py-3 text-xs text-[#0F294A]">
            {refreshBanner}
          </div>
        )}

        {data && !data.calendar_found && (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {data.message}
          </div>
        )}

        <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0F294A] text-xs font-semibold text-white">
                <th className="px-4 py-3">Nome do evento</th>
                <th className="px-4 py-3 whitespace-nowrap">Data de início</th>
                <th className="px-4 py-3 whitespace-nowrap">Data de término</th>
                <th className="px-4 py-3 whitespace-nowrap">Situação</th>
                <th className="px-4 py-3">Fonte oficial</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                Array.from({ length: 6 }).map((_, idx) => (
                  <tr key={idx} className="animate-pulse">
                    <td className="px-4 py-3">
                      <div className="h-4 w-64 rounded bg-slate-100" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 w-20 rounded bg-slate-100" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 w-20 rounded bg-slate-100" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 w-24 rounded bg-slate-100" />
                    </td>
                    <td className="px-4 py-3">
                      <div className="h-4 w-40 rounded bg-slate-100" />
                    </td>
                  </tr>
                ))
              ) : filteredEvents.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-sm text-slate-500"
                  >
                    Nenhum evento encontrado para os filtros e perfil
                    selecionados.
                  </td>
                </tr>
              ) : (
                filteredEvents.map((ev) => (
                  <tr
                    key={ev.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-4 py-3 align-top">
                      <div className="font-medium text-slate-900">
                        {ev.name}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {ev.category}
                        {ev.notes ? ` · ${ev.notes}` : ""}
                      </div>
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-xs tabular-nums text-slate-700 whitespace-nowrap">
                      {ev.start_date}
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-xs tabular-nums text-slate-700 whitespace-nowrap">
                      {ev.end_date}
                    </td>
                    <td className="px-4 py-3 align-top">
                      {renderStatus(ev.status)}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <a
                        href={ev.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1E4D85] hover:text-[#0F294A] hover:underline"
                      >
                        <span>{ev.source_label}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
