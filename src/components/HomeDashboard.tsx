    "use client";

    import Link from "next/link";
    import { motion } from "framer-motion";
    import { ArrowRight, Award, Lock, Trophy } from "lucide-react";
    import {
    EXAM_PASS,
    LEVELS,
    SKILLS,
    examPassed,
    lessonDone,
    levelUnlocked,
    type Level,
    } from "@/data/levels";
    import { useProgress } from "@/store/progress";
    import { useHydrated } from "@/lib/use-hydrated";
    import { cn } from "@/lib/utils";

    export default function HomeDashboard() {
    const hydrated = useHydrated();
    const storedDone = useProgress((s) => s.done);
    const storedExams = useProgress((s) => s.exams);
    const done = hydrated ? storedDone : {};
    const exams = hydrated ? storedExams : {};

    const withLessons = LEVELS.filter((l) => l.lessons.length > 0);
    const current =
        withLessons.find((l) => !examPassed(exams, l.code)) ??
        withLessons[withLessons.length - 1];
    const allPassed = withLessons.every((l) => examPassed(exams, l.code));

    const lessons = current.lessons;
    const mastered = lessons.filter((l) => lessonDone(done, l.id)).length;
    const parts = lessons.reduce((n, l) => n + (done[l.id]?.length ?? 0), 0);
    const pct = Math.round((parts / (lessons.length * SKILLS.length)) * 100);
    const next = lessons.find((l) => !lessonDone(done, l.id));

    const status = (l: Level) => {
        if (examPassed(exams, l.code)) return "mastered";
        if (l.code === current.code) return "active";
        if (levelUnlocked(exams, l.code)) return "unlocked";
        return "locked";
    };

    return (
        <div className="space-y-6">
        <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-stone-900 p-5 text-white sm:p-7"
        >
            <p className="text-sm font-semibold text-yellow-400">Guten Tag!</p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
            Level {current.code} · {current.name}
            </h1>
            <p className="mt-1 text-sm text-stone-300">
            {mastered} of {lessons.length} lessons mastered
            </p>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-stone-700">
            <div
                className="h-full rounded-full bg-red-600 transition-all"
                style={{ width: `${pct}%` }}
            />
            </div>
            <p className="mt-2 text-xs text-stone-400">
            {pct}% of {current.code} lessons complete
            </p>
        </motion.section>

        <section>
            {next ? (
            <Link
                href={`/learn/${next.id}`}
                className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 transition hover:border-red-400"
            >
                <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
                    Continue
                </p>
                <p className="truncate text-lg font-bold">{next.title}</p>
                <p className="truncate text-sm text-stone-500">{next.blurb}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-red-600" />
            </Link>
            ) : !examPassed(exams, current.code) ? (
            <Link
                href={`/exam/${current.code.toLowerCase()}`}
                className="flex items-center gap-4 rounded-2xl border-2 border-red-300 bg-white p-4 transition hover:border-red-500"
            >
                <Award className="h-7 w-7 shrink-0 text-red-600" />
                <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
                    Final step
                </p>
                <p className="truncate text-lg font-bold">
                    {current.code} Mastery Check
                </p>
                <p className="truncate text-sm text-stone-500">
                    Pass with {EXAM_PASS}% to move on
                </p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-red-600" />
            </Link>
            ) : (
            allPassed && (
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                <Trophy className="h-6 w-6 shrink-0" />
                <p className="font-bold">
                    All available lessons mastered. More are coming soon.
                </p>
                </div>
            )
            )}
        </section>

        <section>
            <h2 className="mb-3 text-lg font-bold">Your path</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {LEVELS.map((l) => {
                const s = status(l);
                return (
                <div
                    key={l.code}
                    className={cn(
                    "rounded-2xl border p-4",
                    s === "active" && "border-red-600 bg-white",
                    s === "mastered" && "border-emerald-400 bg-emerald-50",
                    s === "unlocked" && "border-sky-400 bg-sky-50",
                    s === "locked" && "border-stone-200 bg-stone-50 text-stone-400"
                    )}
                >
                    <div className="flex items-center justify-between">
                    <p className="text-xl font-extrabold">{l.code}</p>
                    {s === "locked" && <Lock className="h-4 w-4" />}
                    {s === "mastered" && (
                        <Trophy className="h-4 w-4 text-emerald-600" />
                    )}
                    </div>
                    <p className="text-xs">{l.name}</p>
                    {s === "mastered" && (
                    <p className="mt-1 text-xs font-semibold text-emerald-700">
                        Mastered
                    </p>
                    )}
                    {s === "unlocked" && (
                    <p className="mt-1 text-xs font-semibold text-sky-700">
                        Unlocked · coming soon
                    </p>
                    )}
                </div>
                );
            })}
            </div>
        </section>
        </div>
    );
    }