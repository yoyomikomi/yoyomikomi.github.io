document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".search input");
  const searchButton = document.querySelector(".search button");

  if (searchInput) {
    const doSearch = () => {
      const query = searchInput.value.trim();
      if (query) {
        // Redirect to shop page with query in URL
        window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
      }
    };

    // Trigger search on Enter
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") doSearch();
    });

    // Trigger search on button click
    if (searchButton) searchButton.addEventListener("click", doSearch);
  }

  // ----- SHOP PAGE FILTERING -----
  if (window.location.pathname.endsWith("shop.html")) {
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get("search")?.toLowerCase() || "";

    if (searchQuery) {
      const products = document.querySelectorAll(".product-card");
      products.forEach(product => {
        const text = product.textContent.toLowerCase();
        product.style.display = text.includes(searchQuery) ? "block" : "none";
      });

      // Optionally, prefill the search input on shop page
      searchInput.value = urlParams.get("search");
    }
  }
});


const promo = document.querySelector(".home-promo p");
const promos = [
  "Special Promo: Buy Confidence get Arrogance!",
  "Limited Time: Lazy + Procrastination Combo Pack!",
  "Hot Deal: Buy Curiosity, get Anxiety free!"
];
let promoIndex = 0;

setInterval(() => {
    promoIndex = (promoIndex + 1) % promos.length;
    promo.textContent = promos[promoIndex];
}, 5000);

// Load cart count on every page
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
});

