function registerUser(){

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = {
    name:name,
    email:email,
    password:password
  };

  localStorage.setItem("student", JSON.stringify(user));

  alert("Registration Successful");

  window.location.href = "login.html";
}

function loginUser(){

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let student = JSON.parse(localStorage.getItem("student"));

  if(email === student.email && password === student.password){

    alert("Login Successful");

    window.location.href = "exam.html";

  }else{

    alert("Incorrect Login Details");
  }
}