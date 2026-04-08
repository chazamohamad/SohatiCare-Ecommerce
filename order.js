document.getElementById("first-name").addEventListener("blur", function (e) {
  var spanErr = document.getElementById("spanFN");
  spanErr.style.color = "red";
  spanErr.style.fontSize = "10px";
  if (e.target.value === "") {
    e.target.style.border = " 2px solid red";
    spanErr.textContent = "enter your FirstName";
  } else {
    var regex = /^[a-zA-Z]+$/;
    if (!regex.test(e.target.value)) {
      spanErr.textContent = "enter your FirstName correctly";
      e.target.style.border = " 2px solid red";
    } else {
      spanErr.textContent = "";
      e.target.style.border = "2px solid #2ab89e";
    }
  }
});

document.getElementById("last-name").addEventListener("blur", function (e) {
  var spanLN = document.getElementById("spanLN");
  spanLN.style.color = "red";
  spanLN.style.fontSize = "10px";
  if (e.target.value === "") {
    e.target.style.border = " 2px solid red";
    spanLN.textContent = "enter your LastName";
  } else {
    var regex = /^[a-zA-Z]+$/;
    if (!regex.test(e.target.value)) {
      spanLN.textContent = "enter your LastName correctly";
      e.target.style.border = " 2px solid red";
    } else {
      spanLN.textContent = "";
      e.target.style.border = "2px solid #2ab89e";
    }
  }
});

document.getElementById("email").addEventListener("blur", function (e) {
  var spanE = document.getElementById("spanE");
  spanE.style.color = "red";
  spanE.style.fontSize = "10px";
  if (e.target.value === "") {
    e.target.style.border = " 2px solid red";
    spanE.textContent = "enter your email";
  } else {
    var regex = /^.+@.+\..+$/;
    if (!regex.test(e.target.value)) {
      spanE.textContent = "enter your email correctly";
      e.target.style.border = " 2px solid red";
    } else {
      spanE.textContent = "";
      e.target.style.border = "2px solid #2ab89e";
    }
  }
});

document.getElementById("number").addEventListener("blur", function (e) {
  var spanN = document.getElementById("spanN");
  spanN.style.color = "red";
  spanN.style.fontSize = "10px";
  if (e.target.value === "") {
    e.target.style.border = " 2px solid red";
    spanN.textContent = "enter your number";
  } else {
    var regex = /^[0-9]{2}\-[0-9]{6}$/;
    if (!regex.test(e.target.value)) {
      spanN.textContent = "enter your number correctly";
      e.target.style.border = " 2px solid red";
    } else {
      spanN.textContent = "";
      e.target.style.border = "2px solid #2ab89e";
    }
  }
});

document.getElementById("adress").addEventListener("blur", function (e) {
  var spanA = document.getElementById("spanA");
  spanA.style.color = "red";
  spanA.style.fontSize = "10px";
  if (e.target.value === "") {
    e.target.style.border = " 2px solid red";
    spanA.textContent = "enter your Adress";
  } else {
    var regex = /^[A-Z]{1}[a-z]+/;
    if (!regex.test(e.target.value)) {
      spanA.textContent = "enter your Adress correctly";
      e.target.style.border = " 2px solid red";
    } else {
      spanA.textContent = "";
      e.target.style.border = "2px solid #2ab89e";
    }
  }
});
// var form = document.querySelector("form");
// form.addEventListener("submit", function (e) {
//   var name = form.elements.firstName.value;
//   document.getElementById("mess").textContent =
//     "Thank You For Your Order  Mr(s) " + name + "!";
//   document.getElementById("mess").style.color = "#2ab89e";
//   document.getElementById("mess").style.fontWeight = "bold";
//   e.preventDefault();
// });
var form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var loading = document.getElementById("loading");
  loading.style.display = "block";
  var name = form.elements.firstName.value;
  var gender;
  if (document.getElementById("genderM").checked == true)
    // document.getElementById("mess").textContent =
    //   "Thank You For Your Order  Mr " + name + "!";
    gender = "Mr";

  if (document.getElementById("genderF").checked == true)
    // document.getElementById("mess").textContent =
    //   "Thank You For Your Order  Mrs " + name + "!";
    gender = "Mrs";
  setTimeout(() => {
    document.getElementById("mess").style.display = "block";
    document.getElementById("mess").textContent =
      "Thank You For Your Order   " + gender + " " + name + "!";
    document.getElementById("mess").style.color = "#2ab89e";
    document.getElementById("mess").style.fontWeight = "bold";
    document.getElementById("orderForm").style.display = "none";
    document.getElementById("order-section").style.height = "200px";
  }, 3000);
});
