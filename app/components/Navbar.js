"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const linkStyle =
        "text-white hover:[color:#D49C6A] transition Alexandria-medium hover:Alexandria-bold w-[110px] inline-block text-center";

    const handleHomeClick = (e) => {
        if (pathname === "/") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            window.history.replaceState(null, "", window.location.pathname);
        }
    };

    const handleSectionClick = (id) => (e) => {
        if (pathname === "/") {
            e.preventDefault();
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
                window.history.replaceState(null, "", `#${id}`);
            }
        }
    };

    return (
        <nav className="fixed w-full flex justify-center py-6 top-0 z-50 backdrop-blur-md bg-transparent">
            <ul className="flex space-x-8 rounded-full px-8 py-3 ">
                <li>
                    <Link href="/" className={linkStyle} onClick={handleHomeClick}>
                        Home
                    </Link>
                </li>
                <li>
                    <Link href="/#about" className={linkStyle} onClick={handleSectionClick("about")}>
                        À propos
                    </Link>
                </li>
                <li>
                    <Link href="/#projets" className={linkStyle} onClick={handleSectionClick("projets")}>
                        Projets
                    </Link>
                </li>
                <li>
                    <Link href="/#contact" className={linkStyle} onClick={handleSectionClick("contact")}>
                        Me contacter
                    </Link>
                </li>
                <li>
                    <Link href="/apprentissage" className={linkStyle}>
                        Portfolio d'apprentissage
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
