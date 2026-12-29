import Image from "next/image";

export default function SocialMedia({ tone = "dark" }) {
    let link = '/portfolio/img/components/social-media/';
    const socials = [
        { name: "github", url: "https://github.com/Neru510" },
        { name: "linkedin", url: "https://www.linkedin.com/in/rigauxh" },
        { name: "cv", url: "/portfolio/img/CV_RIGAUX_Heloise.pdf" },
    ];
    const iconClass = tone === "light"
        ? "transition-transform duration-200 will-change-transform transform hover:scale-110"
        : "transition-transform duration-200 will-change-transform transform hover:scale-110 [filter:brightness(0)_invert(1)_drop-shadow(2px_0_0_rgba(100,8,8,0.9))_drop-shadow(-2px_0_0_rgba(100,8,8,0.9))_drop-shadow(0_2px_0_rgba(100,8,8,0.9))_drop-shadow(0_-2px_0_rgba(100,8,8,0.9))] opacity-95 hover:opacity-100";
    return (
        <div className="flex items-center justify-center">
            {socials.map((social) => (
                <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-2"
                >
                    <Image
                        src={`${link}${social.name}.svg`}
                        alt={social.name}
                        width={32}
                        height={32}
                        className={iconClass}
                        unoptimized
                    />
                </a>
            ))}
        </div>
    )
}
