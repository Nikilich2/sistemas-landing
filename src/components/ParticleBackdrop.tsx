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
        color={isLight ? "#0071E3" : "#4CA6FF"}
        opacity={isLight ? 0.22 : 0.34}
        quantity={260}
        size={3.6}
        drift={0.45}
        depth={0.62}
      />
    </div>
  );
}

export default ParticleBackdrop;
