    "use client";

    import LearnSections from "./LearnSections";
    import Link from "next/link";
    import { useState } from "react";
    import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    CheckCircle2,
    Circle,
    Languages,
    Lock,
    Mic,
    PenLine,
    Play,
    ScrollText,
    type LucideIcon,
    } from "lucide-react";
    import { A1_LESSONS, isUnlocked, lessonDone, type Skill } from "@/data/levels";
    import type { Lesson, Pair } from "@/data/types";
    import { useProgress } from "@/store/progress";
    import { useHydrated } from "@/lib/use-hydrated";
    import { speak } from "@/lib/speech";
    import { cn, norm } from "@/lib/utils";
    import SpeakButton from "./SpeakButton";

    const TABS: { key: Skill; label: string; icon: LucideIcon }[] = [
    { key: "learn", label: "Learn", icon: BookOpen },
    { key: "read", label: "Read", icon: ScrollText },
    { key: "speak", label: "Speak", icon: Mic },
    { key: "write", label: "Write", icon: PenLine },
    ];

    const CHARS = ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"];

    function WriteTab({ tasks }: { tasks: Pair[] }) {
    const [vals, setVals] = useState<string[]>(tasks.map(() => ""));
    const [res, setRes] = useState<(boolean | null)[]>(tasks.map(() => null));
    const [active, setActive] = useState(0);

    const change = (i: number, v: string) => {
        setVals((a) => a.map((x, k) => (k === i ? v : x)));
        setRes((a) => a.map((x, k) => (k === i ? null : x)));
    };
    const addChar = (c: string) => change(active, vals[active] + c);
    const check = (i: number) =>
        setRes((a) =>
        a.map((x, k) => (k === i ? norm(vals[i]) === norm(tasks[i][1]) : x))
        );

    return (
        <div>
        <p className="mb-3 text-sm text-stone-500">
            Type each sentence in German. Tap the speaker to hear the model.
        </p>
        <div className="mb-4 flex flex-wrap gap-2">
            {CHARS.map((c) => (
            <button
                key={c}
                type="button"
                onClick={() => addChar(c)}
                className="h-10 w-10 rounded-lg border border-stone-300 font-bold hover:bg-stone-50 active:scale-95"
            >
                {c}
            </button>
            ))}
        </div>
        <div className="space-y-3">
            {tasks.map(([prompt, answer], i) => (
            <div key={i} className="rounded-xl border border-stone-200 p-3">
                <div className="mb-2 flex items-center gap-3">
                <SpeakButton text={answer} />
                <p className="font-semibold">{prompt}</p>
                </div>
                <textarea
                rows={2}
                value={vals[i]}
                onFocus={() => setActive(i)}
                onChange={(e) => change(i, e.target.value)}
                placeholder="Schreibe hier..."
                className="w-full rounded-lg border border-stone-300 p-2 outline-none focus:border-red-500"
                />
                <div className="mt-2 flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={() => check(i)}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                    Check
                </button>
                {res[i] !== null && (
                    <p className="text-sm">
                    {res[i] ? (
                        <span className="font-semibold text-emerald-700">Correct. </span>
                    ) : (
                        <span className="font-semibold text-red-600">Not yet. </span>
                    )}
                    Model: <b>{answer}</b>
                    </p>
                )}
                </div>
            </div>
            ))}
        </div>
        </div>
    );
    }

    export default function LessonView({
    index,
    lesson,
    }: {
    index: number;
    lesson: Lesson | null;
    }) {
    const meta = A1_LESSONS[index];
    const hydrated = useHydrated();
    const stored = useProgress((s) => s.done);
    const toggle = useProgress((s) => s.toggle);
    const done = hydrated ? stored : {};
    const [tab, setTab] = useState<Skill>("learn");
    const [showEn, setShowEn] = useState(false);

    const back = (
        <Link
        href="/learn"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-stone-500 hover:text-stone-800"
        >
        <ArrowLeft className="h-4 w-4" /> Lessons
        </Link>
    );

    if (hydrated && !isUnlocked(done, index)) {
        return (
        <div>
            {back}
            <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-5">
            <Lock className="h-6 w-6 shrink-0 text-stone-400" />
            <p className="font-semibold">
                Finish the previous lesson to unlock this one.
            </p>
            </div>
        </div>
        );
    }

    if (!lesson) {
        return (
        <div>
            {back}
            <h1 className="mb-3 text-2xl font-extrabold">{meta.title}</h1>
            <div className="rounded-2xl border border-stone-200 bg-white p-5 text-stone-600">
            This lesson&apos;s content arrives in the next part.
            </div>
        </div>
        );
    }

    const isDone = !!done[meta.id]?.includes(tab);
    const next = A1_LESSONS[index + 1];

    return (
        <div>
        {back}
        <div className="mb-4 rounded-3xl bg-gradient-to-br from-red-600 via-red-600 to-amber-500 p-5 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
            A1 · Lesson {index + 1}
        </p>
        <h1 className="mt-1 text-2xl font-extrabold">{meta.title}</h1>
        <p className="mt-1 text-sm text-white/85">{meta.blurb}</p>
        </div>
        <h1 className="mb-4 text-2xl font-extrabold">{meta.title}</h1>

        <div className="mb-4 grid grid-cols-4 rounded-xl bg-stone-200/70 p-1 text-xs font-semibold sm:text-sm">
            {TABS.map(({ key, label, icon: Icon }) => (
            <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                "flex items-center justify-center gap-1.5 rounded-lg px-1 py-2.5 transition",
                tab === key ? "bg-white shadow-sm" : "text-stone-500"
                )}
            >
                <Icon className="h-4 w-4" />
                {label}
                {done[meta.id]?.includes(key) && (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                )}
            </button>
            ))}
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
            {tab === "learn" && (
                <LearnSections sections={lesson.learn} words={lesson.words} />
                )}

            {tab === "read" && (
            <div>
                <div className="mb-3 flex flex-wrap gap-2">
                <button
                    type="button"
                    onClick={() => speak(lesson.read.map((r) => r[0]).join(" "))}
                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white"
                >
                    <Play className="h-4 w-4" /> Listen to full text
                </button>
                <button
                    type="button"
                    onClick={() => setShowEn((v) => !v)}
                    className="inline-flex items-center gap-2 rounded-lg border border-stone-300 px-3 py-2 text-sm font-semibold"
                >
                    <Languages className="h-4 w-4" />
                    {showEn ? "Hide" : "Show"} English
                </button>
                </div>
                <p className="mb-2 text-sm text-stone-500">
                Read each line aloud first, then check the meaning.
                </p>
                {lesson.read.map(([de, en]) => (
                <div
                    key={de}
                    className="flex items-start gap-3 border-b border-stone-100 py-3 last:border-0"
                >
                    <SpeakButton text={de} />
                    <div className="min-w-0">
                    <p className="text-lg font-semibold">{de}</p>
                    {showEn && <p className="text-sm text-stone-500">{en}</p>}
                    </div>
                </div>
                ))}
            </div>
            )}

            {tab === "speak" && (
            <div>
                <p className="mb-3 text-sm text-stone-500">
                Listen, then say each phrase out loud. Repeat until it feels
                natural. Mic scoring comes in the next part.
                </p>
                <div className="space-y-2">
                {lesson.speak.map((p) => (
                    <div
                    key={p}
                    className="flex items-center gap-3 rounded-xl border border-stone-200 p-3"
                    >
                    <SpeakButton text={p} />
                    <p className="min-w-0 flex-1 text-lg font-semibold">{p}</p>
                    </div>
                ))}
                </div>
            </div>
            )}

            {tab === "write" && <WriteTab key={lesson.id} tasks={lesson.write} />}

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-4">
            <button
                type="button"
                onClick={() => toggle(meta.id, tab)}
                className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-semibold",
                isDone
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-stone-900 text-white"
                )}
            >
                {isDone ? (
                <CheckCircle2 className="h-5 w-5" />
                ) : (
                <Circle className="h-5 w-5" />
                )}
                {isDone ? "Marked as done" : `Mark ${tab} as done`}
            </button>
            <p className="text-sm text-stone-500">
                Finish all four parts to unlock the next lesson.
            </p>
            </div>
        </div>

        {lessonDone(done, meta.id) && next && (
            <Link
            href={`/learn/${next.id}`}
            className="mt-4 flex items-center justify-between rounded-2xl bg-emerald-600 p-4 font-bold text-white"
            >
            Next: {next.title}
            <ArrowRight className="h-5 w-5" />
            </Link>
        )}
        </div>
    );
    }