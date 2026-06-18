import type { Meta, StoryObj } from "@storybook/react";
import { AlertPanel, type Alert } from "./AlertPanel";

const meta = {
  title: "C2 / AlertPanel",
  component: AlertPanel,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Scrollable, prioritized alert feed for the OverWatch C2 interface. " +
          "Alerts are auto-sorted by severity (CRITICAL → WARNING → INFO → DEBUG). " +
          "Operators can dismiss individual alerts or clear all. " +
          "Designed for rapid triage in field conditions.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AlertPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

const t = (offsetSeconds: number) =>
  new Date(Date.now() - offsetSeconds * 1000).toISOString();

const SAMPLE_ALERTS: Alert[] = [
  {
    id: "1",
    severity: "CRITICAL",
    source: "UGV-004",
    message: "Collision avoidance system failure — vehicle halted",
    timestamp: t(5),
  },
  {
    id: "2",
    severity: "WARNING",
    source: "UGV-002",
    message: "Battery at 18% — estimated 4 min operational time remaining",
    timestamp: t(42),
  },
  {
    id: "3",
    severity: "WARNING",
    source: "COMMS",
    message: "Link latency exceeded 800ms threshold on channel B",
    timestamp: t(90),
  },
  {
    id: "4",
    severity: "INFO",
    source: "UGV-001",
    message: "Waypoint 7 of 12 reached — proceeding on route",
    timestamp: t(120),
  },
  {
    id: "5",
    severity: "INFO",
    source: "NAV",
    message: "GPS accuracy degraded to ±4.2m in sector Charlie",
    timestamp: t(180),
  },
  {
    id: "6",
    severity: "DEBUG",
    source: "UGV-003",
    message: "Perception pipeline restart — frame 4421",
    timestamp: t(240),
  },
];

export const Default: Story = {
  args: {
    alerts: SAMPLE_ALERTS,
    title: "Alerts",
  },
};

export const CriticalOnly: Story = {
  name: "Critical Alerts Only",
  args: {
    alerts: SAMPLE_ALERTS.filter((a) => a.severity === "CRITICAL"),
    title: "Alerts",
  },
};

export const Empty: Story = {
  args: {
    alerts: [],
    title: "Alerts",
  },
};

export const HighVolume: Story = {
  name: "High Volume (scrollable)",
  args: {
    alerts: Array.from({ length: 20 }, (_, i) => ({
      id: String(i),
      severity: (["CRITICAL", "WARNING", "INFO", "DEBUG"] as const)[i % 4],
      source: `UGV-${String((i % 6) + 1).padStart(3, "0")}`,
      message: `Simulated alert message ${i + 1} — system event data would appear here`,
      timestamp: t(i * 15),
    })),
    title: "Alerts",
  },
};
