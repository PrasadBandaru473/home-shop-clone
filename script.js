const error = document.querySelector(".error");
const menuIcon = document.querySelector(".menu-icon");
const sideBar = document.querySelector(".nav-items");
const overLay = document.querySelector(".overlay");
const body = document.querySelector("body");
document.addEventListener("click", (e) => {
  if (!e.target.classList.contains("overlay")) return;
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
let hiddenInputs = document.querySelectorAll(".billing-class");
// let checked = false;
checkbox.addEventListener("click", (e) => {
  if (checkbox.checked) {
    hiddenInputs.forEach((input) => {
      input.classList.remove("hidden-inputs");
    });
  } else {
    hiddenInputs.forEach((input) => {
      input.classList.add("hidden-inputs");
    });
  }
});

function checkValidation() {
  const emailInput = document.querySelector("#email");
  if (emailInput.value === "" || !isEmail(emailInput.value)) {
    handleError(emailInput);
  } else {
    handleSucess(emailInput);
  }

  const TelephoneInput = document.querySelector("#mobile-number");
  if (
    TelephoneInput.value === "" ||
    isNaN(TelephoneInput.value) ||
    TelephoneInput.value.length < 10
  ) {
    handleError(TelephoneInput);
  } else {
    handleSucess(TelephoneInput);
  }

  const shippingAddress = document.querySelector("#shipping-address");
  const shippingCity = document.querySelector("#shipping-city");
  const shippingState = document.querySelector("#shipping-state");
  const shippingPinCode = document.querySelector("#shipping-pincode");
  const billingAddress = document.querySelector("#billing-address-input");
  const billingCity = document.querySelector("#billing-city-input");
  const billingState = document.querySelector("#billing-state");
  const billingPinCode = document.querySelector("#billing-pincode");
  isAddress(shippingAddress);
  isCityOrState(shippingCity);
  isCityOrState(shippingState);
  isPincode(shippingPinCode);
  isAddress(billingAddress);
  isCityOrState(billingCity);
  isCityOrState(billingState);
  isPincode(billingPinCode);

  const cvv = document.querySelector("#cvv");

  if (cvv.value == "" || isNaN(cvv.value) || cvv.value.length != 3) {
    handleError(cvv);
  } else {
    handleSucess(cvv);
  }

  const cardNumber = document.querySelector("#card-number");
  const cardName = document.querySelector("#card-name");
  isAddress(cardName);
  if(cardNumber.value === '' || isNaN(cardNumber.value) || cardNumber.value.length != 16) {
    handleError(cardNumber)
  }else {
    handleSucess(cardNumber);
  }
}

function handleError(element) {
  element.parentElement.childNodes[5].style.visibility = "visible";
  element.parentElement.childNodes[3].style.color = "#dd2c00";
}

function handleSucess(element) {
  element.parentElement.childNodes[5].style.visibility = "hidden";
  element.parentElement.childNodes[3].style.color = "#757575";
}

function isEmail(email) {
  return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
    email
  );
}

const checkoutForm = document.querySelector(".checkout-form");
checkoutForm.addEventListener("change", (e) => {
  if(e.target.classList.contains("checkbox-change")) return;
  checkValidation();
  e.preventDefault();
});
checkoutForm.addEventListener("submit", (e) => {
  checkValidation();
  e.preventDefault();
});

function isAddress(element) {
  if (
    element.value === "" ||
    !isNaN(element.value) ||
    element.value.length < 5
  ) {
    handleError(element);
  } else {
    handleSucess(element);
  }
}

function isCityOrState(element) {
  if (
    element.value === "" ||
    !isNaN(element.value) ||
    element.value.length < 3
  ) {
    handleError(element);
  } else {
    handleSucess(element);
  }
}

function isPincode(element) {
  if (
    element.value === "" ||
    isNaN(element.value) ||
    element.value.length < 6
  ) {
    handleError(element);
  } else {
    handleSucess(element);
  }
}

const inputs = document.querySelectorAll(".input input");

inputs.forEach((input) => {
  input.addEventListener("input", () => {
    if (input.value === "") {
      input.classList.remove("filled");
    } else {
      input.classList.add("filled");
    }
  });
});

window.onload = emptyField;

function emptyField() {
  inputs.forEach((input) => {
    input.value = "";
  });
}

const backPage = document.querySelector(".back-arrow");
backPage.addEventListener("click", () => {
  console.log("clicked");
})
