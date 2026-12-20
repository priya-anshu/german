    "use client";

    import Link from "next/link";
    import { motion } from "framer-motion";
    import { ArrowRight, Lock, Trophy } from "lucide-react";
    import { A1_LESSONS, LEVELS, SKILLS, lessonDone } from "@/data/levels";
    import { useProgress } from "@/store/progress";
    import { useHydrated } from "@/lib/use-hydrated";
    import { cn } from "@/lib/utils";

    export default function HomeDashboard() {
    const hydrated = useHydrated();
    const stored = useProgress((s) => s.done);
    const done = hydrated ? stored : {};

    const mastered = A1_LESSONS.filter((l) => lessonDone(done, l.id)).length;
    const parts = A1_LESSONS.reduce((n, l) => n + (done[l.id]?.length ?? 0), 0);
    const pct = Math.round((parts / (A1_LESSONS.length * SKILLS.length)) * 100);
    const next = A1_LESSONS.find((l) => !lessonDone(done, l.id));

    return (
        <div className="space-y-6">
        <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-stone-900 p-5 text-white sm:p-7"
        >
            <p className="text-sm font-semibold text-yellow-400">Guten Tag!</p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
            Level A1 · Beginner
            </h1>
            <p className="mt-1 text-sm text-stone-300">
            {mastered} of {A1_LESSONS.length} lessons mastered
            </p>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-stone-700">
            <div
                className="h-full rounded-full bg-red-600 transition-all"
                style={{ width: `${pct}%` }}
            />
            </div>
            <p className="mt-2 text-xs text-stone-400">{pct}% of A1 complete</p>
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
            ) : (
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                <Trophy className="h-6 w-6 shrink-0" />
                <p className="font-bold">A1 mastered. Wunderbar!</p>
            </div>
            )}
        </section>

        <section>
            <h2 className="mb-3 text-lg font-bold">Your path</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {LEVELS.map((l) => (
                <div
                key={l.code}
                className={cn(
                    "rounded-2xl border p-4",
                    l.active
                    ? "border-red-600 bg-white"
                    : "border-stone-200 bg-stone-50 text-stone-400"
                )}
                >
                <div className="flex items-center justify-between">
                    <p className="text-xl font-extrabold">{l.code}</p>
                    {!l.active && <Lock className="h-4 w-4" />}
                </div>
                <p className="text-xs">{l.name}</p>
                </div>
            ))}
            </div>
        </section>
        </div>
    );
    }