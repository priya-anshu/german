    "use client";

    import Link from "next/link";
    import {
    ArrowRightLeft,
    Award,
    BookOpen,
    Check,
    Clock,
    Gift,
    Hand,
    History,
    KeyRound,
    Link2,
    Lock,
    MapPin,
    MessageSquare,
    ShoppingBasket,
    Type,
    type LucideIcon,
    } from "lucide-react";
    import {
    EXAM_PASS,
    SKILLS,
    examPassed,
    levelComplete,
    levelUnlocked,
    lessonDone,
    lessonUnlocked,
    type IconKey,
    type Level,
    } from "@/data/levels";
    import { useProgress } from "@/store/progress";
    import { useHydrated } from "@/lib/use-hydrated";
    import { cn } from "@/lib/utils";

    const ICONS: Record<IconKey, LucideIcon> = {
    type: Type,
    hand: Hand,
    clock: Clock,
    "book-open": BookOpen,
    "message-square": MessageSquare,
    "arrow-right-left": ArrowRightLeft,
    "key-round": KeyRound,
    "shopping-basket": ShoppingBasket,
    history: History,
    gift: Gift,
    "map-pin": MapPin,
    link: Link2,
    };

    export default function LessonList({ level }: { level: Level }) {
    const hydrated = useHydrated();
    const storedDone = useProgress((s) => s.done);
    const storedExams = useProgress((s) => s.exams);
    const done = hydrated ? storedDone : {};
    const exams = hydrated ? storedExams : {};

    const code = level.code.toLowerCase();
    const best = exams[code];
    const examOpen = levelComplete(done, level.code);
    const passed = examPassed(exams, level.code);

    const examCard = (
        <div
        className={cn(
            "flex items-center gap-4 rounded-2xl border-2 bg-white p-4 transition",
            examOpen
            ? "border-red-300 hover:border-red-500"
            : "border-stone-200 opacity-50"
        )}
        >
        <span
            className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            passed ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-600"
            )}
        >
            {examOpen ? <Award className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
        </span>
        <div className="min-w-0 flex-1">
            <p className="text-xs text-stone-500">Final step</p>
            <p className="truncate font-bold">{level.code} Mastery Check</p>
            <p className="truncate text-sm text-stone-500">
            {!examOpen
                ? `Finish all ${level.lessons.length} lessons to unlock`
                : best !== undefined
                ? `Best score: ${best}%`
                : `Pass with ${EXAM_PASS}%`}
            </p>
        </div>
        </div>
    );

    return (
        <div>
        {!levelUnlocked(exams, level.code) && (
            <p className="mb-3 rounded-xl border border-amber-300 bg-amber-100 p-3 text-sm text-amber-900">
            Pass the previous level&apos;s Mastery Check to unlock {level.code}.
            </p>
        )}
        <ul className="space-y-3">
            {level.lessons.map((l, i) => {
            const open = lessonUnlocked(done, exams, level, i);
            const full = lessonDone(done, l.id);
            const Icon = full ? Check : open ? ICONS[l.icon] : Lock;
            const card = (
                <div
                className={cn(
                    "flex items-center gap-4 rounded-2xl border bg-white p-4 transition",
                    open ? "border-stone-200 hover:border-red-400" : "opacity-50"
                )}
                >
                <span
                    className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                    full
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-stone-100 text-stone-600"
                    )}
                >
                    <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                    <p className="text-xs text-stone-500">Lesson {i + 1}</p>
                    <p className="truncate font-bold">{l.title}</p>
                    <p className="truncate text-sm text-stone-500">{l.blurb}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                    {SKILLS.map((s) => (
                    <span
                        key={s}
                        className={cn(
                        "h-2 w-2 rounded-full",
                        done[l.id]?.includes(s) ? "bg-emerald-500" : "bg-stone-300"
                        )}
                    />
                    ))}
                </div>
                </div>
            );
            return (
                <li key={l.id}>
                {open ? <Link href={`/learn/${l.id}`}>{card}</Link> : card}
                </li>
            );
            })}
            <li>
            {examOpen ? <Link href={`/exam/${code}`}>{examCard}</Link> : examCard}
            </li>
        </ul>
        </div>
    );
    }