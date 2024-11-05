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
});






function checkValidation() {
  let formName = document.querySelector("#name").value.trim();
  let nameError = document.querySelector(".name-error");
  let formAddress = document.querySelector("#email").value.trim();
  let emailError = document.querySelector(".email-error");
  let formNumber = document.querySelector("#phone").value.trim();
  let numberError = document.querySelector(".number-error");
  let name = document.querySelector("#name");
  let address = document.querySelector("#email");
  let phone = document.querySelector("#phone");
  let result = true;
  if (formName === "") {
    handleError(name, nameError);
    result = false;
  } else {
    handleSucess(name, nameError);
  }

  if (formAddress === "") {
    handleError(address, emailError);
    result = false;
  } else if (!isEmail(formAddress)) {
    handleError(address, emailError);
    emailError.innerText = "Not a Valid Email";
    result = false;
  } else {
    handleSucess(address, emailError);
  }

  if (formNumber === "") {
    handleError(phone, numberError);
    result = false;
  } else {
    handleSucess(phone, numberError);
  }
  return result;
}

function handleError(element, errorElement) {
  errorElement.style.display = "inline";
  element.classList.add("error-line");
}

function handleSucess(element, errorElement) {
  errorElement.style.display = "none";
  element.classList.remove("error-line");
}

function isEmail(email) {
  return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
    email
  );
}


const emailLabel = document.querySelector(".Account-information");
const emailInput = document.querySelector("#email");
const TelephoneInput = document.querySelector("#mobile-number");
const shippingAddressLabel = document.querySelector(".shipping-address");
const shippingAddress = document.querySelector("#shipping-address");
const shippingCity = document.querySelector("#shipping-city");
const shippingState = document.querySelector("#shipping-state");
const shippingPinCode = document.querySelector("#shipping-pincode");
const billingAddressLabel = document.querySelector(".billing-address");
const billingAddress = document.querySelector("#billing-address");
const billingCity = document.querySelector("#shipping-city");
const billingState = document.querySelector("#billing-state");
const billingPinCode = document.querySelector("#billing-pincode");
const CVVLabel = document.querySelector("#cvv");


let checkoutForm = document.querySelector(".checkout-form");
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
});


const inputs = document.querySelectorAll(".input input");
inputs.forEach((input) => {
    input.addEventListener('input', () => {
    if(input.value === "") {
      input.classList.remove("filled");
    }else {
      input.classList.add("filled");
    }
  });
})
