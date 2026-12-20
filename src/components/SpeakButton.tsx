    "use client";

    import { Volume2 } from "lucide-react";
    import { speak } from "@/lib/speech";

    export default function SpeakButton({ text }: { text: string }) {
    return (
        <button
        type="button"
        onClick={() => speak(text)}
        aria-label="Listen"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 transition hover:bg-red-100 active:scale-95"
        >
        <Volume2 className="h-5 w-5" />
        </button>
    );
    }