const products = {
  "Confidence": { 
    title: "Confidence",
    img: "./assets/confident.jpeg",
    desc: "With confidence, you can achieve just about anything, from giving a speech to taking people's hearts! Fact check everything before blurting out something. Product lasts if bought repeatedly. ",
    price: "Price: 100 mental energy",
    sold: "Sold: 10000 times bought",
    available: true,
    reviews: [
      "⭐️⭐️⭐️⭐️☆ Love this! Even though my opinion is wrong, others believed I was right!",
      "⭐️⭐️⭐️⭐️⭐️ Highly recommended for shy people to get through the day"
    ]
  },
  "Curiosity": {
    title: "Curiosity",
    img: "./assets/curious.jpeg",
    desc: "Ever wondered what happens if you open Pandora's box? Well, now you can! Warning: may cause uncontrollable Googling at 3am, burnout, dizziness, and feeling like you are never enough. Please watch out for the time.",
    price: "Price: 80 mental energy",
    sold: "Sold: 89 times bought",
    available: true,
    reviews: ["⭐️☆☆☆☆ makes me tired",
    "⭐️⭐️⭐️⭐️⭐️ HAHAHAHA I FEEL LIKE GOING INSANE OF QUESTIONS"
    ]
  },

  "Wisdom": {
    title: "Wisdom",
    img: "./assets/wise.jpeg",
    desc: "Instantly become the know-it-all everyone secretly resents but publicly admires. Make people respect you. Side effects include such as big expectations from people might occur. Don't lose yourself.",
    price: "Price: 500 mental energy",
    sold: "Sold: 2500 times bought",
    available: true,
    reviews: ["⭐️⭐️⭐️☆☆ People keep asking me for help but hey at least I got attention",
      "⭐️⭐️⭐️⭐️⭐️ My parents are now proud of me!"
    ]
  },

  "Generosity": {
    title: "Generosity",
    img: "./assets/generous.jpeg",
    desc: "Help others by giving them some of your assets. Make people like and respect you, but risk getting taken advantage of. Please watch out for your financial well-being before it crashes down.",
    price: "Price: 40 mental energy",
    sold: "Sold: 8000 times bought",
    available: true,
    reviews: ["⭐️⭐️⭐️⭐️⭐️ I can make tons of friends with these",
      "⭐️⭐️⭐️⭐️⭐️ Now I can guilt trip people into wanting something in return!"
    ]
  },

  "Honesty": {
    title: "Honesty",
    img: "./assets/honesty.jpeg",
    desc: "Be brutally real with yourself and others! May cause awkward silences and people avoiding you, but at least they know you're not lying. Warning: product cannot be returned once the truth is out.",
    price: "Price: 60 mental energy",
    sold: "Sold: 3100 times bought",
    available: true,
    reviews: [
      "⭐️⭐️⭐️☆☆☆ Lost three friends but at least I kept my dignity.",
      "⭐️⭐️⭐️⭐️⭐️ People actually trust me now, feels weird but good."
    ]
  },

  "Laughter": {
    title: "Laughter",
    img: "./assets/laughter.jpeg",
    desc: "Turn the most boring room into chaos with contagious giggles. Great for lifting moods, terrible for serious situations like funerals or exams. Use wisely—or recklessly, your choice. Just read the room, okay?",
    price: "Price: 90 mental energy",
    sold: "Sold: 7000 times bought",
    available: true,
    reviews: [
      "⭐️⭐️⭐️⭐️⭐️ Accidentally laughed during my professor's rant—class loved me!",
      "⭐️⭐️⭐️⭐️☆ Pretty fun, but my boss doesn't agree."
    ]
  },

  "Kindness": {
    title: "Kindness",
    img: "./assets/kindness.jpeg",
    desc: "Be so sweet that people either adore you or walk all over you. Comes with free warm hugs but limited self-protection. May cause chronic 'I can't say no' syndrome. Warning: may cause you to become a doormat.",
    price: "Price: 75 mental energy",
    sold: "Sold: 9500 times bought",
    available: true,
    reviews: [
      "⭐️⭐️⭐️⭐️⭐️ My friends love me now. Also, I haven't had a day off in weeks.",
      "⭐️⭐️⭐️☆☆☆ I gave my lunch away three times in one day. Help."
    ]
  },

  "Loyalty": {
    title: "Loyalty",
    img: "./assets/loyalty.jpeg",
    desc: "Stick to your friends like glue—even when they don't deserve it. Makes you reliable, dependable, and maybe just a little bit blind. Risk: becoming the group's emotional support dog. May make you disappointed sometimes.",
    price: "Price: 120 mental energy",
    sold: "Sold: 5600 times bought",
    available: true,
    reviews: [
      "⭐️⭐️⭐️⭐️⭐️ My best friend betrayed me, but I'm still here. 10/10.",
      "⭐️⭐️⭐️☆☆☆ Great, but I feel like I'm just a free therapist now."
    ]
  },

  "Magic": {
    title: "Magic",
    img: "./assets/magic.jpeg",
    desc: "Can't exist in the real world. Don't think magic can sudddenly solve all of your problems. Face reality and grow up like a reasonable adult would. You have to put in effort when you actually want something.",
    price: "Price: ∞ mental energy",
    sold: "Sold: 0 times bought",
    available: false,
    reviews: ["No reviews are available for this product.",]
  },

  "Optimism": {
    title: "Optimism",
    img: "./assets/optimism.jpeg",
    desc: "See sunshine in every thunderstorm! Great for motivation, terrible for realism. May cause people to think you're delusional, but hey, you're smiling while they stress. That's what life is all about, right?!",
    price: "Price: 85 mental energy",
    sold: "Sold: 4300 times bought",
    available: true,
    reviews: [
      "⭐️⭐️⭐️⭐️⭐️ Got dumped and still said 'at least I'm free now!'",
      "⭐️⭐️⭐️☆☆☆ My friends say I'm annoying, but I think they'll come around!"
    ]
  },

  "Playfulness": {
    title: "Playfulness",
    img: "./assets/playfulness.jpeg",
    desc: "Inject chaos into every moment. From harmless pranks to spontaneous dance battles, you'll never be bored again. Side effect: people may call you 'immature,' but secretly they wish they were you.",
    price: "Price: 50 mental energy",
    sold: "Sold: 8800 times bought",
    available: true,
    reviews: [
      "⭐️⭐️⭐️⭐️⭐️ Put googly eyes on everything in the office. Best day ever.",
      "⭐️⭐️⭐️☆☆☆ Fun, but now no one takes me seriously."
    ]
  },

  "Determination": {
    title: "Determination",
    img: "./assets/determination.jpeg",
    desc: "Push through every obstacle like a stubborn bull. Amazing for reaching goals, but may cause tunnel vision and stress. Once activated, product cannot be stopped until finished (or crashed). Please use moderately.",
    price: "Price: 200 mental energy",
    sold: "Sold: 6200 times bought",
    available: true,
    reviews: [
      "⭐️⭐️⭐️⭐️⭐️ Pulled three all-nighters straight, finished my thesis!",
      "⭐️⭐️⭐️☆☆☆ I forgot to eat for two days but hey, I didn't give up."
    ]
  }
  // add more personalities here
};

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("cart-count").textContent = cart.length;
}

