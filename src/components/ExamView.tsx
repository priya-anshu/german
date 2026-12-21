    "use client";

    import Link from "next/link";
    import { useState } from "react";
    import { ArrowRight, Award, Lock, RotateCcw } from "lucide-react";
    import {
    EXAM_PASS,
    LEVELS,
    levelComplete,
    type LevelCode,
    } from "@/data/levels";
    import { buildExam, type Question } from "@/lib/exam";
    import { useProgress } from "@/store/progress";
    import { useHydrated } from "@/lib/use-hydrated";
    import { cn } from "@/lib/utils";
    import SpeakButton from "./SpeakButton";

    export default function ExamView({ levelCode }: { levelCode: LevelCode }) {
    const hydrated = useHydrated();
    const done = useProgress((s) => s.done);
    const exams = useProgress((s) => s.exams);
    const saveExam = useProgress((s) => s.saveExam);

    const [qs, setQs] = useState<Question[] | null>(null);
    const [i, setI] = useState(0);
    const [picked, setPicked] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

    if (!hydrated) return null;

    const key = levelCode.toLowerCase();
    const nextLevel = LEVELS[LEVELS.findIndex((l) => l.code === levelCode) + 1];

    if (!levelComplete(done, levelCode)) {
        return (
        <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-5">
            <Lock className="h-6 w-6 shrink-0 text-stone-400" />
            <div>
            <p className="font-semibold">Finish all {levelCode} lessons first.</p>
            <Link href="/learn" className="text-sm font-semibold text-red-600">
                Go to lessons
            </Link>
            </div>
        </div>
        );
    }

    const best = exams[key];

    const start = () => {
        setQs(buildExam(levelCode, 15));
        setI(0);
        setPicked(null);
        setScore(0);
        setFinished(false);
    };

    const pick = (k: number) => {
        if (!qs || picked !== null) return;
        setPicked(k);
        if (k === qs[i].answer) setScore((s) => s + 1);
    };

    const next = () => {
        if (!qs) return;
        if (i + 1 >= qs.length) {
        saveExam(key, Math.round((score / qs.length) * 100));
        setFinished(true);
        } else {
        setI(i + 1);
        setPicked(null);
        }
    };

    if (!qs) {
        return (
        <div className="rounded-3xl border border-stone-200 bg-white p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <Award className="h-7 w-7" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold">
            {levelCode} Mastery Check
            </h1>
            <p className="mt-2 text-stone-600">
            Questions from everything you learned in {levelCode}. Score{" "}
            {EXAM_PASS}% or more to{" "}
            {nextLevel ? `unlock ${nextLevel.code}` : "finish this level"}.
            </p>
            {best !== undefined && (
            <p className="mt-2 text-sm font-semibold text-stone-500">
                Best score: {best}%
            </p>
            )}
            <button
            type="button"
            onClick={start}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
            >
            Start <ArrowRight className="h-5 w-5" />
            </button>
        </div>
        );
    }

    if (finished) {
        const pct = Math.round((score / qs.length) * 100);
        const pass = pct >= EXAM_PASS;
        return (
        <div className="rounded-3xl border border-stone-200 bg-white p-6 text-center">
            <p
            className={cn(
                "text-5xl font-extrabold",
                pass ? "text-emerald-600" : "text-red-600"
            )}
            >
            {pct}%
            </p>
            <p className="mt-1 text-stone-500">
            {score} of {qs.length} correct
            </p>
            <p className="mt-3 text-lg font-bold">
            {pass
                ? `${levelCode} mastered. Wunderbar!${nextLevel ? ` ${nextLevel.code} is unlocked.` : ""}`
                : `You need ${EXAM_PASS}% to pass. Review the lessons and try again.`}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
                type="button"
                onClick={start}
                className="inline-flex items-center gap-2 rounded-xl border border-stone-300 px-4 py-2.5 font-semibold"
            >
                <RotateCcw className="h-4 w-4" /> Retry
            </button>
            <Link
                href={pass ? "/" : "/learn"}
                className="rounded-xl bg-stone-900 px-4 py-2.5 font-semibold text-white"
            >
                {pass ? "Back home" : "Review lessons"}
            </Link>
            </div>
        </div>
        );
    }

    const q = qs[i];
    return (
        <div className="rounded-3xl border border-stone-200 bg-white p-5">
        <p className="text-sm text-stone-500">
            Question {i + 1} of {qs.length}
        </p>
        <div className="mb-5 mt-2 h-1.5 rounded bg-stone-100">
            <div
            className="h-1.5 rounded bg-red-600 transition-all"
            style={{ width: `${(i / qs.length) * 100}%` }}
            />
        </div>
        <p className="text-sm font-semibold text-red-600">{q.ask}</p>
        <div className="mb-4 mt-1 flex items-center gap-3">
            {q.say && <SpeakButton text={q.say} />}
            <p className="text-xl font-bold">{q.prompt}</p>
        </div>
        <div className="grid gap-2">
            {q.options.map((o, k) => (
            <button
                key={k}
                type="button"
                onClick={() => pick(k)}
                className={cn(
                "rounded-xl border-2 px-4 py-3 text-left font-medium transition",
                picked === null
                    ? "border-stone-200 hover:border-red-400"
                    : k === q.answer
                    ? "border-emerald-500 bg-emerald-50"
                    : k === picked
                        ? "border-red-500 bg-red-50"
                        : "border-stone-200 opacity-60"
                )}
            >
                {o}
            </button>
            ))}
        </div>
        {picked !== null && (
            <button
            type="button"
            onClick={next}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 font-semibold text-white"
            >
            {i + 1 >= qs.length ? "See result" : "Next"}
            <ArrowRight className="h-5 w-5" />
            </button>
        )}
        </div>
    );
    }