import skills from "@/data/skills";
import { subskills, masteryLevels } from "@/data/subskills";

export default function SubSkills({ idSkill, idSubSkill, justification, level }) {
    const skill = skills.find((s) => s.id === String(idSkill));
    const bloc = subskills[idSkill];
    if (!skill || !bloc) return null;

    const sub = (bloc.items || []).find((it) => it.id === String(idSubSkill));
    if (!sub) return null;

    const levelLabel = masteryLevels[level] || "À consolider";
    const isTodo = !justification || justification === "À consolider.";

    return (
        <div className={`rounded-xl p-5 mb-2 border shadow-md ${isTodo ? "bg-[rgba(156,57,27,0.45)] border-dashed border-[#ffd969]/35" : "bg-[rgba(156,57,27,0.69)] border-[#ffd969]/25"}`}>
            <div className="flex flex-wrap items-center gap-2 mb-2">
                <h4 className="text-base font-semibold text-white italic">{sub.nom}</h4>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/20 border border-white/20 text-[#ffd969]">{levelLabel}</span>
            </div>
            <p className="text-xs text-white/85 mb-2">{sub.descr}</p>
            <p className={`text-sm rounded p-3 leading-relaxed ${isTodo ? "bg-black/10 text-white/75 italic" : "bg-black/10 text-white/95 font-light"}`}>
                {isTodo ? "À consolider — preuve à apporter dans le cadre des projets/expériences à venir." : justification}
            </p>
        </div>
    );
}
