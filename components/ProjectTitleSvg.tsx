"use client";

interface TitleSvgProps {
  projectId: string;
}

const PALETTE = {
  ink: "#1c1b1a",
  cinnabar: "#e33529",
  cobalt: "#2b52d9",
  marigold: "#f2a900",
} as const;

export function LeadTitleSvg({ projectId }: TitleSvgProps) {
  switch (projectId) {
    case "smartprep-ai":
      // Editorial garment-tag corner stitch + crisp cinnabar underline
      return (
        <>
          <svg
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 -left-8 hidden h-8 w-8 overflow-visible sm:block lg:-top-7 lg:-left-11 lg:h-10 lg:w-10"
          >
            <path
              data-title-svg
              d="M8 34 L 8 10 L 34 10"
              stroke={PALETTE.ink}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              data-title-svg
              d="M16 18 L 24 26"
              stroke={PALETTE.marigold}
              strokeWidth="3.8"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 260 22"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full overflow-visible sm:h-4"
          >
            <path
              data-title-svg
              d="M4 10 C 64 4, 152 16, 256 8"
              stroke={PALETTE.cinnabar}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M16 19 C 88 15, 174 20, 240 16"
              stroke={PALETTE.cobalt}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        </>
      );

    case "smartcare":
      // Thick marigold highlighter swoosh underneath
      return (
        <svg
          viewBox="0 0 260 26"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full overflow-visible sm:h-4"
        >
          <path
            data-title-svg
            d="M4 16 C 72 6, 174 4, 256 14"
            stroke={PALETTE.marigold}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            data-title-svg
            d="M22 22 C 92 18, 172 22, 232 18"
            stroke={PALETTE.cobalt}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "eighteen":
      // Tiny tilted diamond + sweeping dash
      return (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 -left-10 hidden h-9 w-9 overflow-visible sm:block lg:-top-7 lg:-left-14 lg:h-12 lg:w-12"
        >
          <path
            data-title-svg
            d="M32 6 L 54 32 L 32 58 L 10 32 Z"
            stroke={PALETTE.cinnabar}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-title-svg
            d="M24 32 L 40 32"
            stroke={PALETTE.marigold}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "gullyverse":
      // Bold double X mark top-left + jagged zig-zag underline
      return (
        <>
          <svg
            viewBox="0 0 56 44"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 -left-10 hidden h-7 w-9 overflow-visible sm:block lg:-top-7 lg:-left-13 lg:h-10 lg:w-12"
          >
            <path
              data-title-svg
              d="M6 10 L 24 32"
              stroke={PALETTE.ink}
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M24 10 L 6 32"
              stroke={PALETTE.ink}
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M34 12 L 50 30"
              stroke={PALETTE.cinnabar}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M50 12 L 34 30"
              stroke={PALETTE.cinnabar}
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 260 28"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full overflow-visible sm:h-4"
          >
            <path
              data-title-svg
              d="M2 18 L 28 6 L 56 20 L 86 6 L 116 20 L 148 6 L 178 20 L 208 6 L 236 18 L 258 8"
              stroke={PALETTE.marigold}
              strokeWidth="5.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </>
      );

    case "nexora":
      // Coiled spring / spiral loop on left
      return (
        <svg
          viewBox="0 0 92 70"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -left-14 hidden h-10 w-14 overflow-visible sm:block lg:-left-20 lg:h-14 lg:w-20"
        >
          <path
            data-title-svg
            d="M8 52 C 18 12, 42 10, 38 42 C 34 62, 54 12, 62 34 C 68 50, 78 24, 86 18"
            stroke={PALETTE.cobalt}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "j-cinevault":
    default:
      // Tiny diagonal burst ticks + curved return arrow
      return (
        <svg
          viewBox="0 0 88 68"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 -left-11 hidden h-9 w-12 overflow-visible sm:block lg:-top-7 lg:-left-16 lg:h-12 lg:w-16"
        >
          <path
            data-title-svg
            d="M12 14 C 30 6, 56 12, 66 30 C 72 42, 64 54, 48 56"
            stroke={PALETTE.ink}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            data-title-svg
            d="M58 46 L 45 57 L 60 63"
            stroke={PALETTE.ink}
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-title-svg
            d="M68 8 L 76 2"
            stroke={PALETTE.marigold}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            data-title-svg
            d="M78 20 L 86 18"
            stroke={PALETTE.cinnabar}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function AccentTitleSvg({ projectId }: TitleSvgProps) {
  switch (projectId) {
    case "smartcare":
      // Hand-drawn price-tag badge outline + hanging string + swoopy arrow
      return (
        <>
          <svg
            viewBox="0 0 360 118"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[5%] -inset-y-[10%] h-[120%] w-[110%] overflow-visible"
          >
            <path
              data-title-svg
              d="M24 14 L 312 10 L 352 58 L 312 108 L 20 104 Z"
              stroke={PALETTE.cinnabar}
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 64 56"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 -right-9 h-7 w-9 overflow-visible sm:-top-7 sm:-right-12 sm:h-10 sm:w-12"
          >
            <path
              data-title-svg
              d="M8 38 C 22 22, 34 8, 52 10 C 60 12, 60 28, 44 26"
              stroke={PALETTE.ink}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M12 14 L 16 4"
              stroke={PALETTE.cobalt}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M26 16 L 34 8"
              stroke={PALETTE.marigold}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          </svg>
        </>
      );

    case "eighteen":
      // Sweeping cobalt infinity ribbon around accent + marigold energy rays
      return (
        <>
          <svg
            viewBox="0 0 360 120"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[6%] -inset-y-[16%] h-[132%] w-[112%] overflow-visible"
          >
            <path
              data-title-svg
              d="M18 62 C 18 14, 146 6, 180 60 C 214 114, 342 106, 342 58"
              stroke={PALETTE.cobalt}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M342 58 C 342 12, 214 8, 180 60 C 146 112, 18 108, 18 62"
              stroke={PALETTE.ink}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 58 58"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 -right-7 h-7 w-7 overflow-visible sm:-top-7 sm:-right-10 sm:h-10 sm:w-10"
          >
            <path
              data-title-svg
              d="M8 44 L 30 22"
              stroke={PALETTE.marigold}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M18 50 L 50 40"
              stroke={PALETTE.marigold}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M6 26 L 10 8"
              stroke={PALETTE.cinnabar}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>
        </>
      );

    case "gullyverse":
      // Cobalt square brackets around accent + cinnabar exclamation bolt
      return (
        <>
          <svg
            viewBox="0 0 360 116"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[4%] -inset-y-[8%] h-[116%] w-[108%] overflow-visible"
          >
            <path
              data-title-svg
              d="M34 8 L 8 10 L 10 106 L 36 108"
              stroke={PALETTE.cobalt}
              strokeWidth="5.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              data-title-svg
              d="M326 8 L 352 10 L 350 106 L 324 108"
              stroke={PALETTE.cobalt}
              strokeWidth="5.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 44 74"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 -right-8 h-9 w-6 overflow-visible sm:-top-7 sm:-right-11 sm:h-12 sm:w-8"
          >
            <path
              data-title-svg
              d="M28 6 L 12 36 L 26 36 L 14 58"
              stroke={PALETTE.cinnabar}
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </>
      );

    case "nexora":
      // Marigold crown rays above + 4-point diamond star top-right
      return (
        <>
          <svg
            viewBox="0 0 92 42"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 left-[34%] h-5 w-11 overflow-visible sm:-top-8 sm:h-7 sm:w-14 lg:-top-10 lg:h-9 lg:w-18"
          >
            <path
              data-title-svg
              d="M16 34 L 8 14"
              stroke={PALETTE.marigold}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M46 30 L 46 4"
              stroke={PALETTE.cinnabar}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <path
              data-title-svg
              d="M76 34 L 86 16"
              stroke={PALETTE.marigold}
              strokeWidth="4.6"
              strokeLinecap="round"
            />
          </svg>
          <svg
            viewBox="0 0 58 58"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 -right-6 h-7 w-7 overflow-visible sm:-top-5 sm:-right-9 sm:h-10 sm:w-10"
          >
            <path
              data-title-svg
              d="M29 4 L 35 23 L 54 29 L 35 35 L 29 54 L 23 35 L 4 29 L 23 23 Z"
              stroke={PALETTE.marigold}
              strokeWidth="3.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </>
      );

    case "j-cinevault":
    default:
      // Curly code braces { } framing the accent word + swoopy ribbon underline
      return (
        <>
          <svg
            viewBox="0 0 360 118"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[5%] -inset-y-[10%] h-[120%] w-[110%] overflow-visible"
          >
            <path
              data-title-svg
              d="M36 10 C 16 10, 22 46, 6 58 C 22 70, 16 106, 36 108"
              stroke={PALETTE.cinnabar}
              strokeWidth="4.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              data-title-svg
              d="M324 10 C 344 10, 338 46, 354 58 C 338 70, 344 106, 324 108"
              stroke={PALETTE.cinnabar}
              strokeWidth="4.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 260 22"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible sm:h-4"
          >
            <path
              data-title-svg
              d="M6 12 C 62 2, 134 22, 198 8 C 226 3, 244 10, 256 12"
              stroke={PALETTE.cobalt}
              strokeWidth="4.4"
              strokeLinecap="round"
            />
          </svg>
        </>
      );
  }
}

export function TailTitleSvg({ projectId }: TitleSvgProps) {
  switch (projectId) {
    case "smartprep-ai":
      // Subtle angled editorial brush underline
      return (
        <svg
          viewBox="0 0 360 24"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible sm:h-4"
        >
          <path
            data-title-svg
            d="M8 14 C 98 6, 224 19, 352 9"
            stroke={PALETTE.ink}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "nexora":
      // Smooth sine wave curve flowing under the tail line
      return (
        <svg
          viewBox="0 0 360 28"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible sm:h-4"
        >
          <path
            data-title-svg
            d="M4 14 Q 34 2, 64 14 T 124 14 T 184 14 T 244 14 T 304 14 T 356 14"
            stroke={PALETTE.ink}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return null;
  }
}
