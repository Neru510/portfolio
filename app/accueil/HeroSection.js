import SocialMedia from "@/app/components/Social-Media";
import { alexandria } from "@/app/fonts";

export default function HeroSection() {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center text-center pt-16">
            <div>
                <h1 className={`${alexandria.className} text-[5.5rem] font-extrabold tracking-tight text-white mb-6 [paint-order:stroke_fill] [-webkit-text-stroke:6px_rgba(100,8,8,0.9)] drop-shadow-[0_2px_10px_rgba(255,244,200,0.7)]`}>
                    Héloïse Rigaux
                </h1>

            </div>
            <div>
                <p className="text-2xl text-white font-semibold mb-8 [paint-order:stroke_fill] [-webkit-text-stroke:3px_rgba(100,8,8,0.9)] drop-shadow-[0_1px_4px_rgba(255,244,200,0.7)]">
                    Apprendre pour mieux comprendre,<br />
                    comprendre pour mieux agir.
                </p>

            </div>
            <SocialMedia tone="dark" />
        </section>

    );
}
