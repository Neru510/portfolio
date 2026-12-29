"use client";

import { useState } from "react";
import skills from "@/data/skills";

export default function Skills({ id }) {
    const [hover, setHover] = useState(false);
    const skill = skills.find((s) => s.id === String(id));
    if (!skill) return null;

    return (
        <div className="relative inline-block" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
            <div
                className="rounded-md flex items-center justify-center text-gray-100 text-[10px] font-light cursor-default transition-all duration-300 shadow px-3 py-1"
                style={{ backgroundColor: skill.color }}
            >
                <span className="select-none font-normal italic opacity-90">#{skill.code} {skill.nom}</span>
            </div>
            {hover && (
                <div className="absolute left-0 top-full mt-2 z-50 w-72 rounded-lg border border-[#9c391b]/40 bg-[#ffd969] p-3 text-xs text-gray-200 shadow-xl">
                    <div className="font-semibold text-[#9c391b] mb-1">{skill.code} — {skill.nom}</div>
                    <div className="leading-relaxed text-gray-300">{skill.descr}</div>
                </div>
            )}
        </div>
    );
}