let cartCount = parseInt(localStorage.getItem('cartCount')) || 0;
const cartCountElem = document.getElementById('cart-count');
if(cartCountElem) cartCountElem.textContent = cartCount;

function addToCart(productName) {
    const product = products[productName];
    if (!product) return;

    if (!product.available) {
        alert(`${productName} is not available in the real world! <3`);
        return;
    }

    // Get cart (as object with quantities)
    let cart = JSON.parse(localStorage.getItem("cart")) || {};

    if (cart[productName]) {
        cart[productName] += 1; // increase qty
    } else {
        cart[productName] = 1; // first time
      }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${productName} added to your cart!`);
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || {};
    let count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    const cartCountElem = document.getElementById("cart-count");
    if (cartCountElem) cartCountElem.textContent = count;
}


//display
function renderCheckout() {
    const cartDiv = document.getElementById("cart-items");
    const totalDiv = document.getElementById("cart-total");

    if (!cartDiv || !totalDiv) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || {};
    if (Object.keys(cart).length === 0) {
        cartDiv.textContent = "Oops! Your cart is empty. Please add items to your cart. Don't wanna be an empty shell now do we?";
        cartDiv.classList.add("empty-message");
        totalDiv.textContent = "Total: 0 mental energy";
        return;
    }

    let total = 0;
    cartDiv.innerHTML = "";

    for (let name in cart) {
        if (products[name]) {
            let item = products[name];
            let numericPrice = parseInt(item.price.replace(/\D/g, ""));
            let qty = cart[name];
            let itemTotal = numericPrice * qty;
            total += itemTotal;

            let div = document.createElement("div");
            div.classList.add("cart-item");
            div.innerHTML = `
                <img src="${item.img}" width="80">
                <strong>${name}</strong>
                <div class="quantity-box">
                    <button class="qty-btn" onclick="updateQuantity('${name}', -1)">-</button>
                    <span class="qty-number">${qty}x</span>
                    <button class="qty-btn" onclick="updateQuantity('${name}', 1)">+</button>
                </div>
                <span class="item-total">@ ${numericPrice} = ${itemTotal} mental energy</span>
                <hr>
            `;
            cartDiv.appendChild(div);

        }
    }

    totalDiv.innerHTML = `<strong>Total:</strong> ${total} mental energy`;
}

function clearCart() {
    localStorage.removeItem("cart");
    renderCheckout();
    updateCartCount();
}

document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    renderCheckout();

    const clearBtn = document.getElementById("clearCart");
    if (clearBtn) clearBtn.addEventListener("click", clearCart);

    const checkoutBtn = document.getElementById("checkout");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            alert("Your energy is drained!");
            clearCart();
        });
    }
});

function updateQuantity(productName, change) {
    let cart = JSON.parse(localStorage.getItem("cart")) || {};
    if (cart[productName]) {
        cart[productName] += change;
        if (cart[productName] <= 0) {
            delete cart[productName]; // remove if hits 0
        }
    } else if (change > 0) {
        cart[productName] = change; // add if not there yet
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCheckout();
    updateCartCount();
}

const urlParams = new URLSearchParams(window.location.search);
const productName = urlParams.get('name');

if (productName && products[productName]) {
    const product = products[productName];

    // Update product details
    const titleElem = document.getElementById('product-title');
    const imgElem = document.getElementById('product-img');
    const descElem = document.getElementById('product-desc');
    const priceElem = document.getElementById('product-price');
    const soldElem = document.getElementById('product-sold');
    const reviewsContainer = document.getElementById('product-reviews-list');
    const addButton = document.getElementById('add-to-heart');

    if(titleElem) titleElem.textContent = product.title;
    if(imgElem) imgElem.src = product.img;
    if(imgElem) imgElem.alt = productName;
    if(descElem) descElem.textContent = product.desc;
    if(soldElem) soldElem.textContent = product.sold;
    if(priceElem) priceElem.textContent = product.price;

    // Clear reviews container first
    if(reviewsContainer) {
        reviewsContainer.innerHTML = "";
        product.reviews.forEach(r => {
            const p = document.createElement('p');
            p.textContent = r;
            reviewsContainer.appendChild(p);
        });
    }

    if(addButton && product.available) {
        addButton.onclick = () => addToCart(productName);
    } else{
        addButton.onclick = () => alert(`${productName} is not available in the real world! <3`);
    }
  }
