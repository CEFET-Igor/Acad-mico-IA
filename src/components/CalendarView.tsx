import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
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

type SortOption =
  | "default"
  | "start_asc"
  | "start_desc"
  | "end_asc"
  | "end_desc";

type PageSizeOption = 10 | 25 | 50 | "all";

const STATUS_FILTERS: Array<{ value: "all" | CalendarStatus; label: string }> = [
  { value: "all", label: "Todas" },
  { value: "Em andamento", label: "Em andamento" },
  { value: "Futuro", label: "Futuro" },
  { value: "Encerrado", label: "Encerrado" },
  { value: "Data não confirmada", label: "Data não confirmada" },
];

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "default", label: "Ordem do calendário" },
  { value: "start_asc", label: "Data de início (crescente)" },
  { value: "start_desc", label: "Data de início (decrescente)" },
  { value: "end_asc", label: "Data de término (crescente)" },
  { value: "end_desc", label: "Data de término (decrescente)" },
];

const PAGE_SIZE_OPTIONS: Array<{ value: PageSizeOption; label: string }> = [
  { value: 10, label: "10 eventos" },
  { value: 25, label: "25 eventos" },
  { value: 50, label: "50 eventos" },
  { value: "all", label: "Todos" },
];

function compareIsoDates(
  aDate: string | null,
  bDate: string | null,
  direction: "asc" | "desc",
  aFallback: string | null,
  bFallback: string | null
): number {
  if (aDate && bDate) {
    const cmp =
      direction === "asc"
        ? aDate.localeCompare(bDate)
        : bDate.localeCompare(aDate);
    if (cmp !== 0) return cmp;
  } else if (aDate && !bDate) {
    return -1;
  } else if (!aDate && bDate) {
    return 1;
  }

  if (aFallback && bFallback) {
    return direction === "asc"
      ? aFallback.localeCompare(bFallback)
      : bFallback.localeCompare(aFallback);
  }
  if (aFallback && !bFallback) return -1;
  if (!aFallback && bFallback) return 1;
  return 0;
}

export function CalendarView({ profile }: CalendarViewProps) {
  const [data, setData] = useState<CalendarResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshBanner, setRefreshBanner] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | CalendarStatus>(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [pageSize, setPageSize] = useState<PageSizeOption>(25);
  const [currentPage, setCurrentPage] = useState(1);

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

  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, searchQuery, sortBy, pageSize, profile]);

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
    const filtered = data.events.filter((ev) => {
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

    if (sortBy === "default") return filtered;

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "start_asc":
          return compareIsoDates(
            a.start_date_iso,
            b.start_date_iso,
            "asc",
            a.end_date_iso,
            b.end_date_iso
          );
        case "start_desc":
          return compareIsoDates(
            a.start_date_iso,
            b.start_date_iso,
            "desc",
            a.end_date_iso,
            b.end_date_iso
          );
        case "end_asc":
          return compareIsoDates(
            a.end_date_iso,
            b.end_date_iso,
            "asc",
            a.start_date_iso,
            b.start_date_iso
          );
        case "end_desc":
          return compareIsoDates(
            a.end_date_iso,
            b.end_date_iso,
            "desc",
            a.start_date_iso,
            b.start_date_iso
          );
        default:
          return 0;
      }
    });
  }, [data, statusFilter, searchQuery, sortBy]);

  const totalItems = filteredEvents.length;
  const effectivePageSize = pageSize === "all" ? Math.max(totalItems, 1) : pageSize;
  const totalPages = Math.max(1, Math.ceil(totalItems / effectivePageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * effectivePageSize;
  const paginatedEvents =
    pageSize === "all"
      ? filteredEvents
      : filteredEvents.slice(startIndex, startIndex + effectivePageSize);

  const showingFrom = totalItems === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + paginatedEvents.length, totalItems);

  function toggleColumnSort(field: "start" | "end") {
    if (field === "start") {
      setSortBy((prev) => (prev === "start_asc" ? "start_desc" : "start_asc"));
    } else {
      setSortBy((prev) => (prev === "end_asc" ? "end_desc" : "end_asc"));
    }
  }

  function renderColumnSortIcon(field: "start" | "end") {
    if (field === "start") {
      if (sortBy === "start_asc") return <ArrowUp className="h-3.5 w-3.5" />;
      if (sortBy === "start_desc") return <ArrowDown className="h-3.5 w-3.5" />;
    } else {
      if (sortBy === "end_asc") return <ArrowUp className="h-3.5 w-3.5" />;
      if (sortBy === "end_desc") return <ArrowDown className="h-3.5 w-3.5" />;
    }
    return <ArrowUpDown className="h-3.5 w-3.5 opacity-60" />;
  }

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

        <div className="mt-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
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

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2.5">
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
                  Ordenar por:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Ordenar eventos por data"
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-[#0F294A] focus:outline-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span className="whitespace-nowrap">Exibir:</span>
                <select
                  value={String(pageSize)}
                  onChange={(e) => {
                    const v = e.target.value;
                    setPageSize(
                      v === "all" ? "all" : (Number(v) as 10 | 25 | 50)
                    );
                  }}
                  aria-label="Quantidade de eventos por página"
                  className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-[#0F294A] focus:outline-none cursor-pointer"
                >
                  {PAGE_SIZE_OPTIONS.map((opt) => (
                    <option key={String(opt.value)} value={String(opt.value)}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="text-xs text-slate-500 tabular-nums">
              {loading
                ? "Carregando eventos..."
                : `Mostrando ${showingFrom}–${showingTo} de ${totalItems} evento(s)`}
            </div>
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

        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0F294A] text-xs font-semibold text-white">
                <th className="px-4 py-3">Nome do evento</th>
                <th className="px-4 py-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => toggleColumnSort("start")}
                    className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-slate-200 cursor-pointer"
                    title="Alternar ordenação por data de início"
                  >
                    <span>Data de início</span>
                    {renderColumnSortIcon("start")}
                  </button>
                </th>
                <th className="px-4 py-3 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => toggleColumnSort("end")}
                    className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-slate-200 cursor-pointer"
                    title="Alternar ordenação por data de término"
                  >
                    <span>Data de término</span>
                    {renderColumnSortIcon("end")}
                  </button>
                </th>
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
              ) : paginatedEvents.length === 0 ? (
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
                paginatedEvents.map((ev) => (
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

        {!loading && totalPages > 1 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <span className="text-xs text-slate-500 tabular-nums">
              Página {safePage} de {totalPages}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Anterior</span>
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`min-w-8 rounded-md px-2.5 py-1.5 text-xs font-medium tabular-nums cursor-pointer ${
                      pageNum === safePage
                        ? "bg-[#0F294A] text-white font-semibold"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              )}
              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Próxima</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
