let quantity = document.getElementById("productQuantities");
function IncrementQuantity() {
  quantity.textContent = Number(quantity.textContent) + 1;
  updatePrice();
  TotalPrice();
}
function DecrementQuantity() {
  if (quantity.textContent > 0) {
    quantity.innerText--;
  }
  updatePrice();
  TotalPrice();
}
function updatePrice() {
  let quantite = Number(
    document.getElementById("productQuantities").textContent
  );
  let price = Number(document.getElementById("priceOfProduct").textContent);
  let totalPrice = price * quantite;
  document.getElementById("totalPrice").textContent = totalPrice;
}
updatePrice();
function TotalPrice() {
  let sum = 0;
  let prices = document.getElementsByClassName("price");
  for (let i = 0; i < prices.length; i++) {
    sum += Number(prices[i].textContent); //57//70//101
  }
  console.log("somme:" + sum);
  let totalPrice = document.getElementById("orderPrice");
  totalPrice.textContent = sum;
}
TotalPrice();
