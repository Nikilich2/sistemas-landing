"use client";

import React, { memo } from "react";
import styles from "./AuroraText.module.css";

export interface AuroraTextProps {
  /** Children elements. */
  children: React.ReactNode;
  /** The class name to be applied to the component. */
  className?: string;
  /** Array of colors used for the aurora effect. */
  colors?: string[];
  /** Animation speed multiplier (1 is default, 2 is twice as fast). */
  speed?: number;
}

const DEFAULT_COLORS = ["#FF0080", "#7928CA", "#0070F3", "#38bdf8"];

export const AuroraText = memo(
  ({
    children,
    className = "",
    colors = DEFAULT_COLORS,
    speed = 1,
  }: AuroraTextProps) => {
    const safeColors = colors.length > 0 ? colors : DEFAULT_COLORS;
    const gradientStyle: React.CSSProperties = {
      backgroundImage: `linear-gradient(135deg, ${safeColors.join(", ")}, ${safeColors[0]})`,
      animationDuration: `${10 / speed}s`,
    };

    return (
      <span className={`${styles.wrapper} ${className}`.trim()}>
        <span className={styles.srOnly}>{children}</span>
        <span
          className={styles.auroraText}
          style={gradientStyle}
          aria-hidden="true"
        >
          {children}
        </span>
      </span>
    );
  }
);

AuroraText.displayName = "AuroraText";
