const menuIcon = document.querySelector(".menu-icon");
const sideBar = document.querySelector(".nav-items");
const overLay = document.querySelector(".overlay");

document.addEventListener("click", (e) => {
   if(!e.target.classList.contains("overlay")) return;
  sideBar.classList.add("hide");
  overLay.classList.add("hide");
});

menuIcon.addEventListener("click", () => {
  sideBar.classList.remove("hide");
  overLay.classList.remove("hide");
  console.log(menuIcon.classList);
});
