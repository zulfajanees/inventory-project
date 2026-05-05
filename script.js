const data = [
  { Name: "School bag", Price: 500, Stock: 1 }
];

const container = document.getElementById("products");
container.innerHTML = "";

data.forEach(item => {
  let div = document.createElement("div");
  div.innerHTML = `
    <h3>${item.Name}</h3>
    <p>Price: ₹${item.Price}</p>
    <p>Stock: ${item.Stock}</p>
    <hr>
  `;
  container.appendChild(div);
});