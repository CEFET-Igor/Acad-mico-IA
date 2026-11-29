import { useEffect, useState } from "react";
import {
  CalendarDays,
  FileText,
  GraduationCap,
  MessageSquare,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { AcademicProfile, Conversation, ViewKey } from "../types";

interface SidebarProps {
  activeView: ViewKey;
  onSelectView: (view: ViewKey) => void;
  onNewChat: () => void;
  conversations: Conversation[];
  activeConversationId: string;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  docCount: number;
  profile: AcademicProfile;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeView,
  onSelectView,
  onNewChat,
  conversations,
  activeConversationId,
  onSelectConversation,
  onDeleteConversation,
  docCount,
  profile,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [spClock, setSpClock] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("pt-BR", {
          timeZone: "America/Sao_Paulo",
          dateStyle: "short",
          timeStyle: "short",
        }).format(new Date());
        setSpClock(formatted);
      } catch {
        setSpClock("America/Sao_Paulo");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const navItems: Array<{
    key: ViewKey;
    label: string;
    icon: typeof MessageSquare;
    count?: number;
  }> = [
    { key: "assistant", label: "Assistente", icon: MessageSquare },
    { key: "calendar", label: "Calendário acadêmico", icon: CalendarDays },
    { key: "documents", label: "Documentos", icon: FileText, count: docCount },
    { key: "profile", label: "Perfil acadêmico", icon: GraduationCap },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[272px] shrink-0 flex-col bg-[#0F294A] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-sm font-extrabold text-[#0F294A]">
              IA
            </div>
            <div className="min-w-0">
              <div className="truncate text-base font-bold tracking-tight text-white">
                Acadêmico IA
              </div>
              <div className="truncate text-xs text-slate-300">
                CEFET-MG · Orientação
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Fechar menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-3.5 pt-4 pb-2">
          <button
            type="button"
            onClick={onNewChat}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#0F294A] transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Nova conversa
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-3.5 py-2" aria-label="Menu principal">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectView(item.key)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[#1E4D85] text-white font-semibold"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 opacity-90" />
                <span className="truncate">{item.label}</span>
                {item.count !== undefined && (
                  <span className="ml-auto font-mono text-xs tabular-nums text-slate-300">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-3 flex-1 overflow-y-auto border-t border-white/10 px-3.5 pt-3.5 pb-2">
          <div className="px-2 pb-2 text-xs font-medium text-slate-300">
            Histórico de conversas
          </div>
          <div className="flex flex-col gap-1">
            {conversations.map((conv) => {
              const isCurrent = conv.id === activeConversationId;
              return (
                <div
                  key={conv.id}
                  className={`group flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                    isCurrent
                      ? "bg-white/15 text-white font-medium"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectConversation(conv.id)}
                    className="flex min-w-0 flex-1 items-center gap-2 text-left cursor-pointer"
                  >
                    <MessageSquare className="h-3.5 w-3.5 shrink-0 opacity-75" />
                    <span className="truncate">{conv.title}</span>
                  </button>
                  {conversations.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteConversation(conv.id)}
                      className="rounded p-1 text-slate-400 opacity-0 transition-opacity hover:bg-white/10 hover:text-white group-hover:opacity-100 cursor-pointer"
                      aria-label="Excluir conversa"
                      title="Excluir conversa"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-white/10 px-5 py-4 text-xs text-slate-300">
          <div className="font-medium text-white">
            {profile.institution} · {profile.campus}
          </div>
          <div className="mt-0.5 text-slate-300">
            {profile.course} · {profile.level} ·{" "}
            <span className="font-mono tabular-nums">{profile.semester}</span>
          </div>
          <div className="mt-2 font-mono text-[11px] tabular-nums text-slate-400">
            SP: {spClock || "America/Sao_Paulo"}
          </div>
        </div>
      </aside>
    </>
  );
}
