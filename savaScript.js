function validateForm() {

  // Get values
  let fullname = document.getElementById("fullname").value.trim();
  let mobile = document.getElementById("mobile").value.trim();
  let email = document.getElementById("email").value.trim();
  let age = document.getElementById("age").value.trim();
  let address = document.getElementById("address").value.trim();

  // Error elements
  let nameError = document.getElementById("nameError");
  let mobileError = document.getElementById("mobileError");
  let emailError = document.getElementById("emailError");
  let ageError = document.getElementById("ageError");
  let addressError = document.getElementById("addressError");

  // Clear errors
  nameError.innerHTML = "";
  mobileError.innerHTML = "";
  emailError.innerHTML = "";
  ageError.innerHTML = "";
  addressError.innerHTML = "";

  let isValid = true;

  // Full name
  if (fullname === "") {
    nameError.innerHTML = "Full name is required";
    isValid = false;
  }

  // Mobile
  if (mobile === "") {
    mobileError.innerHTML = "Mobile number is required";
    isValid = false;
  } else if (isNaN(mobile) || mobile.length < 9) {
    mobileError.innerHTML = "Enter a valid mobile number";
    isValid = false;
  }

  // Email
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    emailError.innerHTML = "Email is required";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    emailError.innerHTML = "Enter a valid email";
    isValid = false;
  }

  // Age
  if (age === "") {
    ageError.innerHTML = "Age is required";
    isValid = false;
  } else if (isNaN(age) || age <= 0) {
    ageError.innerHTML = "Age must be a number";
    isValid = false;
  }

  // Address
  if (address === "") {
    addressError.innerHTML = "Address is required";
    isValid = false;
  }

  return isValid;
}

