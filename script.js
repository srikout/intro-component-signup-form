let firstName = document.getElementById("input-firstName");
let lastName = document.getElementById("input-lastName");
let mail = document.getElementById("input-email");
let password = document.getElementById("input-password");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let form = document.getElementById("sign-up");

function validateFirstName() {
  if (firstName.value.trim() === "") {
    // empty firstName
    document.getElementById("error-firstName-text").classList.remove("hidden");
    document.getElementById("error-firstName-image").classList.remove("hidden");
    firstName.classList.add("border-red-400");
    return false;
  } else {
    // firstName entered
    document.getElementById("error-firstName-text").classList.add("hidden");
    document.getElementById("error-firstName-image").classList.add("hidden");
    firstName.classList.remove("border-red-400");
    return true;
  }
}

function validateLastName() {
  if (lastName.value.trim() === "") {
    // empty lastName
    document.getElementById("error-lastName-text").classList.remove("hidden");
    document.getElementById("error-lastName-image").classList.remove("hidden");
    lastName.classList.add("border-red-400");
    return false;
  } else {
    // lastName entered
    document.getElementById("error-lastName-text").classList.add("hidden");
    document.getElementById("error-lastName-image").classList.add("hidden");
    lastName.classList.remove("border-red-400");
    return true;
  }
}

function validateEmail() {
  if (mail.value.trim() === "") {
    //empty email
    mail.classList.add("border-red-400");
    mail.classList.remove("text-red-400");
    document.getElementById("error-email-text").classList.remove("hidden");
    document.getElementById("error-email-text").innerText =
      "Looks like this is not valid Email";
    document.getElementById("error-email-image").classList.remove("hidden");
    return false;
  } else if (!emailPattern.test(mail.value.trim())) {
    //wrong email pattern
    mail.placeholder = "email@example.com";
    mail.classList.add("text-red-400");
    mail.classList.add("border-red-400");
    document.getElementById("error-email-text").classList.remove("hidden");
    document.getElementById("error-email-image").classList.remove("hidden");
    return false;
  } else {
    //valid email
    mail.placeholder = "Email Address";
    mail.classList.remove("border-red-400");
    mail.classList.remove("text-red-400");
    document.getElementById("error-email-text").classList.add("hidden");
    document.getElementById("error-email-image").classList.add("hidden");
    return true;
  }
}

function validatePassword() {
  if (password.value.trim() === "") {
    document.getElementById("error-password-text").classList.remove("hidden");
    document.getElementById("error-password-image").classList.remove("hidden");
    password.classList.add("border-red-400");
    return false;
  } else {
    //valid password
    document.getElementById("error-password-text").classList.add("hidden");
    document.getElementById("error-password-image").classList.add("hidden");
    password.classList.remove("border-red-400");
    return true;
  }
}

//INPUT EVENTS
firstName.addEventListener("input", validateFirstName);
lastName.addEventListener("input", validateLastName);
mail.addEventListener("input", validateEmail);
password.addEventListener("input", validatePassword);

//SUBMIT FORM
form.addEventListener("submit", (event) => {
  event.preventDefault();
  let isFirstNameValid = validateFirstName();
  let isLastNameValid = validateLastName();
  let isEmailValid = validateEmail();
  let isPasswordValid = validatePassword();

  if (isFirstNameValid && isLastNameValid && isEmailValid && isPasswordValid) {
    let userInfo = {
      firstName: firstName.value,
      lastName: lastName.value,
      email: mail.value,
      password: password.value,
    };
    console.log(userInfo);
  }
});

// form.addEventListener("submit", (event) => {
//   event.preventDefault();

//   if (lastName.value.length < 1) {
//     document.getElementById("error-lastName-text").classList.remove("hidden");
//     document.getElementById("error-lastName-image").classList.remove("hidden");
//     lastName.classList.add("border-red-400");
//   } else {
//     document.getElementById("error-lastName-text").classList.add("hidden");
//     document.getElementById("error-lastName-image").classList.add("hidden");
//     lastName.classList.remove("border-red-400");
//   }

//   if (mail.value.length < 1) {
//     mail.placeholder = "email@example.com";
//     mail.classList.add("text-red-400");
//     document.getElementById("error-email-text").classList.remove("hidden");
//     document.getElementById("error-email-image").classList.remove("hidden");
//     mail.classList.add("border-red-400");
//   } else {
//     document.getElementById("error-email-text").classList.add("hidden");
//     document.getElementById("error-email-image").classList.add("hidden");
//     mail.classList.remove("border-red-400");
//   }

//   if (password.value.length < 1) {
//     document.getElementById("error-password-text").classList.remove("hidden");
//     document.getElementById("error-password-image").classList.remove("hidden");
//     password.classList.add("border-red-400");
//   } else {
//     document.getElementById("error-password-text").classList.add("hidden");
//     document.getElementById("error-password-image").classList.add("hidden");
//     password.classList.remove("border-red-400");
//   }

// let userInfo = {
//   FirstName: firstName.value,
//   LastName: lastName.value,
//   email: mail.value,
//   password: password.value,
// };
// console.log(userInfo);
