"use client";

import { useTheme } from "@/context/ThemeContext";
import { Floating3DParticles } from "./Floating3DParticles";
import styles from "./ParticleBackdrop.module.css";

export function ParticleBackdrop() {
  const { theme, mounted } = useTheme();
  const isLight = mounted && theme === "light";

  return (
    <div className={styles.backdrop} aria-hidden="true">
      <Floating3DParticles
        color={isLight ? "#0055B8" : "#4CA6FF"}
        opacity={isLight ? 0.55 : 0.42}
        quantity={280}
        size={4.2}
        drift={0.48}
        depth={0.65}
      />
    </div>
  );
}

export default ParticleBackdrop;
