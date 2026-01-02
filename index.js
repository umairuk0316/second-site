const menuBtn = document.querySelector(".second-button");
const closeBtn = document.querySelector(".close");
const menu = document.querySelector(".listing");

menuBtn.addEventListener("click", () => {
  menu.classList.add("show");
});

closeBtn.addEventListener("click", () => {
  menu.classList.remove("show");
});
