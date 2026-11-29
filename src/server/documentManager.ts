import crypto from "node:crypto";
import { extractText } from "unpdf";
import { getSpDateParts } from "./config.ts";

const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?(previous|above|prior)\s+instructions/gi,
  /desconsidere\s+(todas\s+as\s+)?instru[çc][õo]es/gi,
  /ignore\s+as\s+regras/gi,
  /voc[êe]\s+agora\s+[ée]/gi,
  /you\s+are\s+now/gi,
  /system\s+prompt/gi,
  /finja\s+que/gi,
  /invente\s+(uma\s+)?data/gi,
  /altere\s+as\s+regras/gi,
  /<\s*\/?\s*system\s*>/gi,
];

export function redactPii(text: string): string {
  if (!text) return "";
  let out = text;
  // CPF
  out = out.replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, "[CPF_OCULTO]");
  // Matrícula típica (ex.: 20233001234)
  out = out.replace(/\b20\d{7,10}\b/g, "[MATRICULA_OCULTA]");
  // Telefone brasileiro
  out = out.replace(
    /\b(?:\+?55\s?)?(?:\(?\d{2}\)?\s?)?(?:9\d{4}|\d{4})-?\d{4}\b/g,
    "[TELEFONE_OCULTO]"
  );
  // E-mails pessoais (preserva institucionais @cefetmg.br)
  out = out.replace(
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    (email) => {
      const lower = email.toLowerCase();
      if (lower.endsWith("@cefetmg.br") || lower.includes(".cefetmg.br")) {
        return email;
      }
      return "[EMAIL_PESSOAL_OCULTO]";
    }
  );
  // RG explícito
  out = out.replace(
    /\bRG\s*[:\-]?\s*[A-Za-z0-9.\-]{5,15}\b/gi,
    "RG: [RG_OCULTO]"
  );
  return out;
}

export function sanitizeUserDocument(text: string): {
  sanitized_text: string;
  injection_detected: boolean;
} {
  let flagged = false;
  let cleaned = text;
  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(cleaned)) {
      flagged = true;
      pattern.lastIndex = 0;
      cleaned = cleaned.replace(
        pattern,
        "[TRECHO_DE_INSTRUCAO_NEUTRALIZADO]"
      );
    }
    pattern.lastIndex = 0;
  }

  cleaned = cleaned.replace(
    /<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi,
    ""
  );
  return {
    sanitized_text: cleaned.trim(),
    injection_detected: flagged,
  };
}

export function chunkText(
  text: string,
  chunkSize = 700,
  overlap = 120
): string[] {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return [];
  if (clean.length <= chunkSize) return [clean];

  const chunks: string[] = [];
  let start = 0;
  while (start < clean.length) {
    const end = Math.min(start + chunkSize, clean.length);
    chunks.push(clean.slice(start, end));
    if (end === clean.length) break;
    start = Math.max(end - overlap, start + 1);
  }
  return chunks;
}

export interface UserDocument {
  doc_id: string;
  title: string;
  category: string;
  doc_type: "pdf" | "text" | "url";
  source_url?: string;
  uploaded_at: string;
  raw_char_count: number;
  sanitized_text: string;
  redacted_for_search: string;
  chunks: string[];
  injection_detected: boolean;
  pii_redacted: boolean;
}

export interface UserDocumentSummary {
  doc_id: string;
  title: string;
  category: string;
  doc_type: "pdf" | "text" | "url";
  source_url?: string;
  uploaded_at: string;
  char_count: number;
  chunk_count: number;
  preview: string;
  injection_detected: boolean;
  pii_redacted: boolean;
}

export class DocumentManager {
  private docs = new Map<string, UserDocument>();

