import React from "react";
import { createRoot } from "react-dom/client";
import ColorChanger from "./ColorChanger.jsx";

const colors = [
  { name: "Light Blue", value: "#bde3ff" },
  { name: "Mint", value: "#a9efd4" },
  { name: "Yellow", value: "#ffe68a" },
  { name: "Pink", value: "#ffc4d8" },
  { name: "Lavender", value: "#d8c6ff" }
];

createRoot(document.getElementById("root")).render(
  <ColorChanger colors={colors} />
);
