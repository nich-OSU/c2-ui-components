import type { Meta, StoryObj } from "@storybook/react";
import { StatusBadge } from "./StatusBadge";

const meta = {
  title: "C2 / StatusBadge",
  component: StatusBadge,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Displays the operational state of an autonomous ground vehicle or system component. " +
          "Used throughout the OverWatch C2 interface wherever vehicle health needs to be communicated at a glance.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    status: {
      control: "select",
      options: ["NOMINAL", "DEGRADED", "OFFLINE", "UNKNOWN"],
      description: "Operational status of the vehicle or subsystem",
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
    },
    animate: {
      control: "boolean",
      description: "Animate the indicator dot (defaults to true for NOMINAL)",
    },
  },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

// --- Individual states ---

export const Nominal: Story = {
  args: { status: "NOMINAL" },
};

export const Degraded: Story = {
  args: { status: "DEGRADED" },
};

export const Offline: Story = {
  args: { status: "OFFLINE" },
};

export const Unknown: Story = {
  args: { status: "UNKNOWN" },
};

// --- Size variants ---

export const AllSizes: Story = {
  name: "All Sizes",
  args: { status: "NOMINAL" },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <StatusBadge status="NOMINAL" size="sm" />
      <StatusBadge status="NOMINAL" size="md" />
      <StatusBadge status="NOMINAL" size="lg" />
    </div>
  ),
};

// --- All statuses at once (fleet overview) ---

export const FleetSnapshot: Story = {
  name: "Fleet Snapshot",
  args: { status: "NOMINAL" },
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: 16,
        background: "var(--bg-surface)",
        borderRadius: 4,
        border: "1px solid var(--border-subtle)",
        minWidth: 200,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          color: "var(--text-muted)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: 4,
        }}
      >
        Fleet Status
      </span>
      {(["NOMINAL", "DEGRADED", "OFFLINE", "UNKNOWN"] as const).map((s) => (
        <div
          key={s}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}
        >
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-secondary)" }}>
            UGV-{String(Math.floor(Math.random() * 9) + 1).padStart(3, "0")}
          </span>
          <StatusBadge status={s} size="sm" />
        </div>
      ))}
    </div>
  ),
};
