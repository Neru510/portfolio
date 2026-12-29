"use client"
import { useState } from "react";
import { projects } from "@/data/projects";
import { subskills } from "@/data/subskills";
import skills from "@/data/skills";
import Skills from "@/app/components/Skills";
import SubSkills from "@/app/components/SubSkills";

export default function Project({ nomProjet }) {
    const [current, setCurrent] = useState(0);
    const project = projects.find(s => s.id === String(nomProjet));
    if (!project) return <div className="text-center text-red-500 py-8">Projet introuvable.</div>;

    const { title, content, images, liens, skills_overview, skills: projectSkills } = project;
    const preuves = images?.preuves || [];

    const groupedSkills = {};
    if (projectSkills && projectSkills.length > 0) {
        projectSkills.forEach(sk => {
            const key = String(sk.idSkill);
            if (!groupedSkills[key]) groupedSkills[key] = [];
            groupedSkills[key].push(sk);
        });
    }

    const linkTypes = ["repo", "depo", "drive"];
    const disclaimer = project.disclaimer;

    return (
        <section className="w-full pt-30 text-[rgba(89,0,0,1)] py-10 px-0">
            <div className="mx-4 md:mx-8 mb-6 rounded-2xl bg-[#ffd969] border border-[#9c391b]/30 shadow-lg px-4 py-3 inline-flex">
                <a href="/portfolio/#projets" className="flex items-center text-[rgba(89,0,0,1)] hover:text-[#9c391b] transition font-medium" aria-label="Retour aux projets">
                    <img src="/portfolio/img/components/arrow-white.svg" width={26} alt="Flèche retour" className="invert sepia hue-rotate-[-10deg] saturate-200" />
                    <span className="p-2">Retour aux projets</span>
                </a>
            </div>

            {disclaimer && disclaimer !== "" && (
                <div className="mx-4 md:mx-8 mb-8 rounded-2xl bg-[#ffd969] border-l-4 border-[#9c391b] text-[rgba(89,0,0,1)] px-6 py-3 shadow-lg max-w-3xl">
                    {disclaimer}
                </div>
            )}

            {liens && linkTypes.some(type => liens[type]) && (
                <div className="flex flex-wrap gap-4 mb-8 px-4 md:px-8">
                    {linkTypes.map(type =>
                        liens[type] ? (
                            <a
                                key={type}
                                href={liens[type]}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center px-4 py-2 bg-[#9c391b] text-[#ffd969] rounded-md shadow-md hover:bg-[#7a2d16] transition font-semibold"
                            >
                                {type.charAt(0).toUpperCase() + type.slice(1)}
                            </a>
                        ) : null
                    )}
                </div>
            )}

            <div className="mx-4 md:mx-8 mb-8 inline-flex items-center gap-4">
                {images?.logo && (
                    <img
                        src={images.logo}
                        alt={`${title} logo`}
                        className="w-14 h-14 object-contain rounded-full border-2 border-[#9c391b] shadow bg-[#f8e5a8]"
                    />
                )}
                <h1 className="text-3xl md:text-4xl font-extrabold text-white [paint-order:stroke_fill] [-webkit-text-stroke:4px_rgba(100,8,8,0.9)] tracking-wide drop-shadow-[0_2px_10px_rgba(255,244,200,0.7)]">{title}</h1>
            </div>

            <div className="prose max-w-none mb-10 mx-4 md:mx-8 rounded-2xl bg-[#ffd969] border border-[#9c391b]/30 shadow-lg p-6 md:p-8 text-[rgba(89,0,0,1)] [&_h2]:text-[#9c391b] [&_h3]:text-[#9c391b] [&_strong]:text-[#9c391b] [&_a]:text-[#9c391b] [&_p]:text-[rgba(89,0,0,1)] [&_li]:text-[rgba(89,0,0,1)]">
                {content}
            </div>

            {preuves && preuves.length > 0 ? (
                <div className="mx-4 md:mx-8 mb-10 rounded-2xl bg-[#ffd969] border border-[#9c391b]/30 shadow-lg p-6 md:p-8">
                    <h2 className="text-3xl font-bold text-[#9c391b] mb-6 text-center">Aperçus du projet</h2>
                    <div className="relative w-full max-w-4xl mx-auto">
                        <div className="overflow-hidden rounded-2xl bg-[#f8e5a8] border border-[#9c391b]/20">
                            <img
                                src={preuves[current]}
                                alt={`Preuve ${current + 1}`}
                                className="w-full h-auto max-h-[70vh] object-contain mx-auto transition-transform duration-500"
                                style={{ display: "block" }}
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                        {preuves.length > 1 && (
                            <>
                                <button
                                    className="absolute top-1/2 left-4 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-[#9c391b] text-[#ffd969] rounded-full shadow-lg hover:bg-[#7a2d16] hover:scale-110 transition-all duration-300 hover:cursor-pointer group"
                                    onClick={() => setCurrent((current - 1 + preuves.length) % preuves.length)}
                                    aria-label="Précédent"
                                >
                                    <svg className="w-5 h-5 transition-transform group-hover:-translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <button
                                    className="absolute top-1/2 right-4 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-[#9c391b] text-[#ffd969] rounded-full shadow-lg hover:bg-[#7a2d16] hover:scale-110 transition-all duration-300 hover:cursor-pointer group"
                                    onClick={() => setCurrent((current + 1) % preuves.length)}
                                    aria-label="Suivant"
                                >
                                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </>
                        )}
                    </div>
                    {preuves.length > 1 && (
                        <div className="flex justify-center mt-6 gap-3">
                            {preuves.map((_, i) => (
                                <button
                                    key={i}
                                    className={`relative h-2 rounded-full transition-all duration-300 hover:cursor-pointer ${i === current ? 'w-8 bg-[#9c391b]' : 'w-2 bg-[#9c391b]/25 hover:bg-[#9c391b]/50'}`}
                                    onClick={() => setCurrent(i)}
                                    aria-label={`Voir l'aperçu ${i + 1}`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="mx-4 md:mx-8 mb-10 rounded-2xl bg-[#ffd969] border border-[#9c391b]/30 shadow-lg p-6 md:p-8">
                    <h2 className="text-3xl font-bold text-[#9c391b] mb-6 text-center">Aperçus du projet</h2>
                    <div className="w-full max-w-4xl mx-auto h-64 flex items-center justify-center bg-[#f8e5a8] rounded-2xl border border-[#9c391b]/20">
                        <p className="text-[rgba(89,0,0,0.7)]">Aucune image disponible pour ce projet.</p>
                    </div>
                </div>
            )}

            {skills_overview && skills_overview.length > 0 && (
                <div className="mx-4 md:mx-8 mb-10 rounded-2xl bg-[#ffd969] border border-[#9c391b]/30 shadow-lg p-6 md:p-8">
                    <h2 className="text-3xl font-bold text-[#9c391b] mb-4">Compétences ISI mobilisées</h2>
                    <div className="flex flex-wrap gap-2">
                        {skills_overview.map((id) => <Skills key={id} id={id} />)}
                    </div>
                </div>
            )}

            {projectSkills && projectSkills.length > 0 && (
                <div className="mx-4 md:mx-8 mb-10 rounded-2xl bg-[#ffd969] border border-[#9c391b]/30 shadow-lg p-6 md:p-8">
                    <h2 className="text-3xl font-bold text-[#9c391b] mb-6">Détail des compétences</h2>
                    <div className="space-y-8">
                        {Object.keys(groupedSkills).sort((a, b) => a - b).map((idSkill) => {
                            const bloc = subskills[idSkill];
                            const blocMeta = skills.find((s) => s.id === String(idSkill));
                            return (
                                <div key={idSkill} className="mb-8">
                                    <div className="mb-4 rounded-xl bg-[rgba(156,57,27,0.12)] border border-[#9c391b]/20 px-4 py-3">
                                        <h3 className="text-xl font-bold text-[#9c391b] mb-1">
                                            {blocMeta ? `${blocMeta.code} — ${blocMeta.nom}` : `Bloc ${idSkill}`}
                                        </h3>
                                        {blocMeta && <p className="text-sm text-[rgba(89,0,0,0.85)]">{blocMeta.descr}</p>}
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {groupedSkills[idSkill].map((sk, idx) => (
                                            <SubSkills
                                                key={`${sk.idSubSkill}-${idx}`}
                                                idSkill={sk.idSkill}
                                                idSubSkill={sk.idSubSkill}
                                                justification={sk.justification}
                                                level={sk.level}
                                            />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </section>
    );
}
