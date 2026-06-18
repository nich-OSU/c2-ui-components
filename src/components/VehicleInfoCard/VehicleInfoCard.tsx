import styles from "./VehicleInfoCard.module.css";
import { StatusBadge, type VehicleStatus } from "../StatusBadge/StatusBadge";

export type MissionState = "ACTIVE" | "STANDBY" | "RTB" | "COMPLETE";

export interface VehicleData {
  /** e.g. "UGV-004" */
  id: string;
  /** e.g. "Autonomous Ground Vehicle" */
  type?: string;
  status: VehicleStatus;
  missionState: MissionState;
  /** Decimal degrees, e.g. { lat: 38.8977, lon: -77.0365 } */
  position?: { lat: number; lon: number };
  /** Speed in km/h */
  speedKph?: number;
  /** Heading in degrees true, 0–359 */
  headingDeg?: number;
  /** Battery / fuel level 0–100 */
  batteryPct?: number;
  /** ISO 8601 */
  lastSeenAt?: string;
}

export interface VehicleInfoCardProps {
  vehicle: VehicleData;
  className?: string;
}

const MISSION_LABELS: Record<MissionState, string> = {
  ACTIVE: "Active",
  STANDBY: "Standby",
  RTB: "RTB",
  COMPLETE: "Complete",
};

function batteryLevel(pct: number): "high" | "medium" | "low" {
  if (pct >= 40) return "high";
  if (pct >= 20) return "medium";
  return "low";
}

function formatCoord(lat: number, lon: number): string {
  const latDir = lat >= 0 ? "N" : "S";
  const lonDir = lon >= 0 ? "E" : "W";
  return `${Math.abs(lat).toFixed(4)}°${latDir}  ${Math.abs(lon).toFixed(4)}°${lonDir}`;
}

function formatLastSeen(iso: string): string {
  const diff = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
}

export function VehicleInfoCard({ vehicle, className }: VehicleInfoCardProps) {
  const {
    id,
    type = "Autonomous Ground Vehicle",
    status,
    missionState,
    position,
    speedKph,
    headingDeg,
    batteryPct,
    lastSeenAt,
  } = vehicle;

  const lvl = batteryPct !== undefined ? batteryLevel(batteryPct) : undefined;
  const statusKey = status.toLowerCase() as Lowercase<VehicleStatus>;

  return (
    <div className={[styles.card, styles[statusKey], className].filter(Boolean).join(" ")}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <div className={styles.vehicleId}>{id}</div>
          <div className={styles.vehicleType}>{type}</div>
        </div>
        <StatusBadge status={status} size="sm" />
      </div>

      {/* Data grid */}
      <div className={styles.body}>
        {/* Position */}
        <div className={[styles.field, styles.wide].join(" ")}>
          <span className={styles.label}>Position</span>
          <span className={position ? styles.value : [styles.value, styles.muted].join(" ")}>
            {position ? formatCoord(position.lat, position.lon) : "—"}
          </span>
        </div>

        {/* Speed */}
        <div className={styles.field}>
          <span className={styles.label}>Speed</span>
          <span className={speedKph !== undefined ? styles.value : [styles.value, styles.muted].join(" ")}>
            {speedKph !== undefined ? `${speedKph.toFixed(1)} km/h` : "—"}
          </span>
        </div>

        {/* Heading */}
        <div className={styles.field}>
          <span className={styles.label}>Heading</span>
          <span className={headingDeg !== undefined ? styles.value : [styles.value, styles.muted].join(" ")}>
            {headingDeg !== undefined ? `${headingDeg.toFixed(0)}° T` : "—"}
          </span>
        </div>

        {/* Battery */}
        <div className={[styles.field, styles.wide].join(" ")}>
          <span className={styles.label}>Battery</span>
          {batteryPct !== undefined && lvl ? (
            <div className={styles.batteryBar}>
              <div className={styles.batteryTrack}>
                <div
                  className={[styles.batteryFill, styles[lvl]].join(" ")}
                  style={{ width: `${Math.min(100, Math.max(0, batteryPct))}%` }}
                />
              </div>
              <span className={[styles.batteryPct, styles[lvl]].join(" ")}>
                {batteryPct.toFixed(0)}%
              </span>
            </div>
          ) : (
            <span className={[styles.value, styles.muted].join(" ")}>—</span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <span className={styles.lastSeen}>
          {lastSeenAt ? `Last seen ${formatLastSeen(lastSeenAt)}` : "No contact"}
        </span>
        <span
          className={[
            styles.missionBadge,
            styles[missionState.toLowerCase() as Lowercase<MissionState>],
          ].join(" ")}
        >
          {MISSION_LABELS[missionState]}
        </span>
      </div>
    </div>
  );
}

export default VehicleInfoCard;
