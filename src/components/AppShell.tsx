    import { Suspense } from "react";
    import NavLinks from "./NavLinks";

    export default function AppShell({ children }: { children: React.ReactNode }) {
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
            <Suspense fallback={null}>
            <NavLinks variant="side" />
            </Suspense>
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
            <Suspense fallback={<div className="h-14" />}>
            <NavLinks variant="bottom" />
            </Suspense>
        </nav>
        </div>
    );
    }