import { useEffect, useState } from "react";

export function useLang() {
    const [lang, setLang] = useState(() => localStorage.getItem("lang") === "es" ? "es" : "en");
    const [fading, setFading] = useState(false);

    useEffect(() => {
        document.documentElement.lang = lang;
        document.title = lang === "es" ? "Tomás Aparicio | Ingeniería en Sistemas" : "Tomás Aparicio | Systems Engineering";
    }, [lang]);

    const toggleLang = () => {
        setFading(true);
        setTimeout(() => {
            setLang(l => {
                const next = l === "en" ? "es" : "en";
                localStorage.setItem("lang", next);
                return next;
            });
            setFading(false);
        }, 200);
    };

    return { lang, fading, toggleLang };
}
