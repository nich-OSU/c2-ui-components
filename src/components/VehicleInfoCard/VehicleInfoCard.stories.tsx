import type { Meta, StoryObj } from "@storybook/react";
import { VehicleInfoCard } from "./VehicleInfoCard";

const meta = {
  title: "C2 / VehicleInfoCard",
  component: VehicleInfoCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "At-a-glance summary card for a single autonomous ground vehicle. " +
          "Displays identity, operational status, position, speed, heading, battery, and mission state. " +
          "Left accent bar color matches vehicle status for rapid visual triage across a fleet grid.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: 300 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof VehicleInfoCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const now = new Date().toISOString();
const ago = (s: number) => new Date(Date.now() - s * 1000).toISOString();

export const NominalActive: Story = {
  name: "Nominal — Active Mission",
  args: {
    vehicle: {
      id: "UGV-001",
      type: "Autonomous Ground Vehicle",
      status: "NOMINAL",
      missionState: "ACTIVE",
      position: { lat: 38.8977, lon: -77.0365 },
      speedKph: 14.3,
      headingDeg: 272,
      batteryPct: 81,
      lastSeenAt: ago(3),
    },
  },
};

export const DegradedRTB: Story = {
  name: "Degraded — Return to Base",
  args: {
    vehicle: {
      id: "UGV-004",
      type: "Autonomous Ground Vehicle",
      status: "DEGRADED",
      missionState: "RTB",
      position: { lat: 38.9012, lon: -77.0401 },
      speedKph: 6.1,
      headingDeg: 95,
      batteryPct: 22,
      lastSeenAt: ago(8),
    },
  },
};

export const OfflineNoData: Story = {
  name: "Offline — No Data",
  args: {
    vehicle: {
      id: "UGV-007",
      type: "Autonomous Ground Vehicle",
      status: "OFFLINE",
      missionState: "STANDBY",
      batteryPct: 5,
      lastSeenAt: ago(620),
    },
  },
};

export const UnknownStandby: Story = {
  name: "Unknown — Standby",
  args: {
    vehicle: {
      id: "UGV-002",
      type: "Autonomous Ground Vehicle",
      status: "UNKNOWN",
      missionState: "STANDBY",
      lastSeenAt: ago(90),
    },
  },
};

export const MissionComplete: Story = {
  name: "Nominal — Mission Complete",
  args: {
    vehicle: {
      id: "UGV-003",
      type: "Autonomous Ground Vehicle",
      status: "NOMINAL",
      missionState: "COMPLETE",
      position: { lat: 38.8950, lon: -77.0340 },
      speedKph: 0,
      headingDeg: 0,
      batteryPct: 64,
      lastSeenAt: now,
    },
  },
};

/** Simulate a live fleet grid */
export const FleetGrid: Story = {
  name: "Fleet Grid (6 vehicles)",
  decorators: [
    () => (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 300px)",
          gap: 12,
        }}
      >
        {[
          { id: "UGV-001", status: "NOMINAL" as const, missionState: "ACTIVE" as const, batteryPct: 81, speedKph: 14.3, headingDeg: 272, position: { lat: 38.8977, lon: -77.0365 }, lastSeenAt: ago(3) },
          { id: "UGV-002", status: "NOMINAL" as const, missionState: "ACTIVE" as const, batteryPct: 67, speedKph: 9.8, headingDeg: 188, position: { lat: 38.9001, lon: -77.0312 }, lastSeenAt: ago(2) },
          { id: "UGV-003", status: "DEGRADED" as const, missionState: "RTB" as const, batteryPct: 22, speedKph: 6.1, headingDeg: 95, position: { lat: 38.9012, lon: -77.0401 }, lastSeenAt: ago(8) },
          { id: "UGV-004", status: "NOMINAL" as const, missionState: "COMPLETE" as const, batteryPct: 55, speedKph: 0, headingDeg: 0, position: { lat: 38.8950, lon: -77.0340 }, lastSeenAt: ago(12) },
          { id: "UGV-005", status: "UNKNOWN" as const, missionState: "STANDBY" as const, lastSeenAt: ago(95) },
          { id: "UGV-006", status: "OFFLINE" as const, missionState: "STANDBY" as const, batteryPct: 3, lastSeenAt: ago(680) },
        ].map((v) => (
          <VehicleInfoCard key={v.id} vehicle={{ type: "Autonomous Ground Vehicle", ...v }} />
        ))}
      </div>
    ),
  ],
  args: { vehicle: { id: "", status: "NOMINAL", missionState: "STANDBY" } },
};
