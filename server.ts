import * as cheerio from "cheerio";
import "dotenv/config";
import express from "express";
import multer from "multer";
import dns from "node:dns/promises";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { calendarService } from "./src/server/calendarEngine.ts";
import {
  APP_NAME,
  APP_VERSION,
  type AcademicProfile,
  DEFAULT_PROFILE,
  OFFICIAL_SOURCES,
  PROFILE_OPTIONS,
  TIMEZONE_SP,
  getSpDateParts,
} from "./src/server/config.ts";
import { documentManager } from "./src/server/documentManager.ts";
import { AcademicRAGAssistant } from "./src/server/ragEngine.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "2mb" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
});

const ragAssistant = new AcademicRAGAssistant(documentManager);

function sanitizeProfile(raw: Partial<AcademicProfile> | undefined): AcademicProfile {
  return {
    institution:
      typeof raw?.institution === "string" && raw.institution.trim()
        ? raw.institution.trim()
        : DEFAULT_PROFILE.institution,
    campus:
      typeof raw?.campus === "string" && raw.campus.trim()
        ? raw.campus.trim()
        : DEFAULT_PROFILE.campus,
    course:
      typeof raw?.course === "string" && raw.course.trim()
        ? raw.course.trim()
        : DEFAULT_PROFILE.course,
    level:
      typeof raw?.level === "string" && raw.level.trim()
        ? raw.level.trim()
        : DEFAULT_PROFILE.level,
    semester:
      typeof raw?.semester === "string" && raw.semester.trim()
        ? raw.semester.trim()
        : DEFAULT_PROFILE.semester,
  };
}

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    app: APP_NAME,
    version: APP_VERSION,
    server_time_sp: getSpDateParts().brDateTime,
    timezone: TIMEZONE_SP,
  });
});

app.get("/api/profile/config", (_req, res) => {
  res.json({
    default_profile: DEFAULT_PROFILE,
    options: PROFILE_OPTIONS,
    official_sources: OFFICIAL_SOURCES,
  });
});

app.get("/api/calendar", (req, res) => {
  const profile = sanitizeProfile({
    institution: req.query.institution as string | undefined,
    campus: req.query.campus as string | undefined,
    course: req.query.course as string | undefined,
    level: req.query.level as string | undefined,
    semester: req.query.semester as string | undefined,
  });
  res.json(calendarService.getCalendarForProfile(profile));
});

app.post("/api/calendar/refresh", async (req, res) => {
  const profile = sanitizeProfile(req.body);
  const report = await calendarService.refreshFromOfficialSources();
  const calendar = calendarService.getCalendarForProfile(profile);
  res.json({
    refresh_report: report,
    calendar,
  });
});

app.get("/api/documents", (_req, res) => {
  res.json({ documents: documentManager.listDocuments() });
});

function isBlockedIp(ip: string): boolean {
  const normalized = ip.toLowerCase();
  if (normalized.startsWith("::ffff:")) {
    return isBlockedIp(normalized.slice(7));
  }
  const version = net.isIP(normalized);
  if (version === 4) {
    const parts = normalized.split(".").map((n) => Number(n));
    if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return true;
    const [a, b] = parts;
    if (a === 0) return true; // 0.0.0.0/8
    if (a === 10) return true; // 10.0.0.0/8
    if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
    if (a === 127) return true; // 127.0.0.0/8 loopback
    if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local / metadata
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
    if (a === 192 && b === 168) return true; // 192.168.0.0/16
    if (a >= 224) return true; // multicast & reserved
    return false;
  }
  if (version === 6) {
    if (normalized === "::" || normalized === "::1") return true;
    if (normalized.startsWith("fc") || normalized.startsWith("fd")) return true; // fc00::/7 ULA
    if (
      normalized.startsWith("fe8") ||
      normalized.startsWith("fe9") ||
      normalized.startsWith("fea") ||
      normalized.startsWith("feb")
    ) {
      return true; // fe80::/10 link-local
    }
    if (normalized.startsWith("ff")) return true; // multicast
    return false;
  }
  return true;
}

async function assertSafePublicUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error("Endereço URL inválido.");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Apenas endereços http:// ou https:// são permitidos.");
  }
  if (parsed.username || parsed.password) {
    throw new Error("URLs com credenciais embutidas não são permitidas.");
  }

  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "metadata.google.internal"
  ) {
    throw new Error("Host local ou interno não permitido.");
  }

  if (net.isIP(host)) {
    if (isBlockedIp(host)) {
      throw new Error("Endereço IP privado, loopback ou reservado não permitido.");
    }
    return parsed;
  }

  let resolved: Array<{ address: string }>;
  try {
    resolved = await dns.lookup(host, { all: true });
  } catch {
    throw new Error("Não foi possível resolver o domínio informado.");
  }

  if (!resolved.length || resolved.some((r) => isBlockedIp(r.address))) {
    throw new Error("O domínio resolve para um endereço interno não permitido.");
  }

  return parsed;
}

