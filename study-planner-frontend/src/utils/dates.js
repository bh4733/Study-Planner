const parseDay = (value) => {
  if (typeof value !== "string" || value === "") return null;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const formatDate = (value) => {
  const date = parseDay(value);
  return date
    ? date.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "No deadline";
};

// Turns a Date into "YYYY-MM-DD" using local time, the same format the
// server stores deadlines in
/** @param {Date} date */
export const toISODate = (date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${String(date.getFullYear())}-${month}-${day}`;
};

export const todayISO = () => toISODate(new Date());

export const formatDateForInput = (value) =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "";

export const daysUntil = (value) => {
  const date = parseDay(value);
  if (!date) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((date - today) / 86400000);
};
