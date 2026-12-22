import { useEffect } from "react";

export function useSakana(rootId, sakanaImg) {
    useEffect(() => {
        if (!sakanaImg) return;
        const root = document.getElementById(rootId);
        const hidden = window.matchMedia("(max-width: 1280px), (prefers-reduced-motion: reduce)");
        let widget;

        function stop() {
            widget?.unmount();
            widget = undefined;
        }

        function sync() {
            if (hidden.matches) return stop();
            if (widget || !root) return;
            const Sakana = window.SakanaWidget;
            if (!Sakana) {
                console.error("Sakana 2.7.0 no está disponible en la preview local.");
                return;
            }
            const char = Sakana.getCharacter("takina");
            char.image = sakanaImg;
            Sakana.registerCharacter("custom", char);
            // Sakana reemplaza su nodo de montaje. React conserva el contenedor exterior.
            const target = document.createElement("div");
            root.replaceChildren(target);
            widget = new Sakana({ character: "custom", draggable: true, controls: false }).mount(target);
        }

        hidden.addEventListener("change", sync);
        sync();
        return () => {
            hidden.removeEventListener("change", sync);
            stop();
        };
    }, [rootId, sakanaImg]);
}
