import { portfolioContent } from "@/content/portfolio";
import PointerGlow from "@/components/PointerGlow/PointerGlow";
import styles from "./BackgroundEffects.module.css";

// Keep orb styles statically referenced so CSS Modules can include them.
const orbClasses = [
  styles["background-effects__orb--one"],
  styles["background-effects__orb--two"],
  styles["background-effects__orb--three"],
  styles["background-effects__orb--four"],
  styles["background-effects__orb--five"],
  styles["background-effects__orb--six"],
  styles["background-effects__orb--seven"],
];

// Give each decorative ornament its own configured animation class.
const ornamentClasses = [
  styles["background-effects__ornament--one"],
  styles["background-effects__ornament--two"],
  styles["background-effects__ornament--three"],
  styles["background-effects__ornament--four"],
  styles["background-effects__ornament--five"],
  styles["background-effects__ornament--six"],
  styles["background-effects__ornament--seven"],
  styles["background-effects__ornament--eight"],
  styles["background-effects__ornament--nine"],
  styles["background-effects__ornament--ten"],
  styles["background-effects__ornament--eleven"],
  styles["background-effects__ornament--twelve"],
  styles["background-effects__ornament--thirteen"],
  styles["background-effects__ornament--fourteen"],
  styles["background-effects__ornament--fifteen"],
];

// Render CSS-animated background artwork as a Server Component.
export default function BackgroundEffects() {
  return (
    <div className={styles["background-effects"]} aria-hidden="true">
      <div className={styles["background-effects__grid"]} />
      {/* Add the second theme-aware dot-grid layer. */}
      <div className={styles["background-effects__grid--secondary"]} />

      {/* Render the seven independently animated ambient orbs. */}
      <div className={styles["background-effects__orbs"]}>
        {orbClasses.map((className, index) => (
          <span
            key={`orb-${index + 1}`}
            className={`${styles["background-effects__orb"]} ${className}`}
          />
        ))}
      </div>

      {/* Render the configured animated background ornaments. */}
      <div className={styles["background-effects__ornaments"]}>
        {portfolioContent.backgroundEffects.ornamentSymbols.map(
          (ornament, index) => (
            <span
              key={`ornament-${index + 1}`}
              className={`${styles["background-effects__ornament"]} ${ornamentClasses[index]}`}
            >
              {ornament}
            </span>
          ),
        )}
      </div>

      {/* Isolate pointer tracking inside its small client component. */}
      <PointerGlow />
    </div>
  );
}
