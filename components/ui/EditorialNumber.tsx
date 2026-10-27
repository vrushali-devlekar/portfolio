import React from "react";

interface EditorialNumberProps {
  value: "01" | "02" | "03" | "04" | string;
  className?: string;
}

/**
 * EditorialNumber
 * 
 * Recreates the exact avant-garde, architectural numeral glyphs from the design reference:
 * - '0': Geometric horseshoe arch with open baseline (∩)
 * - '1': Sharp diagonal flag with vertical downstroke
 * - '2': Kinetic swan-neck hook terminating down-left with no baseline shelf
 * - '3': Upper curve, center junction shelf, and balanced lower terminal
 * - '4': Right-triangle geometry with extended horizontal baseline foot
 */
export function EditorialNumber({
  value,
  className = "h-12 sm:h-14 md:h-16 w-auto",
}: EditorialNumberProps) {
  switch (value) {
    case "01":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 68 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.8"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          className={className}
          aria-label="01"
          role="img"
        >
          {/* 0: Open arch */}
          <path d="M 5 44 L 5 18 A 13.5 13.5 0 0 1 32 18 L 32 44" />
          {/* 1: Sharp diagonal flag and vertical stem */}
          <path d="M 43 18 L 57 6 L 57 44" />
        </svg>
      );

    case "02":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 76 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.8"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          className={className}
          aria-label="02"
          role="img"
        >
          {/* 0: Open arch */}
          <path d="M 5 44 L 5 18 A 13.5 13.5 0 0 1 32 18 L 32 44" />
          {/* 2: Elegant swan hook dipping down-left with no horizontal shelf */}
          <path d="M 42 14 C 43 8 49 6 56 6 C 64 6 69 10 69 16 C 69 24 61 33 45 44" />
        </svg>
      );

    case "03":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 76 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.8"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          className={className}
          aria-label="03"
          role="img"
        >
          {/* 0: Open arch */}
          <path d="M 5 44 L 5 18 A 13.5 13.5 0 0 1 32 18 L 32 44" />
          {/* 3: Top curve, center shelf, and bottom curve */}
          <path d="M 43 14 C 44 8 49 6 56 6 C 64 6 68 9 68 15 C 68 21 59 23 52 23 C 60 23 68 26 68 33 C 68 38 65 42 59 44" />
        </svg>
      );

    case "04":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 78 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.8"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          className={className}
          aria-label="04"
          role="img"
        >
          {/* 0: Open arch */}
          <path d="M 5 44 L 5 18 A 13.5 13.5 0 0 1 32 18 L 32 44" />
          {/* 4: Open triangle with extended right baseline foot */}
          <path d="M 60 6 L 42 44 L 71 44 M 60 6 L 60 44" />
        </svg>
      );

    default:
      return <span>{value}</span>;
  }
}

export default EditorialNumber;
