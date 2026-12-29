import { projects } from "@/data/projects";
import Link from "next/link";
import Image from "next/image";

function byDateDesc(a, b) {
    return b.date.localeCompare(a.date);
}

const experiences = projects.filter((p) => p.category === "experience").sort(byDateDesc);
const projets = projects.filter((p) => p.category === "project").sort(byDateDesc);

function ProjectCard({ project }) {
    const cover = project.images?.preuves?.[0] || project.images?.logo;

    return (
        <Link
            href={`/projets/${project.id}`}
            aria-label={`Voir ${project.title}`}
            className="group inline-block w-full max-w-md text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49C6A]"
        >
            <div className="relative w-full overflow-hidden rounded-2xl border border-[#9c391b]/30 bg-[#ffd969] shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#9c391b]/60 group-hover:shadow-[0_12px_40px_rgba(156,57,27,0.2)]">
                <div className="relative h-40 w-full overflow-hidden bg-[#f8e5a8]">
                    {cover ? (
                        <Image
                            src={cover}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 420px"
                            className={`transition-transform duration-500 ease-out group-hover:scale-105 ${project.images?.preuves?.[0] ? "" : "object-contain p-8"}`}
                            style={project.images?.preuves?.[0] ? { objectFit: "cover", objectPosition: "top" } : undefined}
                            unoptimized
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-[#9c391b]/50 text-sm font-medium">
                            {project.type}
                        </div>
                    )}
                </div>
                <div className="px-5 py-4">
                    <div className="mb-2 flex items-center gap-2">
                        <span className="h-px w-5 bg-[#9c391b]/60" />
                        <span className="text-xs font-medium tracking-[0.18em] text-[#9c391b] uppercase">
                            {project.dateLabel}
                        </span>
                    </div>
                    <h2 className="mb-2 text-xl font-bold text-[rgba(89,0,0,1)] transition-colors duration-300 group-hover:text-[#9c391b]">
                        {project.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[rgba(89,0,0,0.85)] line-clamp-2">
                        {project.description}
                    </p>
                </div>
            </div>
        </Link>
    );
}

function Timeline({ items }) {
    return (
        <div className="relative mx-auto max-w-5xl">
            <div className="pointer-events-none absolute left-4 top-0 bottom-0 w-[3px] -translate-x-1/2 rounded-full bg-[#b84a1f]/15 blur-[2px] md:left-1/2" />
            <div className="pointer-events-none absolute left-4 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#b84a1f]/20 via-[#c4521f] to-[#b84a1f]/20 md:left-1/2" />

            {items.map((project, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                    <div key={project.id} className="relative mb-10 flex w-full items-start md:mb-14 md:items-center">
                        <div className="absolute left-4 top-8 z-10 flex -translate-x-1/2 items-center justify-center md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                            <span className="absolute h-6 w-6 rounded-full bg-[#b84a1f]/15 blur-[2px]" />
                            <span className={`relative block rounded-full border-2 border-[#f3d77a] bg-[#c4521f] shadow-[0_0_0_2px_rgba(196,82,31,0.35),0_0_10px_rgba(196,82,31,0.45)] ${idx === 0 ? "h-3.5 w-3.5" : "h-3 w-3"}`} />
                        </div>

                        <div className={`hidden md:block md:w-1/2 ${isLeft ? "pr-12 text-right" : ""}`}>
                            {isLeft && <ProjectCard project={project} />}
                        </div>
                        <div className={`hidden md:block md:w-1/2 ${!isLeft ? "pl-12 text-left" : ""}`}>
                            {!isLeft && <ProjectCard project={project} />}
                        </div>

                        <div className="w-full pl-12 md:hidden">
                            <ProjectCard project={project} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default function Projects() {
    return (
        <>
            <section className="py-12 px-4 scroll-mt-20" id="experiences">
                <h1 className="mb-12 text-center text-4xl font-extrabold tracking-widest text-white [paint-order:stroke_fill] [-webkit-text-stroke:4px_rgba(100,8,8,0.9)] drop-shadow-[0_2px_10px_rgba(255,244,200,0.7)] md:text-5xl">
                    Expériences professionnelles
                </h1>
                <Timeline items={experiences} />
            </section>

            <section className="py-12 px-4 scroll-mt-20" id="projets">
                <h1 className="mb-12 text-center text-4xl font-extrabold tracking-widest text-white [paint-order:stroke_fill] [-webkit-text-stroke:4px_rgba(100,8,8,0.9)] drop-shadow-[0_2px_10px_rgba(255,244,200,0.7)] md:text-5xl">
                    Projets
                </h1>
                <Timeline items={projets} />
            </section>
        </>
    );
}
