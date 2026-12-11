import { forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import "./styles/transition.css";

const TIMING = {
    edgeLeadMs: 90,
    travelMs: 420,
    textInMs: 250,
    holdMs: 1240,
    textOutMs: 220,
};

const TOTAL_MS = TIMING.edgeLeadMs + TIMING.travelMs + TIMING.textInMs + TIMING.holdMs + TIMING.textOutMs + TIMING.travelMs;

const MOBILE_QUERY = "(max-width: 768px), (pointer: coarse)";

const wait = (ms) => new Promise((resolve) => {
    window.setTimeout(resolve, ms);
});

const pickRandomSentence = (sentences, lastIndexRef) => {
    if (!Array.isArray(sentences) || sentences.length === 0) {
        return "";
    }

    if (sentences.length === 1) {
        lastIndexRef.current = 0;
        return sentences[0];
    }

    let nextIndex = Math.floor(Math.random() * sentences.length);
    while (nextIndex === lastIndexRef.current) {
        nextIndex = Math.floor(Math.random() * sentences.length);
    }

    lastIndexRef.current = nextIndex;
    return sentences[nextIndex];
};

const RouteTransitionOverlay = forwardRef(function RouteTransitionOverlay(
    {
        sentences = [],
        accentColor = "#d93025",
    },
    ref
) {
    const [panelState, setPanelState] = useState("ready");
    const [messageState, setMessageState] = useState("hidden");
    const [message, setMessage] = useState("");
    const [isActive, setIsActive] = useState(false);
    const lastSentenceIndexRef = useRef(-1);
    const isRunningRef = useRef(false);
    const timing = useMemo(() => TIMING, []);

    const play = useCallback(
        async (onCovered) => {
            if (isRunningRef.current) {
                return false;
            }

            // Mobile: no overlay — swap content immediately.
            if (window.matchMedia(MOBILE_QUERY).matches) {
                if (onCovered) {
                    await onCovered();
                }
                return true;
            }

            isRunningRef.current = true;
            setIsActive(true);
            setMessage(pickRandomSentence(sentences, lastSentenceIndexRef));
            setMessageState("hidden");
            setPanelState("ready");
            await wait(16);

            setPanelState("entering");
            await wait(timing.edgeLeadMs + timing.travelMs);

            setPanelState("covered");
            if (onCovered) {
                await onCovered();
            }
            setMessageState("visible");
            await wait(timing.textInMs);

            await wait(timing.holdMs);

            setMessageState("hidden");
            await wait(timing.textOutMs);

            setPanelState("exiting");
            await wait(timing.travelMs);

            setPanelState("exited");
            setIsActive(false);
            isRunningRef.current = false;
            return true;
        },
        [sentences, timing]
    );

    useImperativeHandle(ref, () => ({
        play,
        isRunning: () => isRunningRef.current,
    }));

    const animateY =
        panelState === "ready"
            ? "-102%"
            : panelState === "entering" || panelState === "covered"
                ? "0%"
                : "102%";

    const panelTransition =
        panelState === "entering"
            ? { duration: timing.travelMs / 1000, delay: timing.edgeLeadMs / 1000, ease: [0.76, 0, 0.24, 1] }
            : panelState === "exiting"
                ? { duration: timing.travelMs / 1000, ease: [0.76, 0, 0.24, 1] }
                : { duration: 0 };

    return (
        <div className={`route-transition ${isActive ? "is-active" : ""}`} aria-hidden="true">
            <motion.div
                className="route-transition__panel"
                style={{ "--accent": accentColor }}
                initial={false}
                animate={{ y: animateY }}
                transition={panelTransition}
            />

            <motion.p
                className="route-transition__message"
                initial={false}
                animate={{ opacity: messageState === "visible" ? 1 : 0, y: messageState === "visible" ? 0 : 12 }}
                transition={{ duration: messageState === "visible" ? timing.textInMs / 1000 : timing.textOutMs / 1000 }}
            >
                {message}
            </motion.p>
        </div>
    );
});

export { TIMING, TOTAL_MS };
export default RouteTransitionOverlay;
