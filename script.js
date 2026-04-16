// THEME SWITCH
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });

  document.querySelectorAll(".like").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
    });
  });

  let cart = 0;

document.querySelectorAll(".cart").forEach(btn => {
  btn.addEventListener("click", () => {
    cart++;
    alert("Produit ajouté ! Total : " + cart);
  });
});

let sound = new Audio("https://www.myinstants.com/media/sounds/button-click.mp3");

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    sound.play();
  });
});