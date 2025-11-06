const menuBtn = document.getElementById("buton");
const menuLinks = document.getElementById("menuLinks");

menuBtn.addEventListener("click", () => {
    menuLinks.classList.toggle("mostrar");
});

