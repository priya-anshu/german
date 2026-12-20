    type Rec = {
    lang: string;
    interimResults: boolean;
    maxAlternatives: number;
    onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
    onerror: ((e: { error: string }) => void) | null;
    onend: (() => void) | null;
    start: () => void;
    stop: () => void;
    };
    type RecCtor = new () => Rec;

    function getCtor(): RecCtor | null {
    if (typeof window === "undefined") return null;
    const w = window as unknown as {
        SpeechRecognition?: RecCtor;
        webkitSpeechRecognition?: RecCtor;
    };
    return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
    }

    export const supportsRecognition = () => getCtor() !== null;

    export function listen(cb: {
    onResult: (text: string) => void;
    onError: (code: string) => void;
    onEnd: () => void;
    }) {
    const Ctor = getCtor();
    if (!Ctor) {
        cb.onError("unsupported");
        cb.onEnd();
        return () => {};
    }
    const r = new Ctor();
    r.lang = "de-DE";
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e) => cb.onResult(e.results[0][0].transcript);
    r.onerror = (e) => cb.onError(e.error);
    r.onend = cb.onEnd;
    r.start();
    return () => r.stop();
    }