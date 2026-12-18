import type { SVGProps } from "react";

export function DevPilotIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect
        x="2.75"
        y="2.75"
        width="26.5"
        height="26.5"
        rx="8.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M11 9.5v13h3.6a6.5 6.5 0 0 0 0-13H11Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="M21.5 6.5v4m-2-2h4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}
