    import type { Metadata } from "next";
    import { notFound } from "next/navigation";
    import ExamView from "@/components/ExamView";
    import { LEVELS, getLevel } from "@/data/levels";

    export const metadata: Metadata = { title: "Mastery Check" };

    export function generateStaticParams() {
    return LEVELS.filter((l) => l.lessons.length > 0).map((l) => ({
        level: l.code.toLowerCase(),
    }));
    }

    export default async function ExamPage({
    params,
    }: {
    params: Promise<{ level: string }>;
    }) {
    const { level } = await params;
    const lv = getLevel(level);
    if (!lv || lv.lessons.length === 0) notFound();
    return <ExamView levelCode={lv.code} />;
    }