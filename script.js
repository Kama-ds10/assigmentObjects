const wishlist = [
  {
    name: "Gucci duffle bag",
    price: "$960",
    oldPrice: "$1160",
    image: "images/bag.jpeg",
    discount: "-35%"
  },
  {
    name: "RGB liquid CPU Cooler",
    price: "$1960",
    image: "images/music.jpeg"
  },
  {
    name: "Gamepad",
    price: "$550",
    image: "images/blackPad.jpeg"
  },
  {
    name: "Jacket",
    price: "$750",
    image: "images/jacketBlack.jpeg"
  }
];

const recommended = [
  {
    name: "Gaming Laptop",
    price: "$960",
    oldPrice: "$1160",
    image: "images/BlackLaptop.jpeg",
    discount: "-35%"
  },
  {
    name: "Gaming Monitor",
    price: "$1160",
    image: "images/monitor.jpeg"
  },
  {
    name: "Red Gamepad",
    price: "$560",
    image: "images/pad.jpeg"
  },
  {
    name: "Keyboard",
    price: "$200",
    image: "images/keyboard.jpeg"
  }
];

function renderProducts(products, containerId) {
  const container = document.getElementById(containerId);

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      ${product.discount ? `<span class="badge">${product.discount}</span>` : ""}

      <img src="${product.image}" alt="${product.name}" />
      <button>Add To Cart</button>

      <h4>${product.name}</h4>

      <p>
        <span class="price">${product.price}</span>
        ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ""}
      </p>

    `;

    container.appendChild(card);
  });
}

renderProducts(wishlist, "wishlist-container");
renderProducts(recommended, "recommended-container");