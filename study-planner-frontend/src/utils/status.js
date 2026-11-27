// Values must match VALID_STATUS on the server
export const status = [
  { value: "not-started", label: "Not started" },
  { value: "underway", label: "Underway" },
  { value: "completed", label: "Completed" },
];

// Bootstrap colour for each status badge
export const statusColour = {
  "not-started": "light",
  underway: "info",
  completed: "success",
};

/**
 * @param {string} value
 * @returns {string}
 */
export const statusLabel = (value) =>
  status.find((s) => s.value === value)?.label ?? value;
