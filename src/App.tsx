import styles from "./App.module.css";
import {
  StatusBadge,
  AlertPanel,
  VehicleInfoCard,
  type VehicleStatus,
  type VehicleData,
  type Alert,
} from "./index";

const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000).toISOString();
const secondsAgo = (s: number) => new Date(Date.now() - s * 1_000).toISOString();

const vehicles: VehicleData[] = [
  {
    id: "UGV-001",
    type: "Recon UGV",
    status: "NOMINAL",
    missionState: "ACTIVE",
    position: { lat: 38.8977, lon: -77.0365 },
    speedKph: 18.4,
    headingDeg: 132,
    batteryPct: 86,
    lastSeenAt: secondsAgo(4),
  },
  {
    id: "UGV-002",
    type: "Logistics UGV",
    status: "DEGRADED",
    missionState: "ACTIVE",
    position: { lat: 38.9012, lon: -77.0421 },
    speedKph: 6.2,
    headingDeg: 270,
    batteryPct: 22,
    lastSeenAt: secondsAgo(40),
  },
  {
    id: "UGV-003",
    type: "EOD UGV",
    status: "OFFLINE",
    missionState: "RTB",
    batteryPct: 4,
    lastSeenAt: minutesAgo(11),
  },
  {
    id: "UGV-004",
    type: "Recon UGV",
    status: "UNKNOWN",
    missionState: "STANDBY",
    position: { lat: 38.889, lon: -77.05 },
    speedKph: 0,
    headingDeg: 0,
    batteryPct: 67,
    lastSeenAt: minutesAgo(3),
  },
];

const alerts: Alert[] = [
  {
    id: "a1",
    severity: "CRITICAL",
    source: "UGV-003",
    message: "Loss of comms — link timeout exceeded 600s",
    timestamp: minutesAgo(10),
  },
  {
    id: "a2",
    severity: "WARNING",
    source: "UGV-002",
    message: "Battery below 25% — recommend RTB",
    timestamp: secondsAgo(40),
  },
  {
    id: "a3",
    severity: "INFO",
    source: "NAV",
    message: "Geofence boundary updated for Sector 4",
    timestamp: minutesAgo(15),
  },
  {
    id: "a4",
    severity: "DEBUG",
    source: "UGV-001",
    message: "Heartbeat received",
    timestamp: secondsAgo(4),
  },
];

const fleetCounts = vehicles.reduce<Record<VehicleStatus, number>>(
  (acc, v) => {
    acc[v.status] += 1;
    return acc;
  },
  { NOMINAL: 0, DEGRADED: 0, OFFLINE: 0, UNKNOWN: 0 },
);

function App() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <h1>OverWatch C2 — Component Demo</h1>
          <p>Project 1 of 5 — component library for autonomous ground vehicle C2 interfaces</p>
        </div>
        <div className={styles.summaryRow} role="status" aria-label="Fleet status summary">
          {(Object.keys(fleetCounts) as VehicleStatus[]).map((status) => (
            <div key={status} className={styles.summaryChip}>
              <StatusBadge status={status} size="sm" animate={false} />
              <span className={styles.summaryCount}>{fleetCounts[status]}</span>
            </div>
          ))}
        </div>
      </header>

      <main className={styles.main}>
        <section aria-labelledby="fleet-heading">
          <h2 id="fleet-heading" className={styles.sectionLabel}>
            Fleet — VehicleInfoCard
          </h2>
          <div className={styles.vehicleGrid}>
            {vehicles.map((vehicle) => (
              <VehicleInfoCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </section>

        <section aria-labelledby="alerts-heading">
          <h2 id="alerts-heading" className={styles.sectionLabel}>
            Alerts — AlertPanel
          </h2>
          <AlertPanel alerts={alerts} title="Fleet Alerts" />
        </section>
      </main>

      <footer className={styles.footer}>
        <span>c2-ui-components · StatusBadge / AlertPanel / VehicleInfoCard</span>
        <a href="https://github.com/nich-OSU/c2-ui-components" target="_blank" rel="noreferrer">
          View source on GitHub
        </a>
      </footer>
    </div>
  );
}

export default App;
