import { useCallback, useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { AssistantView } from "./components/AssistantView";
import { CalendarView } from "./components/CalendarView";
import { DocumentsView, UrlImportResult } from "./components/DocumentsView";
import { ProfileView } from "./components/ProfileView";
import { Sidebar } from "./components/Sidebar";
import { TextModal } from "./components/TextModal";
import {
  AcademicProfile,
  ChatResponsePayload,
  Conversation,
  OfficialSource,
  ProfileOptions,
  UserDocumentItem,
  ViewKey,
} from "./types";

const STORAGE_PROFILE_KEY = "academico_ia_profile_v1";
const STORAGE_CONVS_KEY = "academico_ia_conversations_v1";

const DEFAULT_PROFILE: AcademicProfile = {
  institution: "CEFET-MG",
  campus: "Nova Gameleira",
  course: "Engenharia Elétrica",
  level: "Graduação",
  semester: "2026/2",
};

function createInitialConversation(): Conversation {
  return {
    id: `conv_${Date.now()}`,
    title: "Nova orientação acadêmica",
    messages: [],
  };
}

const VIEW_META: Record<ViewKey, { title: string; subtitle: string }> = {
  assistant: {
    title: "Assistente Inteligente",
    subtitle:
      "Orientação acadêmica fundamentada nas fontes oficiais do CEFET-MG",
  },
  calendar: {
    title: "Calendário Acadêmico",
    subtitle:
      "Eventos e prazos classificados deterministicamente no fuso America/Sao_Paulo",
  },
  documents: {
    title: "Documentos Complementares",
    subtitle:
      "PDFs e textos enviados pelo usuário e relação das fontes oficiais",
  },
  profile: {
    title: "Perfil Acadêmico",
    subtitle: "Configure instituição, campus, curso, nível e semestre letivo",
  },
};

export default function App() {
  const [activeView, setActiveView] = useState<ViewKey>("assistant");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [textModalOpen, setTextModalOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const [profile, setProfile] = useState<AcademicProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROFILE_KEY);
      if (saved) return JSON.parse(saved) as AcademicProfile;
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROFILE;
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CONVS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Conversation[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [createInitialConversation()];
  });

  const [activeConversationId, setActiveConversationId] = useState<string>(
    () => conversations[0]?.id ?? createInitialConversation().id
  );

  const [profileOptions, setProfileOptions] = useState<ProfileOptions | null>(
    null
  );
  const [officialSources, setOfficialSources] = useState<OfficialSource[]>([]);
  const [userDocuments, setUserDocuments] = useState<UserDocumentItem[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONVS_KEY, JSON.stringify(conversations));
    } catch {
      // ignore storage errors
    }
  }, [conversations]);

  const loadDocuments = useCallback(async () => {
    const resp = await fetch("/api/documents");
    const json = await resp.json();
    setUserDocuments(json.documents ?? []);
  }, []);

  useEffect(() => {
    async function init() {
      const [cfgResp, docsResp] = await Promise.all([
        fetch("/api/profile/config"),
        fetch("/api/documents"),
      ]);
      const cfg = await cfgResp.json();
      setProfileOptions(cfg.options ?? null);
      setOfficialSources(cfg.official_sources ?? []);

      const docs = await docsResp.json();
      setUserDocuments(docs.documents ?? []);
    }
    void init();
  }, []);

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) ??
    conversations[0];

  function handleNewChat() {
    const fresh = createInitialConversation();
    setConversations((prev) => [fresh, ...prev]);
    setActiveConversationId(fresh.id);
    setActiveView("assistant");
    setMobileMenuOpen(false);
  }

  function handleSelectConversation(id: string) {
    setActiveConversationId(id);
    setActiveView("assistant");
    setMobileMenuOpen(false);
  }

  function handleDeleteConversation(id: string) {
    setConversations((prev) => {
      const remaining = prev.filter((c) => c.id !== id);
      const nextList =
        remaining.length > 0 ? remaining : [createInitialConversation()];
      if (id === activeConversationId) {
        setActiveConversationId(nextList[0].id);
      }
      return nextList;
    });
  }

  async function handleSendQuestion(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const targetId = activeConversation.id;
    const userMsgId = `u_${Date.now()}`;

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== targetId) return c;
        const nextTitle =
          c.messages.length === 0
            ? trimmed.length > 42
              ? `${trimmed.slice(0, 42)}...`
              : trimmed
            : c.title;
        return {
          ...c,
          title: nextTitle,
          messages: [
            ...c.messages,
            { id: userMsgId, role: "user", text: trimmed },
          ],
        };
      })
    );

    setIsSearching(true);
    try {
      const historyPayload = activeConversation.messages
        .slice(-6)
        .map((m) => ({ role: m.role, text: m.text ?? "" }));

      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          profile,
          history: historyPayload,
          active_doc_ids: userDocuments.map((d) => d.doc_id),
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.detail || "Erro ao consultar assistente.");
      }

      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: `a_${Date.now()}`,
                    role: "assistant",
                    payload: data as ChatResponsePayload,
                  },
                ],
              }
            : c
        )
      );
    } catch (err) {
      const errMsg =
        err instanceof Error ? err.message : "Erro ao consultar servidor.";
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: `a_${Date.now()}`,
                    role: "assistant",
                    payload: {
                      found: false,
                      is_simple: true,
                      queried_at: new Date().toLocaleString("pt-BR"),
                      searched_sources: [],
                      profile_warnings: [],
                      answer_text: `Erro ao consultar o servidor: ${errMsg}`,
                      clarifying_questions: [],
                      structured_fields: null,
                      conflicts: [],
                      official_references: [],
                      user_document_references: [],
                    },
                  },
                ],
              }
            : c
        )
      );
    } finally {
      setIsSearching(false);
    }
  }

  async function handleUploadPdf(file: File, category: string) {
    await handleUploadPdfs([file], category);
  }

  async function handleUploadPdfs(files: File[], category: string) {
    const form = new FormData();
    files.forEach((file) => form.append("files", file));
    form.append("category", category);
    const resp = await fetch("/api/documents/upload", {
      method: "POST",
      body: form,
    });
    const data = await resp.json();
    if (!resp.ok) {
      throw new Error(data.detail || "Erro ao enviar PDF(s).");
    }
    await loadDocuments();
  }

  async function handleAddText(title: string, category: string, content: string) {
    const resp = await fetch("/api/documents/text", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, category, content }),
    });
    const data = await resp.json();
    if (!resp.ok) {
      throw new Error(data.detail || "Erro ao salvar texto.");
    }
    await loadDocuments();
  }

  async function handleImportUrls(
    urls: string,
    category: string
  ): Promise<UrlImportResult> {
    const resp = await fetch("/api/documents/urls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ urls, category }),
    });
    const data = await resp.json();
    if (!resp.ok) {
      throw new Error(data.detail || "Erro ao importar URLs.");
    }
    await loadDocuments();
    return data as UrlImportResult;
  }

  async function handleDeleteDocument(docId: string) {
    await fetch(`/api/documents/${docId}`, { method: "DELETE" });
    await loadDocuments();
  }

  const meta = VIEW_META[activeView];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F4F6F9]">
      <Sidebar
        activeView={activeView}
        onSelectView={(view) => {
          setActiveView(view);
          setMobileMenuOpen(false);
        }}
        onNewChat={handleNewChat}
        conversations={conversations}
        activeConversationId={activeConversation.id}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
        docCount={userDocuments.length}
        profile={profile}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex items-center justify-between gap-6 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg bg-[#0F294A] p-2 text-white lg:hidden cursor-pointer"
              aria-label="Abrir menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-[#0F294A] sm:text-lg">
                {meta.title}
              </h2>
              <p className="hidden truncate text-xs text-slate-500 sm:block">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-2 text-xs font-medium text-[#0F294A] md:flex whitespace-nowrap">
            <span>{profile.course}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{profile.level}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="font-mono tabular-nums">{profile.semester}</span>
          </div>
        </header>

        <div
          className={`flex-1 ${
            activeView === "assistant" ? "overflow-hidden" : "overflow-y-auto"
          }`}
        >
          {activeView === "assistant" && (
            <AssistantView
              messages={activeConversation.messages}
              isSearching={isSearching}
              userDocuments={userDocuments}
              onSendQuestion={handleSendQuestion}
              onUploadPdf={handleUploadPdf}
              onOpenTextModal={() => setTextModalOpen(true)}
            />
          )}

          {activeView === "calendar" && (
            <div className="p-4 sm:p-8">
              <CalendarView profile={profile} />
            </div>
          )}

          {activeView === "documents" && (
            <div className="p-4 sm:p-8">
              <DocumentsView
                documents={userDocuments}
                officialSources={officialSources}
                onUploadPdfs={handleUploadPdfs}
                onAddText={handleAddText}
                onImportUrls={handleImportUrls}
                onDeleteDocument={handleDeleteDocument}
              />
            </div>
          )}

          {activeView === "profile" && (
            <div className="p-4 sm:p-8">
              <ProfileView
                profile={profile}
                options={profileOptions}
                onSaveProfile={(next) => setProfile(next)}
                onResetProfile={() => setProfile(DEFAULT_PROFILE)}
              />
            </div>
          )}
        </div>
      </main>

      <TextModal
        open={textModalOpen}
        onClose={() => setTextModalOpen(false)}
        onSubmit={handleAddText}
      />
    </div>
  );
}
