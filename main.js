
const enterButton = document.getElementById("enterButton");
const aboutButton = document.getElementById("aboutButton");

enterButton.addEventListener("click", () => {
  alert("Nosso Wonderland está sendo preparado!");
});

aboutButton.addEventListener("click", () => {
  alert(
    "Um mundo natalino onde você poderá criar seu avatar, decorar sua árvore e explorar uma vila mágica!"
  );
});
