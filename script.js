//save user information in local storage
function saveUserData() {
  let userName = document.getElementById("userName").value;
  let age = document.getElementById("userAge").value;

  localStorage.setItem("name", userName);
  localStorage.setItem("age", age);

  //alert("Data saved successfully!")
}

//retrieve user information from local storage
function getUserData() {
  let name = localStorage.getItem("name");
  let age = localStorage.getItem("age");
  if (age >= 18) {
    const access = document.getElementById("content");
    access.innerHTML = `Hello ${name}! You are eligible to access Adult content.`;
  } else {
    const access = document.getElementById("content-p");
    access.innerHTML = `Hello ${name}! You are NOT eligible to access Adult content.`;
  }
}
getUserData();

//greeting the user
function greetUser() {
  const greeting = localStorage.getItem("name");
  const age = localStorage.getItem("age");
  document.getElementById("greeting").innerHTML =
    `Hello ${greeting}! You are ${age} years old. Welcome to our website!`;
}
greetUser();

//calculate age in months
function calculateAgeInMonths() {
  const age = localStorage.getItem("age");
  const name = localStorage.getItem("name");
  const ageInMonths = age * 12;
  document.getElementById("ageInMonths").innerHTML =
    `Hello ${name}! Your age in months is: ${ageInMonths} months.`;
}
calculateAgeInMonths();

//display a motivational quote
function displayMotivationalQuote() {
  const age = localStorage.getItem("age");
  const name = localStorage.getItem("name");
  let quote = "";

  if (age < 18) {
    quote =
      "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.";
  } else {
    quote =
      "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.";
  }
  for (let i = 0; i < 5; i++) {
    document.getElementById("motivationalQuote").innerHTML +=
      `Hello ${name}! Here is a motivational quote for you: "${quote}" <br><br>`;
  }
}
displayMotivationalQuote();
