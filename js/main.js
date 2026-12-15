
const canvas = document.getElementById("world");
const ctx = canvas.getContext("2d");

const WIDTH = 640;
const HEIGHT = 440;

canvas.width = WIDTH;
canvas.height = HEIGHT;

ctx.imageSmoothingEnabled = false;

function rectangle(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawTree(x, y, size = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);

  rectangle(-5, 20, 10, 15, "#795438");
  rectangle(-20, 5, 40, 12, "#24513d");
  rectangle(-15, -8, 30, 15, "#286448");
  rectangle(-10, -20, 20, 14, "#347957");

  rectangle(-3, -27, 6, 6, "#e9c66f");
  rectangle(-14, 2, 5, 5, "#d65d58");
  rectangle(8, -5, 5, 5, "#e9c66f");
  rectangle(-5, -12, 5, 5, "#c8dce5");

  ctx.restore();
}

function drawHouse(x, y, color) {
  rectangle(x, y + 20, 100, 65, color);

  ctx.fillStyle = "#743e38";
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 25);
  ctx.lineTo(x + 50, y - 20);
  ctx.lineTo(x + 110, y + 25);
  ctx.closePath();
  ctx.fill();

  rectangle(x + 15, y + 40, 20, 25, "#f3ce83");
  rectangle(x + 65, y + 40, 20, 25, "#f3ce83");
  rectangle(x + 43, y + 55, 15, 30, "#593b32");
}

function drawWorld() {
  rectangle(0, 0, WIDTH, HEIGHT, "#d8e5dc");

  rectangle(0, 0, WIDTH, 110, "#8eae9b");
  rectangle(0, 330, WIDTH, 110, "#91b09c");

  rectangle(0, 185, WIDTH, 70, "#d2c5aa");
  rectangle(275, 0, 90, HEIGHT, "#d2c5aa");

  for (let x = 10; x < WIDTH; x += 55) {
    rectangle(x, 215, 22, 4, "#b7a98f");
  }

  for (let y = 10; y < HEIGHT; y += 45) {
    rectangle(315, y, 4, 20, "#b7a98f");
  }

  drawHouse(35, 65, "#9a6251");
  drawHouse(500, 65, "#7d7060");

  drawTree(120, 145, 1.1);
  drawTree(465, 145, 1.1);
  drawTree(90, 335, 1);
  drawTree(540, 335, 1);

  drawTree(320, 175, 2.5);

  rectangle(265, 270, 22, 20, "#b64e4e");
  rectangle(273, 270, 6, 20, "#e9c66f");
  rectangle(300, 275, 22, 18, "#477b63");
  rectangle(308, 275, 6, 18, "#e9c66f");
  rectangle(345, 270, 22, 20, "#b64e4e");

  // Pontinhos de neve no chão
  for (let i = 0; i < 55; i++) {
    const x = (i * 83) % WIDTH;
    const y = (i * 47) % HEIGHT;
    rectangle(x, y, 3, 3, "#f5f5eb");
  }
}

// Neve animada
const snowflakes = Array.from({ length: 65 }, () => ({
  x: Math.random() * WIDTH,
  y: Math.random() * HEIGHT,
  size: Math.random() * 3 + 1,
  speed: Math.random() * 1.1 + 0.4,
  drift: Math.random() * 0.5 - 0.25
}));

function drawSnow() {
  snowflakes.forEach(flake => {
    flake.y += flake.speed;
    flake.x += flake.drift;

    if (flake.y > HEIGHT) {
      flake.y = -5;
      flake.x = Math.random() * WIDTH;
    }

    if (flake.x > WIDTH) flake.x = 0;
    if (flake.x < 0) flake.x = WIDTH;

    rectangle(
      flake.x,
      flake.y,
      flake.size,
      flake.size,
      "#ffffff"
    );
  });
}

// Brilho suave das janelas
function drawGlow(time) {
  const intensity = 0.12 + Math.sin(time / 650) * 0.05;

  const windows = [
    [35 + 25, 105],
    [35 + 75, 105],
    [500 + 25, 105],
    [500 + 75, 105]
  ];

  windows.forEach(([x, y]) => {
    ctx.save();
    ctx.globalAlpha = intensity;
    ctx.fillStyle = "#ffca65";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

// Animação principal
function animate(time = 0) {
  drawWorld();
  drawGlow(time);
  drawSnow();

  requestAnimationFrame(animate);
}

animate();

// Botão de estação
const seasonButton = document.getElementById("seasonButton");

if (seasonButton) {
  seasonButton.addEventListener("click", () => {
    seasonButton.textContent =
      seasonButton.textContent.includes("Inverno")
        ? "🍂 Outono"
        : "❄ Inverno";
  });
}
