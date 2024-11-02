const menuIcon = document.querySelector(".menu-icon");
const sideBar = document.querySelector(".nav-items");
const overLay = document.querySelector(".overlay");
const body = document.querySelector("body");
document.addEventListener("click", (e) => {
   if(!e.target.classList.contains("overlay")) return;
  sideBar.classList.add("hide");
  overLay.classList.add("hide");
  body.classList.remove("overlay-no-scrolling");
});

menuIcon.addEventListener("click", () => {
  sideBar.classList.remove("hide");
  overLay.classList.remove("hide");
  body.classList.add("overlay-no-scrolling");
});
