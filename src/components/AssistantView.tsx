import { ChangeEvent, FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ExternalLink,
  FileText,
  HelpCircle,
  Loader2,
  Paperclip,
  Scale,
  Send,
  Type as TypeIcon,
} from "lucide-react";
import {
  ChatMessage,
  StructuredFields,
  UserDocumentItem,
} from "../types";

interface AssistantViewProps {
  messages: ChatMessage[];
  isSearching: boolean;
  userDocuments: UserDocumentItem[];
  onSendQuestion: (text: string) => Promise<void>;
  onUploadPdf: (file: File, category: string) => Promise<void>;
  onOpenTextModal: () => void;
}

const SUGGESTIONS = [
  {
    title: "Matrícula",
    description:
      "1ª e 2ª fases via SIGAA, ajustes à Coordenação e matrícula extraordinária.",
    prompt:
      "Como funciona a matrícula, o ajuste de matrícula e a matrícula extraordinária em 2026/2?",
  },
  {
    title: "Trancamento",
    description:
      "Diferença entre trancamento parcial, total, de PFC e de estágio.",
    prompt:
      "Quero trancar uma disciplina ou o semestre todo. Qual o prazo e como faço?",
  },
  {
    title: "Dispensa de disciplinas",
    description:
      "Documentos, e-mail da CAA-NG, prazos e equivalências curriculares.",
    prompt:
      "Cursei Cálculo em outra faculdade e quero aproveitar a disciplina. Como faço?",
  },
  {
    title: "Atividades complementares",
    description:
      "Carga horária do PPC 2023, certificados aceitos e janela no SIGAA.",
    prompt:
      "Como cadastro minhas horas de atividades complementares e qual a carga horária exigida?",
  },
  {
    title: "Conclusão do curso",
    description:
      "Defesa de PFC II, depósito no Repositório Institucional e pedido à SRCA.",
    prompt:
      "Quais são os prazos e procedimentos para concluir o curso (PFC II e Colação de Grau)?",
  },
];

const FIELD_ORDER: Array<{
  key: keyof StructuredFields;
  label: string;
  fullWidth: boolean;
  ordered?: boolean;
}> = [
  { key: "1_procedimento", label: "1. Procedimento identificado", fullWidth: false },
  { key: "2_explicacao_resumida", label: "2. Explicação resumida", fullWidth: true },
  { key: "3_data_inicio", label: "3. Data de início", fullWidth: false },
  { key: "4_data_termino", label: "4. Data de término", fullWidth: false },
  { key: "5_situacao_prazo", label: "5. Situação atual do prazo", fullWidth: false },
  { key: "6_setor_responsavel", label: "6. Setor responsável", fullWidth: false },
  { key: "7_email_contato", label: "7. E-mail de contato", fullWidth: false },
  { key: "8_plataforma_formulario", label: "8. Plataforma ou formulário", fullWidth: true },
  { key: "9_documentacao_necessaria", label: "9. Documentação necessária", fullWidth: true },
  { key: "10_passo_a_passo", label: "10. Passo a passo", fullWidth: true, ordered: true },
  {
    key: "11_caso_prazo_terminado",
    label: "11. O que fazer caso o prazo tenha terminado",
    fullWidth: true,
  },
  { key: "12_fontes_oficiais", label: "12. Fontes oficiais", fullWidth: true },
];

