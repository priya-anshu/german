    "use client";

    import Link from "next/link";
    import {
    ArrowRightLeft,
    BookOpen,
    Check,
    Clock,
    Hand,
    KeyRound,
    Lock,
    MessageSquare,
    ShoppingBasket,
    Type,
    type LucideIcon,
    } from "lucide-react";
    import {
    A1_LESSONS,
    SKILLS,
    isUnlocked,
    lessonDone,
    type IconKey,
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
    };

    export default function LessonList() {
    const hydrated = useHydrated();
    const stored = useProgress((s) => s.done);
    const done = hydrated ? stored : {};

    return (
        <ul className="space-y-3">
        {A1_LESSONS.map((l, i) => {
            const open = isUnlocked(done, i);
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
        </ul>
    );
    }