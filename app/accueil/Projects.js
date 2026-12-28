import { projects } from "@/data/projects";
import Link from "next/link";
import Image from "next/image";

const sortedProjects = [...projects].sort((a, b) => b.date.localeCompare(a.date));

function ProjectCard({ project }) {
    return (
        <Link
            href={`/projets/${project.id}`}
            aria-label={`Voir le projet ${project.title}`}
            className="group inline-block w-full max-w-md text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D49C6A]"
        >
            <div className="relative w-full overflow-hidden rounded-2xl border border-[#D49C6A]/40 bg-[#0f0d0c]/90 shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#D49C6A] group-hover:shadow-[0_12px_40px_rgba(212,156,106,0.18)]">
                <div className="relative h-40 w-full overflow-hidden bg-gray-900">
                    {project.images.preuves?.[0] && (
                        <Image
                            src={project.images.preuves[0]}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 420px"
                            className="transition-transform duration-500 ease-out group-hover:scale-105"
                            style={{ objectFit: "cover", objectPosition: "top" }}
                            unoptimized
                        />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0d0c] via-transparent to-transparent opacity-70" />
                </div>
                <div className="px-5 py-4">
                    <div className="mb-2 flex items-center gap-2">
                        <span className="h-px w-5 bg-[#D49C6A]/70" />
                        <span className="text-xs font-medium tracking-[0.18em] text-[#D49C6A] uppercase">
                            {project.dateLabel}
                        </span>
                    </div>
                    <h2 className="mb-2 text-xl font-bold text-[#f0e2c8] transition-colors duration-300 group-hover:text-[#D49C6A]">
                        {project.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-gray-300/90 line-clamp-2">
                        {project.description}
                    </p>
                </div>
            </div>
        </Link>
    );
}

export default function Projects() {
    return (
        <section className="py-12 px-4 scroll-mt-20" id="projets">
            <h1 className="mb-12 text-center text-4xl font-extrabold tracking-widest text-[#D49C6A] drop-shadow-[0_2px_16px_rgba(212,156,106,0.25)] md:text-5xl">
                Projets
            </h1>

            <div className="relative mx-auto max-w-5xl">
                {/* Ligne continue reliant tous les projets (passe à travers les points) */}
                <div className="pointer-events-none absolute left-4 top-0 bottom-0 w-[3px] -translate-x-1/2 rounded-full bg-[#D49C6A]/15 blur-[2px] md:left-1/2" />
                <div className="pointer-events-none absolute left-4 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#D49C6A]/20 via-[#D49C6A] to-[#D49C6A]/20 md:left-1/2" />

                {sortedProjects.map((project, idx) => {
                    const isLeft = idx % 2 === 0;
                    return (
                        <div key={project.id} className="relative mb-10 flex w-full items-start md:mb-14 md:items-center">
                            {/* Point sur la ligne */}
                            <div className="absolute left-4 top-8 z-10 flex -translate-x-1/2 items-center justify-center md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                                <span className="absolute h-6 w-6 rounded-full bg-[#D49C6A]/15 blur-[2px]" />
                                <span className={`relative block rounded-full border-2 border-[#14110f] bg-[#D49C6A] shadow-[0_0_0_2px_rgba(212,156,106,0.45),0_0_12px_rgba(212,156,106,0.7)] ${idx === 0 ? "h-3.5 w-3.5" : "h-3 w-3"}`} />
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
        </section>
    );
}
