const uv = window.uvValue; 

const canvas = document.getElementById("gaugeCanvas");
const ctx = canvas.getContext("2d");
const cx = 125,
  cy = 130,
  r = 90;

const segments = [
  { color: "#4CAF50", from: Math.PI, to: Math.PI * 1.22 },
  { color: "#8BC34A", from: Math.PI * 1.22, to: Math.PI * 1.44 },
  { color: "#FFC107", from: Math.PI * 1.44, to: Math.PI * 1.66 },
  { color: "#FF9800", from: Math.PI * 1.66, to: Math.PI * 1.88 },
  { color: "#F44336", from: Math.PI * 1.88, to: Math.PI * 2 },
];

segments.forEach((seg) => {
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, r, seg.from, seg.to);
  ctx.closePath();
  ctx.fillStyle = seg.color;
  ctx.fill();
});

ctx.beginPath();
ctx.arc(cx, cy, r * 0.6, 0, Math.PI * 2);
ctx.fillStyle = "#fff";
ctx.fill();

const angle = Math.PI + (Math.min(uv, 11) / 11) * Math.PI;
const nx = cx + r * 0.75 * Math.cos(angle);
const ny = cy + r * 0.75 * Math.sin(angle);
ctx.beginPath();
ctx.moveTo(cx, cy);
ctx.lineTo(nx, ny);
ctx.strokeStyle = "#1a1a1a";
ctx.lineWidth = 3;
ctx.stroke();

ctx.beginPath();
ctx.arc(cx, cy, 8, 0, Math.PI * 2);
ctx.fillStyle = "#1a1a1a";
ctx.fill();

const label = document.getElementById("uvLabel");
if (uv <= 2) {
  label.textContent = "Low";
  label.style.color = "#4CAF50";
} else if (uv <= 5) {
  label.textContent = "Moderate";
  label.style.color = "#FFC107";
} else if (uv <= 7) {
  label.textContent = "High";
  label.style.color = "#FF9800";
} else {
  label.textContent = "Very High";
  label.style.color = "#F44336";
}
