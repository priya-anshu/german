    import { ImageResponse } from "next/og";

    export const size = { width: 180, height: 180 };
    export const contentType = "image/png";

    export default function AppleIcon() {
    return new ImageResponse(
        (
        <div
            style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            position: "relative",
            }}
        >
            <div style={{ flex: 1, background: "#111111" }} />
            <div style={{ flex: 1, background: "#dc2626" }} />
            <div style={{ flex: 1, background: "#facc15" }} />
            <svg
            width="180"
            height="180"
            viewBox="0 0 64 64"
            style={{ position: "absolute", top: 0, left: 0 }}
            >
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
        </div>
        ),
        { ...size }
    );
    }