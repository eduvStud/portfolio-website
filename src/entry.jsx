import { useEffect, useRef, useState } from "react";
import "./styles/entry.css";

const STORAGE_KEY = "ve-entered";

const EntryGate = ({ onEnter }) => {
    const [progress, setProgress] = useState(0);
    const [loaded, setLoaded] = useState(false);
    const [leaving, setLeaving] = useState(false);
    const heroImgRef = useRef(null);

    useEffect(() => {
        const img = new Image();
        img.src = "/media/hero-dutch-floral.jpg";
        heroImgRef.current = img;
    }, []);

    useEffect(() => {
        let cancelled = false;

        const tick = () => {
            if (cancelled) return;
            setProgress((current) => {
                // fast to 70, slower creep to 92, snap to 100
                let next;
                if (current < 70) next = current + Math.random() * 9 + 4;
                else if (current < 92) next = current + Math.random() * 3 + 1;
                else next = 100;

                next = Math.min(100, next);
                if (next >= 100) {
                    window.setTimeout(() => {
                        if (!cancelled) setLoaded(true);
                    }, 350);
                    return 100;
                }
                window.setTimeout(tick, 90 + Math.random() * 160);
                return next;
            });
        };

        const start = window.setTimeout(tick, 300);
        return () => {
            cancelled = true;
            window.clearTimeout(start);
        };
    }, []);

    const handleContinue = () => {
        if (leaving) return;
        setLeaving(true);
        window.sessionStorage.setItem(STORAGE_KEY, "1");
        document.body.classList.add("has-entered");
        if (onEnter) onEnter();
        window.setTimeout(() => {
            const gate = document.getElementById("entry-gate");
            if (gate) gate.remove();
        }, 950);
    };

    const barStyle = {
        width: `${progress}%`,
        backgroundColor: progress >= 100 ? "#d93025" : "#f2a93b",
    };

    return (
        <div id="entry-gate" className={`entry-gate ${leaving ? "is-leaving" : ""}`} role="dialog" aria-label="Loading portfolio">
            <div className="entry-gate__backdrop" aria-hidden="true" />
            <div className="entry-gate__inner">
                <span className="entry-gate__brand">VE. STUDIO</span>
                <span className="entry-gate__eyebrow">Vusani Earl Mulaudzi — Portfolio</span>

                <div className="entry-gate__loader">
                    <div className="entry-gate__bar-track">
                        <div className="entry-gate__bar-fill" style={barStyle} />
                    </div>
                    <div className="entry-gate__readout">
                        <span className="entry-gate__percent">{Math.round(progress)}%</span>
                        <span className="entry-gate__status">
                            {progress >= 100 ? "Ready" : "Preparing the gallery"}
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    className={`entry-gate__continue ${loaded ? "is-visible" : ""}`}
                    onClick={handleContinue}
                    disabled={!loaded}
                >
                    Continue
                    <span className="entry-gate__arrow" aria-hidden="true">&rarr;</span>
                </button>

                <span className="entry-gate__hint">
                    Better experienced on large screens
                </span>
            </div>
        </div>
    );
};

export { STORAGE_KEY };
export default EntryGate;
