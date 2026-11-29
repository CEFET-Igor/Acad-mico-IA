export type ViewKey = "assistant" | "calendar" | "documents" | "profile";

export interface AcademicProfile {
  institution: string;
  campus: string;
  course: string;
  level: string;
  semester: string;
}

export interface ProfileOptions {
  institutions: string[];
  campuses: string[];
  courses: string[];
  levels: string[];
  semesters: string[];
}

export interface OfficialSource {
  id: string;
  title: string;
  url: string;
  type: "pdf" | "html";
  campus: string;
  course: string;
  level: string;
  semester?: string;
  updated_at: string;
}

export interface OfficialReference {
  title: string;
  url: string;
  updated_at: string;
  origin: string;
}

export interface UserDocReference {
  doc_id: string;
  title: string;
  category: string;
  uploaded_at: string;
  excerpt: string;
  origin: string;
}

export interface StructuredFields {
  "1_procedimento"?: string;
  "2_explicacao_resumida"?: string;
  "3_data_inicio"?: string;
  "4_data_termino"?: string;
  "5_situacao_prazo"?: string;
  "6_setor_responsavel"?: string;
  "7_email_contato"?: string;
  "8_plataforma_formulario"?: string;
  "9_documentacao_necessaria"?: string[];
  "10_passo_a_passo"?: string[];
  "11_caso_prazo_terminado"?: string;
  "12_fontes_oficiais"?: string[];
}

export interface ChatResponsePayload {
  found: boolean;
  is_simple: boolean;
  queried_at: string;
  searched_sources: string[];
  profile_warnings: string[];
  answer_text: string;
  clarifying_questions: string[];
  structured_fields: StructuredFields | null;
  conflicts: string[];
  official_references: OfficialReference[];
  user_document_references: UserDocReference[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text?: string;
  payload?: ChatResponsePayload;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
}

export type CalendarStatus =
  | "Futuro"
  | "Em andamento"
  | "Encerrado"
  | "Data não confirmada";

export interface CalendarEventItem {
  id: string;
  name: string;
  category: string;
  start_date: string;
  end_date: string;
  start_date_iso: string | null;
  end_date_iso: string | null;
  status: CalendarStatus;
  source_label: string;
  source_url: string;
  notes: string;
}

export interface CalendarResponse {
  profile: AcademicProfile;
  reference_date: string;
  timezone: string;
  calendar_found: boolean;
  message: string;
  events: CalendarEventItem[];
  last_refreshed_at: string;
  last_refresh_note: string;
}

export interface UserDocumentItem {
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
