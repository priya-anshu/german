    "use client";

    import Link from "next/link";
    import { usePathname } from "next/navigation";
    import { BookOpen, House } from "lucide-react";
    import { cn } from "@/lib/utils";

    const NAV = [
    { href: "/", label: "Home", icon: House },
    { href: "/learn", label: "Lessons", icon: BookOpen },
    ];

    function isActive(path: string, href: string) {
    return href === "/" ? path === "/" : path.startsWith(href);
    }

    export default function AppShell({ children }: { children: React.ReactNode }) {
    const path = usePathname();

    return (
        <div className="min-h-dvh">
        {/* Desktop sidebar */}
        <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-stone-200 bg-white p-5 lg:flex">
            <div className="mb-8 flex items-center gap-3">
            <div className="h-9 w-2 rounded bg-gradient-to-b from-black via-red-600 to-yellow-400" />
            <div>
                <p className="text-lg font-extrabold leading-tight">German</p>
                <p className="text-xs text-stone-500">Learn, read, speak and write</p>
            </div>
            </div>
            <nav className="flex flex-col gap-1">
            {NAV.map(({ href, label, icon: Icon }) => (
                <Link
                key={href}
                href={href}
                className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                    isActive(path, href)
                    ? "bg-red-50 text-red-600"
                    : "text-stone-600 hover:bg-stone-100"
                )}
                >
                <Icon className="h-5 w-5" />
                {label}
                </Link>
            ))}
            </nav>
        </aside>

        {/* Mobile top bar */}
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-stone-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
        <div className="h-8 w-1.5 rounded bg-gradient-to-b from-black via-red-600 to-yellow-400" />
        <div>
            <p className="text-lg font-extrabold leading-tight">German</p>
            <p className="text-xs text-stone-500">Learn, read, speak and write</p>
        </div>
        </header>

        <main className="pb-24 lg:pb-10 lg:pl-64">
            <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 lg:py-10">
            {children}
            </div>
        </main>

        {/* Mobile bottom tab bar */}
        <nav className="pb-safe fixed inset-x-0 bottom-0 z-20 border-t border-stone-200 bg-white lg:hidden">
            <div className="grid grid-cols-2">
            {NAV.map(({ href, label, icon: Icon }) => (
                <Link
                key={href}
                href={href}
                className={cn(
                    "flex flex-col items-center gap-1 py-2.5 text-xs font-semibold",
                    isActive(path, href) ? "text-red-600" : "text-stone-500"
                )}
                >
                <Icon className="h-5 w-5" />
                {label}
                </Link>
            ))}
            </div>
        </nav>
        </div>
    );
    }