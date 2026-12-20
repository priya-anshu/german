    "use client";

    import { Lightbulb } from "lucide-react";
    import type { Block, Color, Pair, Section } from "@/data/types";
    import { speak } from "@/lib/speech";
    import { cn } from "@/lib/utils";
    import SpeakButton from "./SpeakButton";

    const COLORS: Record<
    Color,
    { bg: string; border: string; badge: string; text: string; edge: string }
    > = {
    red: { bg: "bg-red-50", border: "border-red-200", badge: "bg-red-600", text: "text-red-700", edge: "border-l-red-500" },
    amber: { bg: "bg-amber-50", border: "border-amber-200", badge: "bg-amber-500", text: "text-amber-700", edge: "border-l-amber-500" },
    sky: { bg: "bg-sky-50", border: "border-sky-200", badge: "bg-sky-600", text: "text-sky-700", edge: "border-l-sky-500" },
    emerald: { bg: "bg-emerald-50", border: "border-emerald-200", badge: "bg-emerald-600", text: "text-emerald-700", edge: "border-l-emerald-500" },
    violet: { bg: "bg-violet-50", border: "border-violet-200", badge: "bg-violet-600", text: "text-violet-700", edge: "border-l-violet-500" },
    rose: { bg: "bg-rose-50", border: "border-rose-200", badge: "bg-rose-600", text: "text-rose-700", edge: "border-l-rose-500" },
    };

    const ORDER: Color[] = ["red", "sky", "emerald", "violet", "amber", "rose"];

    const GRID = {
    2: "grid-cols-2",
    3: "grid-cols-3 sm:grid-cols-4",
    4: "grid-cols-2 sm:grid-cols-4",
    } as const;

    const clean = (t: string) =>
    t.replace(/\.{3}/g, "").replace(/\s*\/\s*/g, ", ");

    function BlockView({ block, color }: { block: Block; color: Color }) {
    const c = COLORS[color];

    if (block.kind === "cards") {
        return (
        <div className={cn("grid gap-2", GRID[block.cols ?? 3])}>
            {block.items.map(([big, small, say], i) => (
            <button
                key={i}
                type="button"
                onClick={() => speak(clean(say ?? big))}
                className={cn(
                "rounded-xl border bg-white p-2.5 text-center transition hover:shadow-sm active:scale-95",
                c.border
                )}
            >
                <span className={cn("block break-words text-xl font-extrabold", c.text)}>
                {big}
                </span>
                <span className="block text-xs text-stone-500">{small}</span>
            </button>
            ))}
        </div>
        );
    }

    if (block.kind === "rows") {
        return (
        <div className="space-y-2">
            {block.items.map(([label, meaning], i) => (
            <div
                key={i}
                className={cn(
                "flex items-center gap-3 rounded-xl border border-l-4 bg-white p-3",
                c.border,
                c.edge
                )}
            >
                {block.speak && <SpeakButton text={clean(label)} />}
                <div className="min-w-0 flex-1">
                <p className={cn("font-extrabold", c.text)}>{label}</p>
                <p className="text-sm text-stone-600">{meaning}</p>
                </div>
            </div>
            ))}
        </div>
        );
    }

    if (block.kind === "bullets") {
        return (
        <ul className="space-y-2">
            {block.items.map((t, i) => (
            <li key={i} className="flex gap-2.5 text-stone-700">
                <span className={cn("mt-2 h-2 w-2 shrink-0 rounded-full", c.badge)} />
                {t}
            </li>
            ))}
        </ul>
        );
    }

    return (
        <div className="flex gap-2.5 rounded-xl border border-amber-300 bg-amber-100 p-3 text-sm text-amber-900">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />
        <p>{block.text}</p>
        </div>
    );
    }

    export default function LearnSections({
    sections,
    words,
    }: {
    sections: Section[];
    words: Pair[];
    }) {
    return (
        <div className="space-y-4">
        {sections.map((s, i) => {
            const c = COLORS[s.color];
            return (
            <section
                key={s.title}
                className={cn("rounded-2xl border p-4 sm:p-5", c.bg, c.border)}
            >
                <div className="mb-3 flex items-center gap-3">
                <span
                    className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold text-white",
                    c.badge
                    )}
                >
                    {i + 1}
                </span>
                <h2 className="text-lg font-extrabold">{s.title}</h2>
                </div>
                {s.intro && <p className="mb-3 text-stone-700">{s.intro}</p>}
                <div className="space-y-3">
                {s.blocks.map((b, k) => (
                    <BlockView key={k} block={b} color={s.color} />
                ))}
                </div>
            </section>
            );
        })}

        <section>
            <h2 className="mb-2 mt-6 text-lg font-extrabold">Key words</h2>
            <div className="grid gap-2 sm:grid-cols-2">
            {words.map(([de, en], i) => {
                const c = COLORS[ORDER[i % ORDER.length]];
                return (
                <div
                    key={de}
                    className={cn(
                    "flex items-center gap-3 rounded-xl border border-l-4 bg-white px-3 py-2.5",
                    c.border,
                    c.edge
                    )}
                >
                    <SpeakButton text={de} />
                    <div className="min-w-0">
                    <p className="font-bold">{de}</p>
                    <p className="text-sm text-stone-500">{en}</p>
                    </div>
                </div>
                );
            })}
            </div>
        </section>
        </div>
    );
    }