export function AssistantView({
  messages,
  isSearching,
  userDocuments,
  onSendQuestion,
  onUploadPdf,
  onOpenTextModal,
}: AssistantViewProps) {
  const [input, setInput] = useState("");
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isSearching]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSearching) return;
    setInput("");
    await onSendQuestion(trimmed);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isSearching) {
        const trimmed = input.trim();
        setInput("");
        void onSendQuestion(trimmed);
      }
    }
  }

  async function handleQuickPdf(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      await onUploadPdf(file, "Documento complementar");
      setUploadNotice(`PDF "${file.name}" anexado ao contexto do assistente.`);
      setTimeout(() => setUploadNotice(null), 5000);
    } catch (err) {
      setUploadNotice(
        err instanceof Error ? err.message : "Erro ao processar o PDF."
      );
    }
  }

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-6 sm:px-8"
      >
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
          {messages.length === 0 ? (
            <div className="flex flex-col gap-6 pt-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="text-xs font-medium text-[#1E4D85]">
                  Fontes Oficiais CEFET-MG · Engenharia Elétrica (Nova Gameleira) · America/Sao_Paulo
                </div>
                <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F294A] [text-wrap:balance]">
                  Como posso orientar sua trajetória acadêmica hoje?
                </h3>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                  Pergunte sobre prazos, setores responsáveis, e-mails,
                  formulários, documentação necessária e passo a passo. Todas as
                  datas são verificadas deterministicamente no fuso horário{" "}
                  <span className="font-mono text-xs text-slate-800">
                    America/Sao_Paulo
                  </span>
                  .
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SUGGESTIONS.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => void onSendQuestion(item.prompt)}
                    className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-[#1E4D85] hover:bg-slate-50/50 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#0F294A]">
                      {item.title}
                    </span>
                    <span className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              if (msg.role === "user") {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-[#0F294A] px-4 py-3 text-sm leading-relaxed text-white">
                      {msg.text}
                    </div>
                  </div>
                );
              }

              const data = msg.payload;
              if (!data) return null;

              const hasOfficial = data.official_references.length > 0;
              const hasUserDocs = data.user_document_references.length > 0;

              return (
                <div key={msg.id} className="flex justify-start">
                  <article className="w-full rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs text-slate-500">
                      <div className="flex flex-wrap items-center gap-2 font-medium text-[#0F294A]">
                        {hasOfficial && <span>Fonte Oficial CEFET-MG</span>}
                        {hasOfficial && hasUserDocs && (
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                        )}
                        {hasUserDocs && (
                          <span className="text-amber-700">
                            Inclui Documento do Usuário
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-slate-500">
                        Consulta em: {data.queried_at}
                      </span>
                    </div>

                    <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-800">
                      {data.answer_text}
                    </div>

                    {data.structured_fields && (
                      <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-2">
                        {FIELD_ORDER.map(({ key, label, fullWidth, ordered }) => {
                          const val = data.structured_fields?.[key];
                          if (!val || (Array.isArray(val) && val.length === 0)) {
                            return null;
                          }

                          return (
                            <div
                              key={key}
                              className={`bg-slate-50/75 p-3.5 ${
                                fullWidth ? "sm:col-span-2" : ""
                              }`}
                            >
                              <div className="text-xs font-semibold text-[#0F294A]">
                                {label}
                              </div>
                              <div className="mt-1 text-sm leading-relaxed text-slate-800">
                                {Array.isArray(val) ? (
                                  ordered ? (
                                    <ol className="list-decimal space-y-1 pl-5">
                                      {val.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                      ))}
                                    </ol>
                                  ) : (
                                    <ul className="list-disc space-y-1 pl-5">
                                      {val.map((item, idx) => (
                                        <li key={idx}>{item}</li>
                                      ))}
                                    </ul>
                                  )
                                ) : (
                                  <span
                                    className={
                                      key.includes("data") || key.includes("prazo")
                                        ? "font-mono text-[13px] tabular-nums"
                                        : ""
                                    }
                                  >
                                    {val}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {data.profile_warnings.map((w, idx) => (
                      <div
                        key={`pw-${idx}`}
                        className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-3 text-xs leading-relaxed text-amber-900"
                      >
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                        <span>{w}</span>
                      </div>
                    ))}

                    {data.conflicts.map((c, idx) => (
                      <div
                        key={`cf-${idx}`}
                        className="mt-3 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-3 text-xs leading-relaxed text-amber-900"
                      >
                        <Scale className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                        <span>
                          <strong>Divergência entre fontes oficiais:</strong>{" "}
                          {c}
                        </span>
                      </div>
                    ))}

                    {data.clarifying_questions.length > 0 && (
                      <div className="mt-4 rounded-lg border border-[#C5D8F0] bg-[#E8F0FA]/60 px-4 py-3 text-xs leading-relaxed text-[#0F294A]">
                        <div className="flex items-center gap-1.5 font-semibold">
                          <HelpCircle className="h-3.5 w-3.5 shrink-0" />
                          Para refinar sua orientação:
                        </div>
                        <ul className="mt-1.5 list-disc space-y-1 pl-5">
                          {data.clarifying_questions.map((q, idx) => (
                            <li key={idx}>{q}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {hasOfficial && (
                      <div className="mt-5 border-t border-slate-100 pt-3.5">
                        <div className="text-xs font-semibold text-[#0F294A]">
                          Referências Oficiais Consultadas (CEFET-MG)
                        </div>
                        <div className="mt-2 flex flex-col gap-1.5">
                          {data.official_references.map((ref) => (
                            <a
                              key={ref.url}
                              href={ref.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E4D85] hover:text-[#0F294A] hover:underline"
                            >
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                              <span>{ref.title}</span>
                              {ref.updated_at && (
                                <span className="font-mono text-[11px] text-slate-500">
                                  ({ref.updated_at})
                                </span>
                              )}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {hasUserDocs && (
                      <div className="mt-4 border-t border-slate-100 pt-3.5">
                        <div className="text-xs font-semibold text-amber-900">
                          Contexto Complementar (Documentos Enviados pelo Usuário)
                        </div>
                        <div className="mt-2 flex flex-col gap-2">
                          {data.user_document_references.map((u) => (
                            <div
                              key={`${u.doc_id}-${u.title}`}
                              className="rounded-lg border border-amber-200 bg-amber-50/40 px-3.5 py-2.5 text-xs text-slate-700"
                            >
                              <div className="font-semibold text-amber-900">
                                {u.category} · {u.title}
                              </div>
                              <p className="mt-1 leading-relaxed text-slate-600">
                                {u.excerpt}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                </div>
              );
            })
          )}

          {isSearching && (
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#0F294A]">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>
                Pesquisando nas fontes institucionais do CEFET-MG e documentos
                anexados...
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-2">
          {uploadNotice && (
            <div className="text-xs font-medium text-[#1E4D85]">
              {uploadNotice}
            </div>
          )}

          {userDocuments.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
              <span className="font-medium text-amber-800">
                Contexto complementar ativo ({userDocuments.length}):
              </span>
              {userDocuments.map((d, idx) => (
                <span key={d.doc_id} className="inline-flex items-center gap-1">
                  <FileText className="h-3 w-3 text-amber-700" />
                  <span>
                    {d.title} ({d.category})
                  </span>
                  {idx < userDocuments.length - 1 && (
                    <span className="text-slate-300">·</span>
                  )}
                </span>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-end gap-2 rounded-xl border border-slate-200 bg-[#F4F6F9] p-2"
          >
            <div className="flex items-center gap-1.5">
              <label
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#0F294A] hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                title="Anexar PDF complementar"
              >
                <Paperclip className="h-3.5 w-3.5" />
                <span>PDF</span>
                <input
                  type="file"
                  accept=".pdf"
                  hidden
                  onChange={handleQuickPdf}
                />
              </label>

              <button
                type="button"
                onClick={onOpenTextModal}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-[#0F294A] hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                title="Inserir texto complementar"
              >
                <TypeIcon className="h-3.5 w-3.5" />
                <span>Texto</span>
              </button>
            </div>

            <textarea
              rows={1}
              required
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Digite sua dúvida acadêmica (ex.: Como solicito dispensa de disciplina?)"
              className="max-h-36 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none"
            />

            <button
              type="submit"
              disabled={isSearching || !input.trim()}
              className="flex items-center gap-1.5 rounded-lg bg-[#0F294A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#163A66] disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Enviar</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
