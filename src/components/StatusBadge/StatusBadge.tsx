import styles from "./StatusBadge.module.css";

/**
 * Vehicle / system operational status.
 *
 * - NOMINAL   — operating within all normal parameters
 * - DEGRADED  — reduced capability; mission may continue with caution
 * - OFFLINE   — not reporting or non-operational
 * - UNKNOWN   — status cannot be determined (e.g., link loss < timeout)
 */
export type VehicleStatus = "NOMINAL" | "DEGRADED" | "OFFLINE" | "UNKNOWN";

export interface StatusBadgeProps {
  /** Operational status to display */
  status: VehicleStatus;
  /** Visual size of the badge */
  size?: "sm" | "md" | "lg";
  /**
   * Animate the indicator dot. Defaults to true for NOMINAL
   * (live heartbeat) and false for all other states.
   */
  animate?: boolean;
  /** Additional CSS class */
  className?: string;
}

const STATUS_LABELS: Record<VehicleStatus, string> = {
  NOMINAL: "Nominal",
  DEGRADED: "Degraded",
  OFFLINE: "Offline",
  UNKNOWN: "Unknown",
};

export function StatusBadge({
  status,
  size = "md",
  animate,
  className,
}: StatusBadgeProps) {
  const shouldAnimate = animate ?? status === "NOMINAL";

  const variantClass = styles[status.toLowerCase() as Lowercase<VehicleStatus>];
  const sizeClass = size !== "md" ? styles[size] : undefined;

  return (
    <span
      className={[styles.badge, variantClass, sizeClass, className]
        .filter(Boolean)
        .join(" ")}
      role="status"
      aria-label={`Status: ${STATUS_LABELS[status]}`}
    >
      <span
        className={[styles.dot, shouldAnimate ? styles.pulse : undefined]
          .filter(Boolean)
          .join(" ")}
        aria-hidden="true"
      />
      {STATUS_LABELS[status]}
    </span>
  );
}

export default StatusBadge;