async function fetchPublicUrlWithSafeRedirects(rawUrl: string): Promise<{
  finalUrl: string;
  contentType: string;
  buffer: Buffer;
}> {
  let currentUrl = (await assertSafePublicUrl(rawUrl)).toString();

  for (let hop = 0; hop <= 3; hop += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    let resp: Response;
    try {
      resp = await fetch(currentUrl, {
        signal: controller.signal,
        redirect: "manual",
        headers: { "User-Agent": "AcademicoIA-CEFETMG/1.0" },
      });
    } finally {
      clearTimeout(timer);
    }

    if (resp.status >= 300 && resp.status < 400) {
      const loc = resp.headers.get("location");
      if (!loc) {
        throw new Error(`Redirecionamento inválido (HTTP ${resp.status}).`);
      }
      const nextUrl = new URL(loc, currentUrl).toString();
      currentUrl = (await assertSafePublicUrl(nextUrl)).toString();
      continue;
    }

    if (!resp.ok) {
      throw new Error(`Falha ao acessar a URL (HTTP ${resp.status}).`);
    }

    const contentLength = Number(resp.headers.get("content-length") || "0");
    if (contentLength > 15 * 1024 * 1024) {
      throw new Error("O conteúdo remoto excede o limite de 15 MB.");
    }

    const arrayBuf = await resp.arrayBuffer();
    if (arrayBuf.byteLength > 15 * 1024 * 1024) {
      throw new Error("O conteúdo remoto excede o limite de 15 MB.");
    }

    return {
      finalUrl: currentUrl,
      contentType: (resp.headers.get("content-type") || "").toLowerCase(),
      buffer: Buffer.from(arrayBuf),
    };
  }

  throw new Error("Muitos redirecionamentos ao acessar a URL.");
}

app.post(
  "/api/documents/upload",
  upload.fields([
    { name: "file", maxCount: 20 },
    { name: "files", maxCount: 20 },
  ]),
  async (req, res) => {
    const fileMap = (req.files ?? {}) as Record<string, Express.Multer.File[]>;
    const uploadedFiles = [
      ...(fileMap.file ?? []),
      ...(fileMap.files ?? []),
    ];

    if (uploadedFiles.length === 0) {
      res
        .status(400)
        .json({ detail: "Por favor, envie ao menos um arquivo no formato PDF (.pdf)." });
      return;
    }

    const invalid = uploadedFiles.find(
      (f) => !f.originalname.toLowerCase().endsWith(".pdf")
    );
    if (invalid) {
      res.status(400).json({
        detail: `O arquivo "${invalid.originalname}" não está no formato PDF (.pdf).`,
      });
      return;
    }

    const category =
      typeof req.body?.category === "string" && req.body.category.trim()
        ? req.body.category.trim()
        : "Comunicado acadêmico";

    const docs = [];
    for (const file of uploadedFiles) {
      const doc = await documentManager.addPdf(
        file.originalname,
        file.buffer,
        category
      );
      docs.push({
        doc_id: doc.doc_id,
        title: doc.title,
        category: doc.category,
        doc_type: doc.doc_type,
        uploaded_at: doc.uploaded_at,
        char_count: doc.raw_char_count,
        chunk_count: doc.chunks.length,
        injection_detected: doc.injection_detected,
        pii_redacted: doc.pii_redacted,
      });
    }

    res.json({
      message:
        docs.length === 1
          ? "PDF processado com sucesso como contexto complementar."
          : `${docs.length} PDFs processados com sucesso como contexto complementar.`,
      document: docs[0],
      documents: docs,
    });
  }
);

