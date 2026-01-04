const ring = document.getElementById("ring");
const percentEl = document.getElementById("percent");
const subEl = document.getElementById("sub");
const elapsedEl = document.getElementById("elapsed");
const remainingEl = document.getElementById("remaining");
const dayCountEl = document.getElementById("dayCount");
const precisionEl = document.getElementById("precision");
const yearMetaEl = document.getElementById("yearMeta");
const quarterEl = document.getElementById("quarter");
const seasonEl = document.getElementById("season");
const monthEl = document.getElementById("month");
const nowTimeEl = document.getElementById("nowTime");
const timelineMarker = document.getElementById("timelineMarker");
const monthNodes = document.querySelectorAll(".month");

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function pad(value, size) {
  return String(value).padStart(size, "0");
}

function formatSpan(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const millis = Math.floor(ms % 1000);
  return `${days}d ${pad(hours, 2)}h ${pad(minutes, 2)}m ${pad(seconds, 2)}s ${pad(millis, 3)}ms`;
}

function getSeason(monthIndex) {
  if (monthIndex === 11 || monthIndex <= 1) {
    return { name: "Winter", accent: "#0f63ff", soft: "rgba(15, 99, 255, 0.18)" };
  }
  if (monthIndex >= 2 && monthIndex <= 4) {
    return { name: "Spring", accent: "#16a34a", soft: "rgba(22, 163, 74, 0.18)" };
  }
  if (monthIndex >= 5 && monthIndex <= 7) {
    return { name: "Summer", accent: "#f59e0b", soft: "rgba(245, 158, 11, 0.18)" };
  }
  return { name: "Autumn", accent: "#ea580c", soft: "rgba(234, 88, 12, 0.18)" };
}

function tick() {
  const now = new Date();
  const year = now.getFullYear();
  const start = new Date(year, 0, 1, 0, 0, 0, 0);
  const end = new Date(year + 1, 0, 1, 0, 0, 0, 0);

  const totalMs = end - start;
  const elapsedMs = now - start;
  const remainingMs = end - now;
  const percent = (elapsedMs / totalMs) * 100;

  const totalDays = Math.round(totalMs / 86400000);
  const dayIndex = Math.floor(elapsedMs / 86400000) + 1;
  const leap = totalDays === 366 ? "Leap year" : "Standard year";
  const monthIndex = now.getMonth();
  const quarter = Math.floor(monthIndex / 3) + 1;
  const season = getSeason(monthIndex);
  const timeStamp = `${pad(now.getHours(), 2)}:${pad(now.getMinutes(), 2)}:${pad(now.getSeconds(), 2)}.${pad(now.getMilliseconds(), 3)}`;

  ring.style.setProperty("--p", percent.toFixed(6));
  ring.style.setProperty("--angle", (percent * 3.6).toFixed(3));
  document.documentElement.style.setProperty("--accent", season.accent);
  document.documentElement.style.setProperty("--accent-soft", season.soft);

  percentEl.textContent = `${percent.toFixed(6)}%`;
  subEl.textContent = `${leap} - ${totalDays} days total`;
  elapsedEl.textContent = formatSpan(elapsedMs);
  remainingEl.textContent = formatSpan(Math.max(remainingMs, 0));
  dayCountEl.textContent = `Day ${dayIndex} of ${totalDays}`;
  precisionEl.textContent = "100ms cadence";
  yearMetaEl.textContent = `${year} - Local time`;
  quarterEl.textContent = `Q${quarter}`;
  seasonEl.textContent = season.name;
  monthEl.textContent = monthNames[monthIndex];
  nowTimeEl.textContent = timeStamp;

  if (timelineMarker) {
    timelineMarker.style.left = `${percent}%`;
    timelineMarker.setAttribute("title", `${monthNames[monthIndex]} • Day ${dayIndex}`);
  }

  monthNodes.forEach((node, index) => {
    node.classList.toggle("active", index === monthIndex);
  });

  window.requestAnimationFrame(() => {
    setTimeout(tick, 100);
  });
}

tick();
