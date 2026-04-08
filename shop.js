function clicCart() {
  var count = document.getElementById("count-cart");
  count.textContent = Number(count.textContent) + 1;
}
document
  .getElementById("product-image")
  .addEventListener("mouseover", function (e) {
    e.target.src = "images/Products/Cetaphil.png";
  });
document
  .getElementById("product-image")
  .addEventListener("mouseout", function (e) {
    e.target.src = "images/Products/mustela.png";
  });

function addMore() {
  document.getElementById("moreProduct").style.display = "flex";
  document.getElementById("see-more").style.display = "none";
}
