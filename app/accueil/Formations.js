export default function Formations() {
    const formations = [
        {
            date: "2026 - 2028",
            title: "Diplôme d'ingénieur — Informatique et Systèmes d'Information (ISI)",
            place: "Université de Technologie de Troyes (UTT)",
            details: [
                "Membre du conseil d'administration (élue étudiante)",
                "Membre de l'association SecUTT",
            ],
        },
        {
            date: "2023 - 2026",
            title: "Bachelor Universitaire de Technologie — Informatique",
            place: "IUT Montpellier-Sète, Université de Montpellier",
            details: [
                "Membre du Bureau des Étudiants Internationaux",
                "Déléguée de classe",
                "Ambassadrice de l’Université",
            ],
        },
        {
            date: "2023",
            title: "Baccalauréat International & Diplôme Bilingue",
            place: "Bonn International School (Allemagne)",
            details: [],
        },
    ];

    return (
        <section className="py-12 px-4 scroll-mt-20" id="formations">
            <h1 className="mb-12 text-center text-4xl font-extrabold tracking-widest text-white [paint-order:stroke_fill] [-webkit-text-stroke:4px_rgba(100,8,8,0.9)] drop-shadow-[0_2px_10px_rgba(255,244,200,0.7)] md:text-5xl">
                Formations
            </h1>

            <div className="mx-auto max-w-4xl space-y-6">
                {formations.map((f) => (
                    <div
                        key={f.title}
                        className="rounded-2xl border border-[#9c391b]/30 bg-[#ffd969] p-6 md:p-8 shadow-lg"
                    >
                        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-[rgba(89,0,0,1)]">{f.title}</h2>
                                <p className="mt-1 text-[#9c391b] font-medium">{f.place}</p>
                            </div>
                            <span className="inline-flex w-fit shrink-0 rounded-full bg-[#9c391b]/15 px-3 py-1 text-xs font-semibold tracking-[0.12em] text-[#9c391b] uppercase">
                                {f.date}
                            </span>
                        </div>
                        {f.details.length > 0 && (
                            <ul className="mt-4 list-disc list-inside space-y-1 text-[rgba(89,0,0,0.9)]">
                                {f.details.map((d) => (
                                    <li key={d}>{d}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
