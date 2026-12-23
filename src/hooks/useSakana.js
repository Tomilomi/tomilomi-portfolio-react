import { useEffect } from "react";

export function useSakana(rootId, sakanaImg) {
    useEffect(() => {
        if (!sakanaImg) return;
        if (window.matchMedia("(max-width: 1280px), (prefers-reduced-motion: reduce)").matches) return;
        const cssId = "sakana-css";
        if (!document.getElementById(cssId) && !document.querySelector('link[rel="stylesheet"][href$="/sakana.min.css"]')) {
            const link = document.createElement("link");
            link.id = cssId;
            link.rel = "stylesheet";
            link.href = import.meta.env.BASE_URL + "vendor/sakana-widget/2.7.0/sakana.min.css";
            document.head.appendChild(link);
        }

        const init = () => {
            const root = document.getElementById(rootId);
            if (!root || !window.SakanaWidget) return;
            root.innerHTML = "";
            const char = window.SakanaWidget.getCharacter("takina");
            char.image = sakanaImg;
            window.SakanaWidget.registerCharacter("custom", char);
            new window.SakanaWidget({ character: "custom", draggable: true, controls: false }).mount(`#${rootId}`);
        };

        const scriptId = "sakana-js";
        if (window.SakanaWidget) {
            init();
        } else if (!document.getElementById(scriptId)) {
            const script = document.createElement("script");
            script.id = scriptId;
            script.src = import.meta.env.BASE_URL + "vendor/sakana-widget/2.7.0/sakana.min.js";
            script.onload = init;
            document.body.appendChild(script);
        }
    }, [rootId, sakanaImg]);
}
