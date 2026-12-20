    "use client";

    import { useEffect, useRef, useState } from "react";
    import { Mic, Square } from "lucide-react";
    import { listen, supportsRecognition } from "@/lib/recognize";
    import { cn, matchScore } from "@/lib/utils";
    import SpeakButton from "./SpeakButton";

    type Result = { heard: string; score: number } | { error: string };

    const ERRORS: Record<string, string> = {
    "not-allowed": "Microphone is blocked. Allow it in your browser settings.",
    "service-not-allowed": "Microphone is blocked. Allow it in your browser settings.",
    "no-speech": "I did not hear anything. Tap the mic and try again.",
    "audio-capture": "No microphone found.",
    network: "Speech service needs an internet connection.",
    };

    export default function SpeakPractice({ phrases }: { phrases: string[] }) {
    const [supported, setSupported] = useState(true);
    const [active, setActive] = useState<number | null>(null);
    const [results, setResults] = useState<Record<number, Result>>({});
    const stopRef = useRef<() => void>(() => {});

    useEffect(() => {
        setSupported(supportsRecognition());
        return () => stopRef.current();
    }, []);

    const start = (i: number) => {
        if (active === i) {
        stopRef.current();
        return;
        }
        stopRef.current();
        setActive(i);
        stopRef.current = listen({
        onResult: (heard) =>
            setResults((r) => ({
            ...r,
            [i]: { heard, score: matchScore(phrases[i], heard) },
            })),
        onError: (code) =>
            setResults((r) => ({
            ...r,
            [i]: { error: ERRORS[code] ?? "Could not hear you. Try again." },
            })),
        onEnd: () => setActive((a) => (a === i ? null : a)),
        });
    };

    return (
        <div>
        <p className="mb-3 text-sm text-stone-500">
            Tap the speaker to listen, then tap the mic and say the phrase out loud.
        </p>
        {!supported && (
            <div className="mb-3 rounded-xl border border-amber-300 bg-amber-100 p-3 text-sm text-amber-900">
            Mic scoring needs Chrome, Edge or Safari. You can still listen and
            repeat out loud.
            </div>
        )}
        <div className="space-y-2">
            {phrases.map((p, i) => {
            const res = results[i];
            return (
                <div key={p} className="rounded-xl border border-stone-200 p-3">
                <div className="flex items-center gap-3">
                    <SpeakButton text={p} />
                    <p className="min-w-0 flex-1 text-lg font-semibold">{p}</p>
                    {supported && (
                    <button
                        type="button"
                        onClick={() => start(i)}
                        aria-label="Speak"
                        className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition active:scale-95",
                        active === i ? "animate-pulse bg-red-600" : "bg-stone-900"
                        )}
                    >
                        {active === i ? (
                        <Square className="h-4 w-4" />
                        ) : (
                        <Mic className="h-5 w-5" />
                        )}
                    </button>
                    )}
                </div>
                {active === i && (
                    <p className="mt-2 text-sm text-red-600">Listening...</p>
                )}
                {res && active !== i && "error" in res && (
                    <p className="mt-2 text-sm text-stone-500">{res.error}</p>
                )}
                {res && active !== i && "score" in res && (
                    <div className="mt-2 text-sm">
                    <p className="text-stone-500">
                        Heard: <b className="text-stone-800">{res.heard}</b>
                    </p>
                    <p
                        className={cn(
                        "mt-1 font-semibold",
                        res.score >= 80
                            ? "text-emerald-700"
                            : res.score >= 50
                            ? "text-amber-600"
                            : "text-red-600"
                        )}
                    >
                        {res.score}% match ·{" "}
                        {res.score >= 80
                        ? "Great!"
                        : res.score >= 50
                            ? "Close, listen again and retry."
                            : "Listen again and retry."}
                    </p>
                    </div>
                )}
                </div>
            );
            })}
        </div>
        </div>
    );
    }