var form = document.querySelector("form");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var loading = document.getElementById("loading");
  loading.style.display = "block";
  setTimeout(() => {
    document.getElementById("mess").style.display = "block";
    document.getElementById("mess").textContent = "Thank You For Your Message!";
    document.getElementById("mess").style.color = "#2ab89e";
    document.getElementById("mess").style.fontWeight = "bold";
    document.getElementById("contactForm").style.display = "none";
    document.getElementById("contact-section").style.height = "200px";
  }, 3000);
});
