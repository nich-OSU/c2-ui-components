import { useState } from "react";
import styles from "./AlertPanel.module.css";

export type AlertSeverity = "CRITICAL" | "WARNING" | "INFO" | "DEBUG";

export interface Alert {
  id: string;
  severity: AlertSeverity;
  /** Source system or vehicle ID, e.g. "UGV-004" or "NAV" */
  source: string;
  message: string;
  /** ISO 8601 timestamp */
  timestamp: string;
}

export interface AlertPanelProps {
  /** Initial alert list. Component manages dismissals internally. */
  alerts: Alert[];
  /** Called when the user dismisses a single alert */
  onDismiss?: (id: string) => void;
  /** Called when the user clears all alerts */
  onClearAll?: () => void;
  /** Panel title */
  title?: string;
  className?: string;
}

const SEVERITY_ORDER: Record<AlertSeverity, number> = {
  CRITICAL: 0,
  WARNING: 1,
  INFO: 2,
  DEBUG: 3,
};

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  } catch {
    return iso;
  }
}

export function AlertPanel({
  alerts: initialAlerts,
  onDismiss,
  onClearAll,
  title = "Alerts",
  className,
}: AlertPanelProps) {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const visible = initialAlerts
    .filter((a) => !dismissed.has(a.id))
    .sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);

  function handleDismiss(id: string) {
    setDismissed((prev) => new Set([...prev, id]));
    onDismiss?.(id);
  }

  function handleClearAll() {
    setDismissed(new Set(initialAlerts.map((a) => a.id)));
    onClearAll?.();
  }

  const criticalCount = visible.filter((a) => a.severity === "CRITICAL").length;

  return (
    <div className={[styles.panel, className].filter(Boolean).join(" ")}>
      <div className={styles.header}>
        <div className={styles.title}>
          <span>⚡</span>
          {title}
          <span className={[styles.count, visible.length === 0 ? styles.noAlerts : ""].join(" ")}>
            {visible.length > 99 ? "99+" : visible.length}
          </span>
          {criticalCount > 0 && (
            <span style={{ fontSize: 10, color: "var(--alert-critical)", fontFamily: "var(--font-mono)" }}>
              {criticalCount} CRITICAL
            </span>
          )}
        </div>
        {visible.length > 0 && (
          <button className={styles.clearBtn} onClick={handleClearAll}>
            Clear all
          </button>
        )}
      </div>

      <div className={styles.list} role="log" aria-live="polite" aria-label="Alert feed">
        {visible.length === 0 ? (
          <div className={styles.empty}>— No active alerts —</div>
        ) : (
          visible.map((alert) => (
            <div
              key={alert.id}
              className={[styles.alert, styles[alert.severity.toLowerCase() as Lowercase<AlertSeverity>]].join(" ")}
              role="listitem"
            >
              <div className={styles.severityBar} aria-hidden="true" />
              <div className={styles.alertBody}>
                <div className={styles.alertMeta}>
                  <span className={styles.alertSource}>{alert.source}</span>
                  <span className={styles.alertTime}>{formatTime(alert.timestamp)}</span>
                </div>
                <div className={styles.alertMessage} title={alert.message}>
                  {alert.message}
                </div>
              </div>
              <button
                className={styles.dismissBtn}
                onClick={() => handleDismiss(alert.id)}
                aria-label={`Dismiss alert: ${alert.message}`}
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AlertPanel;
