// Values must match VALID_STATUS on the server
export const status = [
  { value: "not-started", label: "Not started" },
  { value: "underway", label: "Underway" },
  { value: "completed", label: "Completed" },
];

export const statusLabel = (value) =>
  status.find((s) => s.value === value)?.label ?? value;
