import type { Preview } from "@storybook/react";
import "../src/tokens/global.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "c2-dark",
      values: [
        { name: "c2-dark", value: "#0a0e13" },
        { name: "c2-mid", value: "#141b24" },
        { name: "light", value: "#f8f8f8" },
      ],
    },
  },
};

export default preview;
