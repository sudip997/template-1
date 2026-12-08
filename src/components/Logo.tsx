import React, { useId } from "react";

export const Logo = ({
  width = 32,
  height = 32,
  label = "Startup",
}: {
  width?: number;
  height?: number;
  label?: string;
}) => {
  const uid = useId();
  const gradientId = `logo-g-${uid}`;
  const sheenId = `logo-s-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={width}
      height={height}
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="8"
          y1="0"
          x2="56"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#6F8BFF" />
          <stop offset="1" stopColor="#2A3BE0" />
        </linearGradient>
        <linearGradient
          id={sheenId}
          x1="0"
          y1="0"
          x2="0"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill={`url(#${gradientId})`} />
      <rect width="64" height="64" rx="18" fill={`url(#${sheenId})`} />
      <circle
        cx="32"
        cy="33"
        r="14"
        fill="none"
        stroke="#fff"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeDasharray="66 22"
      />
      <circle cx="43" cy="22" r="3.6" fill="#fff" />
    </svg>
  );
};
