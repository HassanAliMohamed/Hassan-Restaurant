// function validateForm() {
//   let fullname = document.getElementById("fullname").value.trim();
//   let mobile = document.getElementById("mobile").value.trim();
//   let email = document.getElementById("email").value.trim();
//   let age = document.getElementById("age").value.trim();
//   let address = document.getElementById("address").value.trim();



//   // Empty fields check
//   if (fullname === "" || mobile === "" || email === "" || age === "" || address === "") {
//     alert("All fields are required");
//     return false;
//   }

//   // Mobile number validation (digits only)
//   if (isNaN(mobile) || mobile.length < 9) {
//     alert("Enter a valid mobile number");
//     return false;
//   }

//   // Email validation
//   let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailPattern.test(email)) {
//     alert("Enter a valid email address");
//     return false;
//   }

//   // Age validation
//   if (isNaN(age) || age <= 0) {
//     alert("Age must be a number");
//     return false;
//   }

//   if (age <= 0 || age > 120) {
//     alert("Please enter a valid age");
//     return false;
//   }

//   alert("Registration successful!");
//   return true;
// }












// // // Full Registration Form Validation

// // function validateForm() {

// //   // Get values
// //   let fullname = document.getElementById("fullname").value.trim();
// //   let mobile = document.getElementById("mobile").value.trim();
// //   let email = document.getElementById("email").value.trim();
// //   let age = document.getElementById("age").value.trim();
// //   let address = document.getElementById("address").value.trim();

// //   // 1. Empty fields validation
// //   if (fullname === "") {
// //     alert("Full name is required");
// //     return false;
// //   }

// //   if (mobile === "") {
// //     alert("Mobile number is required");
// //     return false;
// //   }

// //   if (email === "") {
// //     alert("Email is required");
// //     return false;
// //   }

// //   if (age === "") {
// //     alert("Age is required");
// //     return false;
// //   }

// //   if (address === "") {
// //     alert("Address is required");
// //     return false;
// //   }

// //   // 2. Mobile number validation (numbers only)
// //   if (isNaN(mobile)) {
// //     alert("Mobile number must contain numbers only");
// //     return false;
// //   }

// //   if (mobile.length < 9) {
// //     alert("Mobile number must be at least 9 digits");
// //     return false;
// //   }

// //   // 3. Email validation
// //   let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// //   if (!emailPattern.test(email)) {
// //     alert("Please enter a valid email address");
// //     return false;
// //   }

// //   // 4. Age validation
// //   if (isNaN(age)) {
// //     alert("Age must be a number");
// //     return false;
// //   }

// //   if (age <= 0 || age > 120) {
// //     alert("Please enter a valid age");
// //     return false;
// //   }

// //   // 5. Success message
// //   alert("Registration successful! Welcome to our restaurant ");

// //   return true;
// // }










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
