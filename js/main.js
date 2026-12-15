
const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");

const W = 900;
const H = 560;

canvas.width = W;
canvas.height = H;

let snowflakes = [];

for (let i = 0; i < 100; i++) {
  snowflakes.push({
    x: Math.random() * W,
    y: Math.random() * H,
    size: Math.random() * 2.5 + 1,
    speed: Math.random() * 1.2 + 0.4,
    drift: Math.random() * 0.5 - 0.25
  });
}

function roundedRect(x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function drawTree(x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Tronco
  roundedRect(-9, 0, 18, 34, 3, "#76503b");

  // Camadas da árvore
  const layers = [
    { y: -105, width: 35, color: "#174d3d" },
    { y: -78, width: 52, color: "#176044" },
    { y: -48, width: 70, color: "#124d3b" },
    { y: -16, width: 88, color: "#103f34" }
  ];

  layers.forEach((layer, i) => {
    ctx.fillStyle = layer.color;
    ctx.beginPath();
    ctx.moveTo(0, layer.y - 38);
    ctx.lineTo(-layer.width, layer.y + 25);
    ctx.lineTo(layer.width, layer.y + 25);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#dcece2";
    ctx.beginPath();
    ctx.moveTo(0, layer.y - 38);
    ctx.lineTo(-layer.width * 0.55, layer.y - 2);
    ctx.lineTo(-layer.width * 0.25, layer.y - 8);
    ctx.lineTo(0, layer.y + 1);
    ctx.lineTo(layer.width * 0.3, layer.y - 8);
    ctx.lineTo(layer.width * 0.55, layer.y - 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = i % 2 ? "#e8b95d" : "#c96c68";
    ctx.beginPath();
    ctx.arc(-layer.width * 0.35, layer.y + 8, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#f5d98c";
    ctx.beginPath();
    ctx.arc(layer.width * 0.32, layer.y + 12, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Estrela
  ctx.fillStyle = "#f6d47d";
  ctx.shadowColor = "#f6d47d";
  ctx.shadowBlur = 15;
  ctx.beginPath();
  ctx.arc(0, -145, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawHouse(x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Paredes
  roundedRect(-65, -90, 130, 100, 5, "#9b6255");

  // Telhado
  ctx.fillStyle = "#633f42";
  ctx.beginPath();
  ctx.moveTo(-78, -85);
  ctx.lineTo(0, -155);
  ctx.lineTo(78, -85);
  ctx.closePath();
  ctx.fill();

  // Neve no telhado
  ctx.strokeStyle = "#e9f1ed";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-73, -88);
  ctx.lineTo(0, -154);
  ctx.lineTo(73, -88);
  ctx.stroke();

  // Porta
  roundedRect(-14, -48, 29, 58, 5, "#543b35");

  // Janelas iluminadas
  roundedRect(-52, -67, 27, 27, 4, "#f5d58c");
  roundedRect(25, -67, 27, 27, 4, "#f5d58c");

  ctx.strokeStyle = "#8b5948";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-38, -67);
  ctx.lineTo(-38, -40);
  ctx.moveTo(-52, -53);
  ctx.lineTo(-25, -53);
  ctx.moveTo(39, -67);
  ctx.lineTo(39, -40);
  ctx.moveTo(25, -53);
  ctx.lineTo(52, -53);
  ctx.stroke();

  // Chaminé
  roundedRect(34, -150, 18, 43, 3, "#784d43");

  ctx.restore();
}

function drawGround() {
  ctx.fillStyle = "#dce9e6";
  ctx.fillRect(0, 390, W, 170);

  ctx.fillStyle = "#c7dcd6";
  ctx.beginPath();
  ctx.ellipse(120, 430, 220, 45, 0, 0, Math.PI * 2);
  ctx.ellipse(690, 455, 310, 60, 0, 0, Math.PI * 2);
  ctx.fill();

  // Caminho da praça
  ctx.fillStyle = "#eadfce";
  ctx.beginPath();
  ctx.moveTo(340, 560);
  ctx.lineTo(445, 390);
  ctx.lineTo(520, 390);
  ctx.lineTo(650, 560);
  ctx.closePath();
  ctx.fill();
}

function drawLights() {
  for (let i = 0; i < 12; i++) {
    const x = 80 + i * 67;
    const y = 125 + Math.sin(i * 0.8) * 16;

    ctx.fillStyle = "#e8bd72";
    ctx.shadowColor = "#e8bd72";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;
}

function drawSnow() {
  ctx.fillStyle = "#ffffff";

  snowflakes.forEach(flake => {
    ctx.globalAlpha = 0.5 + Math.random() * 0.5;
    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
    ctx.fill();

    flake.y += flake.speed;
    flake.x += flake.drift;

    if (flake.y > H) {
      flake.y = -5;
      flake.x = Math.random() * W;
    }

    if (flake.x > W) flake.x = 0;
    if (flake.x < 0) flake.x = W;
  });

  ctx.globalAlpha = 1;
}

function drawWorld() {
  // Céu
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#172f3b");
  sky.addColorStop(1, "#47636a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Lua
  ctx.fillStyle = "#f4e6c5";
  ctx.shadowColor = "#f4e6c5";
  ctx.shadowBlur = 25;
  ctx.beginPath();
  ctx.arc(750, 85, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Estrelas
  for (let i = 0; i < 45; i++) {
    const x = (i * 173) % W;
    const y = (i * 67) % 260;
    ctx.fillStyle = "#e8e4d4";
    ctx.fillRect(x, y, 2, 2);
  }

  // Montanhas distantes
  ctx.fillStyle = "#344f58";
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.lineTo(180, 180);
  ctx.lineTo(330, 340);
  ctx.lineTo(510, 200);
  ctx.lineTo(720, 340);
  ctx.lineTo(850, 210);
  ctx.lineTo(W, 330);
  ctx.lineTo(W, 420);
  ctx.lineTo(0, 420);
  ctx.fill();

  drawGround();

  drawTree(100, 405, 1.1);
  drawTree(790, 405, 1.15);
  drawTree(235, 420, 0.7);
  drawTree(670, 420, 0.75);

  drawHouse(450, 410, 1.1);
  drawLights();
  drawSnow();
}

function animate() {
  drawWorld();
  requestAnimationFrame(animate);
}

animate();

const seasonButton = document.getElementById("seasonButton");

if (seasonButton) {
  seasonButton.addEventListener("click", () => {
    const isWinter = seasonButton.textContent.includes("Inverno");
    seasonButton.textContent = isWinter ? "🍂 Outono" : "❄ Inverno";
  });
}