app.post("/api/documents/urls", async (req, res) => {
  const category =
    typeof req.body?.category === "string" && req.body.category.trim()
      ? req.body.category.trim()
      : "Comunicado acadêmico";

  let rawUrls: string[] = [];
  if (Array.isArray(req.body?.urls)) {
    rawUrls = req.body.urls
      .filter((u: unknown): u is string => typeof u === "string")
      .map((u: string) => u.trim())
      .filter(Boolean);
  } else if (typeof req.body?.urls === "string") {
    rawUrls = req.body.urls
      .split(/\r?\n/)
      .map((u: string) => u.trim())
      .filter(Boolean);
  }

  const uniqueUrls = Array.from(new Set(rawUrls));
  if (uniqueUrls.length === 0) {
    res
      .status(400)
      .json({ detail: "Informe ao menos uma URL válida (uma por linha)." });
    return;
  }
  if (uniqueUrls.length > 20) {
    res
      .status(400)
      .json({ detail: "É possível importar no máximo 20 URLs por vez." });
    return;
  }

  const imported: Array<Record<string, unknown>> = [];
  const failed: Array<{ url: string; error: string }> = [];

  for (const rawUrl of uniqueUrls) {
    try {
      const { finalUrl, contentType, buffer } =
        await fetchPublicUrlWithSafeRedirects(rawUrl);

      const isPdf =
        contentType.includes("application/pdf") ||
        finalUrl.toLowerCase().split("?")[0].endsWith(".pdf");

      if (isPdf) {
        const pathname = new URL(finalUrl).pathname;
        const filename = decodeURIComponent(
          pathname.split("/").filter(Boolean).pop() || finalUrl
        );
        const doc = await documentManager.addUrlPdf(
          filename,
          finalUrl,
          buffer,
          category
        );
        imported.push({
          doc_id: doc.doc_id,
          title: doc.title,
          category: doc.category,
          doc_type: doc.doc_type,
          source_url: doc.source_url,
          uploaded_at: doc.uploaded_at,
          char_count: doc.raw_char_count,
          chunk_count: doc.chunks.length,
          injection_detected: doc.injection_detected,
          pii_redacted: doc.pii_redacted,
        });
      } else if (
        contentType.includes("text/html") ||
        contentType.includes("application/xhtml+xml") ||
        contentType.includes("text/plain") ||
        contentType === ""
      ) {
        const rawString = buffer.toString("utf-8");
        let extractedTitle = finalUrl;
        let extractedText = rawString;

        if (
          contentType.includes("text/html") ||
          contentType.includes("application/xhtml+xml") ||
          /<html[\s>]/i.test(rawString)
        ) {
          const $ = cheerio.load(rawString);
          $("script, style, noscript, svg, iframe").remove();
          const pageTitle = $("title").first().text().trim();
          if (pageTitle) extractedTitle = pageTitle;
          extractedText = $("body").text().replace(/\s+/g, " ").trim();
        }

        if (!extractedText.trim()) {
          throw new Error("A página não retornou conteúdo textual legível.");
        }

        const doc = documentManager.addUrlText(
          extractedTitle,
          finalUrl,
          extractedText,
          category
        );
        imported.push({
          doc_id: doc.doc_id,
          title: doc.title,
          category: doc.category,
          doc_type: doc.doc_type,
          source_url: doc.source_url,
          uploaded_at: doc.uploaded_at,
          char_count: doc.raw_char_count,
          chunk_count: doc.chunks.length,
          injection_detected: doc.injection_detected,
          pii_redacted: doc.pii_redacted,
        });
      } else {
        throw new Error(`Tipo de conteúdo não suportado (${contentType}).`);
      }
    } catch (err) {
      failed.push({
        url: rawUrl,
        error: err instanceof Error ? err.message : "Erro ao importar URL.",
      });
    }
  }

  if (imported.length === 0) {
    res.status(400).json({
      detail: failed[0]?.error || "Não foi possível importar as URLs informadas.",
      imported,
      failed,
    });
    return;
  }

  res.json({
    message: `${imported.length} documento(s) importado(s) por URL.`,
    imported,
    failed,
  });
});

app.post("/api/documents/text", (req, res) => {
  const title = typeof req.body?.title === "string" ? req.body.title : "";
  const category =
    typeof req.body?.category === "string" && req.body.category.trim()
      ? req.body.category.trim()
      : "Comunicado acadêmico";
  const content = typeof req.body?.content === "string" ? req.body.content : "";

  if (!content.trim()) {
    res
      .status(400)
      .json({ detail: "O conteúdo do texto complementar não pode estar vazio." });
    return;
  }

  const doc = documentManager.addText(title, content, category);
  res.json({
    message: "Texto complementar registrado com sucesso.",
    document: {
      doc_id: doc.doc_id,
      title: doc.title,
      category: doc.category,
      doc_type: doc.doc_type,
      uploaded_at: doc.uploaded_at,
      char_count: doc.raw_char_count,
      chunk_count: doc.chunks.length,
      injection_detected: doc.injection_detected,
      pii_redacted: doc.pii_redacted,
    },
  });
});

app.delete("/api/documents/:docId", (req, res) => {
  const removed = documentManager.deleteDocument(req.params.docId);
  if (!removed) {
    res.status(404).json({ detail: "Documento não encontrado." });
    return;
  }
  res.json({ message: "Documento removido com sucesso." });
});

app.post("/api/chat", async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message : "";
  if (!message.trim()) {
    res.status(400).json({ detail: "Digite uma pergunta acadêmica." });
    return;
  }

  const profile = sanitizeProfile(req.body?.profile);
  const history = Array.isArray(req.body?.history) ? req.body.history : undefined;
  const activeDocIds = Array.isArray(req.body?.active_doc_ids)
    ? req.body.active_doc_ids.filter((id: unknown): id is string => typeof id === "string")
    : undefined;

  const response = await ragAssistant.answer(
    message,
    profile,
    history,
    activeDocIds
  );
  res.json(response);
});

app.use(
  (
    err: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
      res
        .status(400)
        .json({ detail: "O arquivo PDF excede o limite de 15 MB." });
      return;
    }
    res.status(500).json({
      detail: err instanceof Error ? err.message : "Erro interno no servidor.",
    });
  }
);

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Acadêmico IA rodando em http://0.0.0.0:${PORT}`);
  });
}

startServer();
