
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
  // Neve no chão
  rectangle(0, 0, WIDTH, HEIGHT, "#d8e5dc");

  // Gramado e áreas verdes
  rectangle(0, 0, WIDTH, 110, "#8eae9b");
  rectangle(0, 330, WIDTH, 110, "#91b09c");

  // Caminhos da praça
  rectangle(0, 185, WIDTH, 70, "#d2c5aa");
  rectangle(275, 0, 90, HEIGHT, "#d2c5aa");

  // Pequenos detalhes do caminho
  for (let x = 10; x < WIDTH; x += 55) {
    rectangle(x, 215, 22, 4, "#b7a98f");
  }

  for (let y = 10; y < HEIGHT; y += 45) {
    rectangle(315, y, 4, 20, "#b7a98f");
  }

  // Casinhas
  drawHouse(35, 65, "#9a6251");
  drawHouse(500, 65, "#7d7060");

  // Árvores da praça
  drawTree(120, 145, 1.1);
  drawTree(465, 145, 1.1);
  drawTree(90, 335, 1);
  drawTree(540, 335, 1);

  // Árvore central
  drawTree(320, 175, 2.5);

  // Presentes
  rectangle(265, 270, 22, 20, "#b64e4e");
  rectangle(273, 270, 6, 20, "#e9c66f");
  rectangle(300, 275, 22, 18, "#477b63");
  rectangle(308, 275, 6, 18, "#e9c66f");
  rectangle(345, 270, 22, 20, "#b64e4e");

  // Neve decorativa
  for (let i = 0; i < 55; i++) {
    const x = (i * 83) % WIDTH;
    const y = (i * 47) % HEIGHT;
    rectangle(x, y, 3, 3, "#f5f5eb");
  }
}

drawWorld();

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
