import { FormEvent, useState } from "react";
import { X } from "lucide-react";

interface TextModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (title: string, category: string, content: string) => Promise<void>;
}

const CATEGORIES = [
  "E-mail de professor",
  "Instrução de trabalho",
  "Comunicado acadêmico",
  "Edital",
  "Regulamento específico",
];

export function TextModal({ open, onClose, onSubmit }: TextModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(title, category, content);
      setTitle("");
      setContent("");
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao salvar texto.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="text-modal-title"
    >
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 id="text-modal-title" className="text-base font-bold text-[#0F294A]">
            Inserir texto complementar na conversa
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="Fechar janela"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
            Título identificador
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: E-mail sobre banca de PFC"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
            Categoria
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
            Texto complementar
            <textarea
              required
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Cole o comunicado, e-mail ou instrução..."
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
            />
          </label>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[#0F294A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#163A66] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {submitting ? "Salvando..." : "Adicionar contexto"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
