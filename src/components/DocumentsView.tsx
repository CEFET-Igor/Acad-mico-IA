import { FormEvent, useState } from "react";
import {
  ExternalLink,
  FileText,
  Globe,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { OfficialSource, UserDocumentItem } from "../types";

export interface UrlImportResult {
  message: string;
  imported: UserDocumentItem[];
  failed: Array<{ url: string; error: string }>;
}

interface DocumentsViewProps {
  documents: UserDocumentItem[];
  officialSources: OfficialSource[];
  onUploadPdfs: (files: File[], category: string) => Promise<void>;
  onAddText: (title: string, category: string, content: string) => Promise<void>;
  onImportUrls: (urls: string, category: string) => Promise<UrlImportResult>;
  onDeleteDocument: (docId: string) => Promise<void>;
}

const PDF_CATEGORIES = [
  "Instrução de trabalho",
  "Comunicado acadêmico",
  "Edital",
  "Regulamento específico",
];

const TEXT_CATEGORIES = [
  "E-mail de professor",
  "Instrução de trabalho",
  "Comunicado acadêmico",
  "Edital",
  "Regulamento específico",
];

const URL_CATEGORIES = [
  "Comunicado acadêmico",
  "Edital",
  "Regulamento específico",
  "Instrução de trabalho",
  "Página institucional",
];

export function DocumentsView({
  documents,
  officialSources,
  onUploadPdfs,
  onAddText,
  onImportUrls,
  onDeleteDocument,
}: DocumentsViewProps) {
  const [pdfCategory, setPdfCategory] = useState(PDF_CATEGORIES[0]);
  const [pdfFiles, setPdfFiles] = useState<File[]>([]);
  const [pdfUploading, setPdfUploading] = useState(false);
  const [pdfFeedback, setPdfFeedback] = useState<string | null>(null);

  const [textTitle, setTextTitle] = useState("");
  const [textCategory, setTextCategory] = useState(TEXT_CATEGORIES[0]);
  const [textContent, setTextContent] = useState("");
  const [textSaving, setTextSaving] = useState(false);
  const [textFeedback, setTextFeedback] = useState<string | null>(null);

  const [urlCategory, setUrlCategory] = useState(URL_CATEGORIES[0]);
  const [urlsText, setUrlsText] = useState("");
  const [urlImporting, setUrlImporting] = useState(false);
  const [urlFeedback, setUrlFeedback] = useState<string | null>(null);
  const [urlFailures, setUrlFailures] = useState<
    Array<{ url: string; error: string }>
  >([]);

  async function handlePdfSubmit(e: FormEvent) {
    e.preventDefault();
    if (pdfFiles.length === 0) return;
    setPdfUploading(true);
    setPdfFeedback(null);
    try {
      const count = pdfFiles.length;
      const firstName = pdfFiles[0].name;
      await onUploadPdfs(pdfFiles, pdfCategory);
      setPdfFiles([]);
      setPdfFeedback(
        count === 1
          ? `PDF "${firstName}" processado com sucesso.`
          : `${count} arquivos PDF processados com sucesso.`
      );
      const input = document.getElementById(
        "doc-pdf-input"
      ) as HTMLInputElement | null;
      if (input) input.value = "";
    } catch (err) {
      setPdfFeedback(
        err instanceof Error ? err.message : "Erro ao processar PDF(s)."
      );
    } finally {
      setPdfUploading(false);
    }
  }

  async function handleTextSubmit(e: FormEvent) {
    e.preventDefault();
    if (!textContent.trim()) return;
    setTextSaving(true);
    setTextFeedback(null);
    try {
      await onAddText(textTitle, textCategory, textContent);
      setTextTitle("");
      setTextContent("");
      setTextFeedback("Texto complementar salvo como contexto.");
    } catch (err) {
      setTextFeedback(
        err instanceof Error ? err.message : "Erro ao salvar texto."
      );
    } finally {
      setTextSaving(false);
    }
  }

  async function handleUrlsSubmit(e: FormEvent) {
    e.preventDefault();
    if (!urlsText.trim()) return;
    setUrlImporting(true);
    setUrlFeedback(null);
    setUrlFailures([]);
    try {
      const result = await onImportUrls(urlsText, urlCategory);
      setUrlFeedback(result.message);
      setUrlFailures(result.failed ?? []);
      if ((result.failed ?? []).length === 0) {
        setUrlsText("");
      } else {
        setUrlsText(result.failed.map((f) => f.url).join("\n"));
      }
    } catch (err) {
      setUrlFeedback(
        err instanceof Error ? err.message : "Erro ao importar URLs."
      );
    } finally {
      setUrlImporting(false);
    }
  }

  const parsedUrlCount = urlsText
    .split(/\r?\n/)
    .map((u) => u.trim())
    .filter(Boolean).length;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* 1. Upload de um ou vários PDFs */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-bold text-[#0F294A]">
            Upload de arquivo(s) PDF
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Anexe um ou vários arquivos PDF (editais, planos de ensino ou
            regulamentos). O texto é extraído com proteção contra{" "}
            <em>prompt injection</em> e ocultação de dados pessoais.
          </p>

          <form
            onSubmit={handlePdfSubmit}
            className="mt-4 flex flex-1 flex-col gap-4"
          >
            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Categoria do documento
              <select
                value={pdfCategory}
                onChange={(e) => setPdfCategory(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
              >
                {PDF_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Arquivo(s) PDF (máx. 15 MB por arquivo)
              <input
                id="doc-pdf-input"
                type="file"
                accept=".pdf"
                multiple
                required
                onChange={(e) =>
                  setPdfFiles(Array.from(e.target.files ?? []))
                }
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-[#0F294A] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-white"
              />
            </label>

            {pdfFiles.length > 0 && (
              <div className="text-xs text-slate-600">
                <span className="font-mono font-medium tabular-nums text-[#0F294A]">
                  {pdfFiles.length}
                </span>{" "}
                {pdfFiles.length === 1
                  ? "arquivo selecionado:"
                  : "arquivos selecionados:"}{" "}
                <span className="text-slate-500">
                  {pdfFiles.map((f) => f.name).join(", ")}
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={pdfUploading || pdfFiles.length === 0}
              className="mt-auto inline-flex items-center justify-center gap-2 self-start rounded-lg bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163A66] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              <span>
                {pdfUploading
                  ? "Processando..."
                  : pdfFiles.length > 1
                  ? `Processar ${pdfFiles.length} PDFs`
                  : "Processar e adicionar PDF"}
              </span>
            </button>

            {pdfFeedback && (
              <div className="text-xs font-medium text-[#1E4D85]">
                {pdfFeedback}
              </div>
            )}
          </form>
        </div>

        {/* 2. Cadastro manual de conteúdo textual */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-bold text-[#0F294A]">
            Cadastro manual de texto
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Cole o texto de um e-mail recebido da coordenação/professor, aviso
            do SIGAA ou orientação específica da disciplina.
          </p>

          <form
            onSubmit={handleTextSubmit}
            className="mt-4 flex flex-1 flex-col gap-4"
          >
            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Título identificador
              <input
                type="text"
                required
                value={textTitle}
                onChange={(e) => setTextTitle(e.target.value)}
                placeholder="Ex.: Aviso do Prof. sobre entrega do PFC"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Categoria
              <select
                value={textCategory}
                onChange={(e) => setTextCategory(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
              >
                {TEXT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Conteúdo do texto
              <textarea
                required
                rows={4}
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                placeholder="Cole aqui o comunicado ou instrução..."
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={textSaving}
              className="mt-auto inline-flex items-center justify-center gap-2 self-start rounded-lg bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163A66] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              <span>
                {textSaving ? "Salvando..." : "Salvar texto como contexto"}
              </span>
            </button>

            {textFeedback && (
              <div className="text-xs font-medium text-[#1E4D85]">
                {textFeedback}
              </div>
            )}
          </form>
        </div>

        {/* 3. Importação de documentos por URL (múltiplas URLs, uma por linha) */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-base font-bold text-[#0F294A]">
            Importação por URL
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Importe páginas institucionais (HTML) ou arquivos PDF diretamente da
            web. Insira um ou vários endereços simultaneamente, um por linha.
          </p>

          <form
            onSubmit={handleUrlsSubmit}
            className="mt-4 flex flex-1 flex-col gap-4"
          >
            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Categoria dos documentos
              <select
                value={urlCategory}
                onChange={(e) => setUrlCategory(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
              >
                {URL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Endereços URL (um por linha)
              <textarea
                required
                rows={5}
                value={urlsText}
                onChange={(e) => setUrlsText(e.target.value)}
                placeholder={
                  "https://www.eng-eletrica.bh.cefetmg.br/...\nhttps://www.dirgrad.cefetmg.br/..."
                }
                className="rounded-lg border border-slate-200 px-3 py-2 font-mono text-xs leading-relaxed text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-[#0F294A] focus:outline-none"
              />
            </label>

            {parsedUrlCount > 0 && (
              <div className="text-xs text-slate-600">
                <span className="font-mono font-medium tabular-nums text-[#0F294A]">
                  {parsedUrlCount}
                </span>{" "}
                {parsedUrlCount === 1
                  ? "endereço informado."
                  : "endereços informados."}
              </div>
            )}

            <button
              type="submit"
              disabled={urlImporting || parsedUrlCount === 0}
              className="mt-auto inline-flex items-center justify-center gap-2 self-start rounded-lg bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163A66] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="h-4 w-4" />
              <span>
                {urlImporting
                  ? "Importando URLs..."
                  : parsedUrlCount > 1
                  ? `Importar ${parsedUrlCount} URLs`
                  : "Importar documento(s)"}
              </span>
            </button>

            {urlFeedback && (
              <div className="text-xs font-medium text-[#1E4D85]">
                {urlFeedback}
              </div>
            )}

            {urlFailures.length > 0 && (
              <ul className="space-y-1 text-xs text-red-700">
                {urlFailures.map((f) => (
                  <li key={f.url}>
                    <span className="font-mono">{f.url}</span>: {f.error}
                  </li>
                ))}
              </ul>
            )}
          </form>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-[#0F294A]">
            Documentos carregados pelo usuário
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Diferenciados visualmente das fontes oficiais do CEFET-MG durante
            as respostas.
          </p>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {documents.length === 0 ? (
            <p className="py-4 text-sm text-slate-500">
              Nenhum documento adicional enviado até o momento.
            </p>
          ) : (
            documents.map((d) => (
              <div
                key={d.doc_id}
                className="flex items-start justify-between gap-4 py-4 first:pt-1 last:pb-1"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-amber-800">
                    <span className="font-semibold">{d.category}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span>
                      {d.doc_type === "pdf"
                        ? "PDF"
                        : d.doc_type === "url"
                        ? "URL"
                        : "Texto"}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-slate-500">
                      Enviado em {d.uploaded_at}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-slate-500">
                      {d.chunk_count} trecho(s)
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">
                    {d.title}
                  </div>
                  {d.source_url && (
                    <a
                      href={d.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs text-[#1E4D85] hover:underline"
                    >
                      <span className="truncate max-w-xl">{d.source_url}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  )}
                  {(d.pii_redacted || d.injection_detected) && (
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {[
                          d.pii_redacted
                            ? "Dados pessoais ocultados na busca"
                            : null,
                          d.injection_detected
                            ? "Trecho suspeito neutralizado"
                            : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    </div>
                  )}
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {d.preview}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void onDeleteDocument(d.doc_id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remover</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="text-base font-bold text-[#0F294A]">
          Fontes Oficiais Utilizadas pelo Sistema (Whitelist)
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Nenhuma pesquisa é realizada fora desta relação de URLs institucionais
          do CEFET-MG.
        </p>
        <ul className="mt-4 divide-y divide-slate-100 text-sm">
          {officialSources.map((s) => (
            <li
              key={s.id}
              className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
            >
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#1E4D85] hover:text-[#0F294A] hover:underline"
              >
                <span>{s.title}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
              <span className="font-mono text-xs tabular-nums text-slate-500">
                {s.updated_at}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
