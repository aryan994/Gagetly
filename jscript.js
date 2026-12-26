function searchProduct() {
    const searchText = document
        .getElementById("searchBox")
        .value
        .trim()
        .toLowerCase();

    const message = document.getElementById("searchMessage");

    const products = [
        { names: ["s25 ultra", "samsung s25"], link: "mobile.html#25" },
        { names: ["iphone"], link: "mobile.html#iphone" },
        { names: ["oneplus"], link: "mobile.html#oneplus" },
        { names: ["pixel"], link: "mobile.html#pixel" },
        { names: ["motorola"], link: "mobile.html#motorola" },

        { names: ["hp 15", "hp laptop"], link: "laptop.html#hp" },
        { names: ["macbook", "apple laptop"], link: "laptop.html#apple" },
        { names: ["asus"], link: "laptop.html#asus" },
        { names: ["thinkpad", "lenovo"], link: "laptop.html#lenovo1" },
        { names: ["acer aspire"], link: "laptop.html#acer1" },

        { names: ["samsung mini-led", "samsung tv"], link: "tv.html#samsung" },
        { names: ["lg oled"], link: "tv.html#lg" },
        { names: ["sony bravia"], link: "tv.html#sony" },
        { names: ["xiaomi"], link: "tv.html#xiaomi" },
        { names: ["acer tv"], link: "tv.html#acer" },

        { names: ["sony wh", "sony headphones"], link: "headphone.html#hsony" },
        { names: ["boat"], link: "headphone.html#hboat" },
        { names: ["jbl"], link: "headphone.html#hjbl" },
        { names: ["hyperx"], link: "headphone.html#hhyperx" },
        { names: ["boult"], link: "headphone.html#hboult" }
    ];

    const foundProduct = products.find(product =>
    searchText !== "" &&
    product.names.some(name =>
        name.includes(searchText) || searchText.includes(name)
    )
);
    

    if (foundProduct) {
        window.location.href = foundProduct.link;
    } else {
        message.textContent = "Product nahi mila. Naam dobara check karo.";
    }
}


const selectedProductId = window.location.hash.slice(1);

if (selectedProductId) {
    document.querySelectorAll("div[id]").forEach(function (product) {
        product.style.display =
            product.id === selectedProductId ? "block" : "none";
    });
}







//cart try:
function addToCart(name, price) {
    const cart = JSON.parse(localStorage.getItem("gadgetlyCart")) || [];
    const product = cart.find(item => item.name === name);

    if (product) {
        product.quantity++;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }

    localStorage.setItem("gadgetlyCart", JSON.stringify(cart));
    alert(name + " added tho the cart!");
}

function changeCartQuantity(index, change) {
    const cart = JSON.parse(localStorage.getItem("gadgetlyCart")) || [];
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("gadgetlyCart", JSON.stringify(cart));
    renderCart();
}

function removeCartItem(index) {
    const cart = JSON.parse(localStorage.getItem("gadgetlyCart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("gadgetlyCart", JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    if (!cartItems) return;

    const cart = JSON.parse(localStorage.getItem("gadgetlyCart")) || [];

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <section>
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price.toLocaleString("en-IN")}</p>
                <button onclick="changeCartQuantity(${index}, -1)">−</button>
                ${item.quantity}
                <button onclick="changeCartQuantity(${index}, 1)">+</button>
                <p>Item total: ₹${(item.price * item.quantity).toLocaleString("en-IN")}</p>
                <button onclick="removeCartItem(${index})">Remove</button>
            </section>
        `).join("");
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById("cartTotal").textContent =
        total.toLocaleString("en-IN");
}

function proceedToPay() {
    const cart = JSON.parse(localStorage.getItem("gadgetlyCart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty.");
    } else {
        alert("payment sucessfull.");
    }
}

renderCart();




function buyNow() {
    alert("Your order is being processed!");
}