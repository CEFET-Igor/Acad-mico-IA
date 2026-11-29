import { FormEvent, useEffect, useState } from "react";
import { AcademicProfile, ProfileOptions } from "../types";

interface ProfileViewProps {
  profile: AcademicProfile;
  options: ProfileOptions | null;
  onSaveProfile: (profile: AcademicProfile) => void;
  onResetProfile: () => void;
}

export function ProfileView({
  profile,
  options,
  onSaveProfile,
  onResetProfile,
}: ProfileViewProps) {
  const [draft, setDraft] = useState<AcademicProfile>(profile);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    setDraft(profile);
  }, [profile]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSaveProfile(draft);
    setFeedback(
      "Perfil acadêmico atualizado. O calendário e as interpretações do assistente já refletem as novas configurações."
    );
  }

  function handleReset() {
    onResetProfile();
    setFeedback(
      "Perfil restaurado para Engenharia Elétrica (Campus Nova Gameleira — Graduação — 2026/2)."
    );
  }

  const safeOptions: ProfileOptions = options ?? {
    institutions: ["CEFET-MG"],
    campuses: ["Nova Gameleira", "Nova Suíça", "Gameleira", "Outro Campus"],
    courses: [
      "Engenharia Elétrica",
      "Engenharia Mecânica",
      "Engenharia de Computação",
      "Outro Curso",
    ],
    levels: ["Graduação", "Ensino Técnico", "Pós-Graduação"],
    semesters: ["2026/1", "2026/2", "2027/1"],
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h3 className="text-lg font-bold text-[#0F294A]">
          Configurações do Perfil Acadêmico
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          O assistente e o calendário acadêmico adaptam dinamicamente a
          interpretação das normas, vigência de documentos e prazos conforme o
          perfil configurado abaixo.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Instituição
              <select
                value={draft.institution}
                onChange={(e) =>
                  setDraft({ ...draft, institution: e.target.value })
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
              >
                {safeOptions.institutions.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Campus
              <select
                value={draft.campus}
                onChange={(e) => setDraft({ ...draft, campus: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
              >
                {safeOptions.campuses.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Curso
              <select
                value={draft.course}
                onChange={(e) => setDraft({ ...draft, course: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
              >
                {safeOptions.courses.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Nível de ensino
              <select
                value={draft.level}
                onChange={(e) => setDraft({ ...draft, level: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#0F294A] focus:outline-none"
              >
                {safeOptions.levels.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-medium text-[#0F294A]">
              Ano e semestre letivo
              <select
                value={draft.semester}
                onChange={(e) =>
                  setDraft({ ...draft, semester: e.target.value })
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm tabular-nums text-slate-900 focus:border-[#0F294A] focus:outline-none"
              >
                {safeOptions.semesters.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
            <button
              type="submit"
              className="rounded-lg bg-[#0F294A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163A66] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Salvar perfil acadêmico
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-medium text-[#0F294A] hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Restaurar padrão (Eng. Elétrica 2026/2)
            </button>
          </div>
        </form>

        {feedback && (
          <div className="mt-4 rounded-lg border border-[#C5D8F0] bg-[#E8F0FA] px-4 py-3 text-sm text-[#0F294A]">
            {feedback}
          </div>
        )}
      </div>
    </div>
  );
}
