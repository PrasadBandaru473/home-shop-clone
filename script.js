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


const checkbox = document.querySelector("#billing-address");
let hiddenInputs = document.querySelectorAll('.billing-class');
// let checked = false;
checkbox.addEventListener('click', (e) => {
  if(checkbox.checked) {
    hiddenInputs.forEach((input) => {
      input.classList.remove("hidden-inputs");
      console.log(input.classList);
    });
  }else {
      hiddenInputs.forEach((input) => {
        input.classList.add("hidden-inputs");
      });
  }
  console.log(checkbox.checked);
});
