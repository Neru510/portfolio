"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
    const pathname = usePathname();
    const [visible, setVisible] = useState(true);
    const lastScrollY = useRef(0);
    const linkStyle =
        "text-[#8b2f1c] hover:text-[#d45a2a] transition Alexandria-medium hover:Alexandria-bold w-[110px] inline-block text-center drop-shadow-[0_1px_2px_rgba(255,245,210,0.45)]";

    useEffect(() => {
        lastScrollY.current = window.scrollY;
        const onScroll = () => {
            const current = window.scrollY;
            if (current < 10) {
                setVisible(true);
            } else if (current > lastScrollY.current + 5) {
                setVisible(false);
            } else if (current < lastScrollY.current - 5) {
                setVisible(true);
            }
            lastScrollY.current = current;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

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
        <nav className={`fixed top-0 z-50 flex w-full justify-center bg-transparent py-6 backdrop-blur-md transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"}`}>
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
                    <Link href="/#experiences" className={linkStyle} onClick={handleSectionClick("experiences")}>
                        Expériences
                    </Link>
                </li>
                <li>
                    <Link href="/#formations" className={linkStyle} onClick={handleSectionClick("formations")}>
                        Formations
                    </Link>
                </li>
                <li>
                    <Link href="/#contact" className={linkStyle} onClick={handleSectionClick("contact")}>
                        Me contacter
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
