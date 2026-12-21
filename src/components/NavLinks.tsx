    "use client";

    import Link from "next/link";
    import { usePathname } from "next/navigation";
    import { BookOpen, House } from "lucide-react";
    import { cn } from "@/lib/utils";

    const NAV = [
    { href: "/", label: "Home", icon: House },
    { href: "/learn", label: "Lessons", icon: BookOpen },
    ];

    export default function NavLinks({ variant }: { variant: "side" | "bottom" }) {
    const path = usePathname();
    const active = (href: string) =>
        href === "/"
            ? path === "/"
            : href === "/learn"
            ? path.startsWith("/learn") || path.startsWith("/exam")
            : path.startsWith(href);

    if (variant === "side") {
        return (
        <nav className="flex flex-col gap-1">
            {NAV.map(({ href, label, icon: Icon }) => (
            <Link
                key={href}
                href={href}
                className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                active(href)
                    ? "bg-red-50 text-red-600"
                    : "text-stone-600 hover:bg-stone-100"
                )}
            >
                <Icon className="h-5 w-5" />
                {label}
            </Link>
            ))}
        </nav>
        );
    }

    return (
        <div className="grid grid-cols-2">
        {NAV.map(({ href, label, icon: Icon }) => (
            <Link
            key={href}
            href={href}
            className={cn(
                "flex flex-col items-center gap-1 py-2.5 text-xs font-semibold",
                active(href) ? "text-red-600" : "text-stone-500"
            )}
            >
            <Icon className="h-5 w-5" />
            {label}
            </Link>
        ))}
        </div>
    );
    }