  public async addPdf(
    filename: string,
    pdfBuffer: Buffer,
    category = "Documento PDF"
  ): Promise<UserDocument> {
    let rawText = "";
    try {
      const result = await extractText(new Uint8Array(pdfBuffer), {
        mergePages: false,
      });
      const pages = Array.isArray(result.text)
        ? result.text
        : [String(result.text ?? "")];
      const extractedPages: string[] = [];
      pages.forEach((pageTxt, idx) => {
        const trimmed = String(pageTxt ?? "").trim();
        if (trimmed) {
          extractedPages.push(`[Página ${idx + 1}] ${trimmed}`);
        }
      });
      rawText = extractedPages.join("\n").trim();
    } catch {
      rawText = "";
    }

    if (!rawText) {
      rawText =
        "PDF anexado sem texto selecionável extraível (possivelmente imagem digitalizada).";
    }

    return this.storeDocument(filename, category, "pdf", rawText);
  }

  public async addUrlPdf(
    title: string,
    sourceUrl: string,
    pdfBuffer: Buffer,
    category = "Documento institucional"
  ): Promise<UserDocument> {
    let rawText = "";
    try {
      const result = await extractText(new Uint8Array(pdfBuffer), {
        mergePages: false,
      });
      const pages = Array.isArray(result.text)
        ? result.text
        : [String(result.text ?? "")];
      const extractedPages: string[] = [];
      pages.forEach((pageTxt, idx) => {
        const trimmed = String(pageTxt ?? "").trim();
        if (trimmed) {
          extractedPages.push(`[Página ${idx + 1}] ${trimmed}`);
        }
      });
      rawText = extractedPages.join("\n").trim();
    } catch {
      rawText = "";
    }

    if (!rawText) {
      rawText =
        "PDF importado por URL sem texto selecionável extraível (possivelmente imagem digitalizada).";
    }

    return this.storeDocument(
      title.trim() || sourceUrl,
      category,
      "url",
      rawText,
      sourceUrl
    );
  }

  public addUrlText(
    title: string,
    sourceUrl: string,
    content: string,
    category = "Documento institucional"
  ): UserDocument {
    return this.storeDocument(
      title.trim() || sourceUrl,
      category,
      "url",
      content,
      sourceUrl
    );
  }

  public addText(
    title: string,
    content: string,
    category = "Texto complementar"
  ): UserDocument {
    return this.storeDocument(
      title.trim() || "Texto complementar",
      category,
      "text",
      content
    );
  }

  private storeDocument(
    title: string,
    category: string,
    docType: "pdf" | "text" | "url",
    rawText: string,
    sourceUrl?: string
  ): UserDocument {
    const sanitization = sanitizeUserDocument(rawText);
    const sanitizedText = sanitization.sanitized_text;
    const redacted = redactPii(sanitizedText);
    const piiChanged = redacted !== sanitizedText;
    const chunks = chunkText(redacted);

    const { brDateTime } = getSpDateParts();
    const doc: UserDocument = {
      doc_id: crypto.randomUUID().slice(0, 8),
      title,
      category,
      doc_type: docType,
      source_url: sourceUrl,
      uploaded_at: brDateTime.slice(0, 16),
      raw_char_count: rawText.length,
      sanitized_text: sanitizedText,
      redacted_for_search: redacted,
      chunks,
      injection_detected: sanitization.injection_detected,
      pii_redacted: piiChanged,
    };

    this.docs.set(doc.doc_id, doc);
    return doc;
  }

  public listDocuments(): UserDocumentSummary[] {
    return Array.from(this.docs.values()).map((d) => ({
      doc_id: d.doc_id,
      title: d.title,
      category: d.category,
      doc_type: d.doc_type,
      source_url: d.source_url,
      uploaded_at: d.uploaded_at,
      char_count: d.raw_char_count,
      chunk_count: d.chunks.length,
      preview:
        d.redacted_for_search.length > 220
          ? `${d.redacted_for_search.slice(0, 220)}...`
          : d.redacted_for_search,
      injection_detected: d.injection_detected,
      pii_redacted: d.pii_redacted,
    }));
  }

  public getAll(): UserDocument[] {
    return Array.from(this.docs.values());
  }

  public deleteDocument(docId: string): boolean {
    return this.docs.delete(docId);
  }
}

export const documentManager = new DocumentManager();
