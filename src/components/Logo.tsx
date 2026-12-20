    export default function Logo({ size = 40 }: { size?: number }) {
    return (
        <span
        aria-hidden
        className="relative inline-block shrink-0 overflow-hidden"
        style={{
            width: size,
            height: size,
            borderRadius: "25%",
            background:
            "linear-gradient(#111 33.3%, #dc2626 33.3% 66.6%, #facc15 66.6%)",
        }}
        >
        <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full">
            <circle cx="32" cy="32" r="19" fill="#ffffff" />
            <path
            d="M40.4 24.9A11 11 0 1 0 42.3 35.8V32H33"
            fill="none"
            stroke="#111111"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            />
        </svg>
        </span>
    );
    }