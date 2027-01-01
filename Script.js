const productsData = [
    { id: 1, brand: "AURA BEAUTY", sku: "serum-101", category: "Serums, Face Care", name: "Acio Searum", price: 199, image: "./image/HOME/29.png", desc: "Deep hydration and skin repair serum formulated with active botanicals to restore natural glow and smooth uneven texture." },
    { id: 2, brand: "AURA NATURALS", sku: "body-102", category: "Body Care, Moisturizers", name: "Aloe Vera", price: 189, image: "./image/HOME/61.png", desc: "Pure soothing aloe vera gel that cools, hydrates, and calms irritated skin for a fresh everyday feel." },
    { id: 3, brand: "AURA COSMETICS", sku: "body-103", category: "Body Care, Lotions", name: "Body Lotion", price: 159, image: "./image/HOME/1.png", desc: "Rich daily body moisturizer that locks in 24-hour hydration without leaving a greasy residue." },
    { id: 4, brand: "AURA BEAUTY", sku: "mask-104", category: "Face Care, Masks", name: "Clay face Mask", price: 169, image: "./image/HOME/69.png", desc: "Detoxifying mineral clay mask that draws out impurities, tightens pores, and leaves skin feeling refreshed." },
    { id: 5, brand: "AURA COSMETICS", sku: "eye-105", category: "Face Care, Eye Creams", name: "Eye Cream", price: 169, image: "./image/HOME/49.png", desc: "Targeted peptide eye cream designed to visibly reduce dark circles, fine lines, and morning puffiness." },
    { id: 6, brand: "AURA BEAUTY", sku: "scrub-383", category: "Body Care, Exfoliators, Face Creams", name: "Face Scrub", price: 198, image: "./image/HOME/57.png", desc: "Peach & Apricot exfoliating face scrub with natural micro-particles to gently polish away dead skin cells." },
    { id: 7, brand: "AURA NATURALS", sku: "toner-107", category: "Face Care, Toners", name: "Face Toner", price: 198, image: "./image/HOME/5.png", desc: "Alcohol-free balancing toner that refreshes skin pH, minimizes pores, and preps skin for serums." },
    { id: 8, brand: "AURA BEAUTY", sku: "mist-108", category: "Face Care, Mists", name: "Facial Mist", price: 180, image: "./image/HOME/37.png", desc: "Ultra-fine hydrating facial mist infused with rosewater and antioxidants for an instant midday glow." },
    { id: 9, brand: "AURA COSMETICS", sku: "serum-109", category: "Serums, Anti-Aging", name: "Facial Serum", price: 140, image: "./image/HOME/21.png", desc: "Lightweight daily radiance serum packed with vitamins to brighten dull skin and boost elasticity." },
    { id: 10, brand: "AURA STUDIO", sku: "mkp-110", category: "Makeup, Foundation", name: "Foundation", price: 159, image: "./image/HOME/25.png", desc: "Breathable liquid foundation offering buildable medium-to-full coverage with a natural satin finish." },
    { id: 11, brand: "AURA NATURALS", sku: "wash-111", category: "Face Care, Cleansers", name: "Gentele Face Wash", price: 229, image: "./image/HOME/33.png", desc: "Soap-free gentle foaming cleanser that removes dirt and makeup while preserving natural moisture." },
    { id: 12, brand: "AURA COSMETICS", sku: "cream-112", category: "Face Care, Day Creams", name: "Glow Day Cream", price: 229, image: "./image/HOME/13.png", desc: "Illuminating day cream enriched with niacinamide to hydrate and protect skin throughout the day." },
    { id: 13, brand: "AURA COSMETICS", sku: "cream-33", category: "Body Care, Face Creams, Face Mists", name: "Luxury Face Cream", price: 119, image: "./image/HOME/65.png", desc: "Restorative collagen-infused luxury cream that firms, nourishes, and deeply softens dry skin." },
    { id: 14, brand: "AURA COSMETICS", sku: "cream-114", category: "Face Care, Night Creams", name: "Night Cream", price: 119, image: "./image/HOME/9.png", desc: "Overnight skin recovery cream that repairs the moisture barrier while you sleep." },
    { id: 15, brand: "AURA BEAUTY", sku: "moist-115", category: "Face Care, Moisturizers", name: "Peptide Moisturizer", price: 200, image: "./image/HOME/53.png", desc: "Triple-peptide firming moisturizer with hyaluronic acid for plump, youthful-looking skin." },
    { id: 16, brand: "AURA BEAUTY", sku: "serum-116", category: "Serums, Night Care", name: "Retinol Serum", price: 189, image: "./image/HOME/41.png", desc: "Encapsulated retinol night serum that smooths fine lines and accelerates overnight skin renewal." },
    { id: 17, brand: "AURA NATURALS", sku: "mask-117", category: "Face Care, Sleeping Masks", name: "Sleeping Mask", price: 200, image: "./image/HOME/73.png", desc: "Intensive overnight gel sleeping mask that replenishes lost hydration for dewy morning skin." },
    { id: 18, brand: "AURA SUN", sku: "sun-118", category: "Sun Care, Face Care", name: "Sun Spf-50", price: 259, image: "./image/HOME/45.png", desc: "Broad-spectrum SPF 50 PA++++ invisible sunscreen with zero white cast and lightweight feel." },
    { id: 19, brand: "AURA SUN", sku: "sun-119", category: "Sun Care, Serums", name: "Vit C Sun Care", price: 199, image: "./image/HOME/17.png", desc: "Antioxidant Vitamin C sun protection fluid that shields against UV rays while brightening skin tone." }
];


let cart = JSON.parse(localStorage.getItem("mania_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("mania_wishlist")) || [];

document.addEventListener("DOMContentLoaded", function () {
    injectStyles();
    createPopups();
    setupProductCards();
    updateNavbarBadges();
    setupSorting();
    setupNewsletter();
    setupContactForm();
    setupVideoCartButtons();
    setupShopNowTop();
});

/* Part 2*/
function injectStyles() {
    const style = document.createElement("style");
    style.textContent = [
        ".product-card-enhanced { position: relative !important; overflow: visible !important; transition: all 0.25s ease; }",
        ".product-card-enhanced:hover { box-shadow: 0 8px 20px rgba(0,0,0,0.08); z-index: 50; border-bottom-left-radius: 0 !important; border-bottom-right-radius: 0 !important; }",
        ".quick-view-btn { position: absolute; top: 85px; left: 50%; transform: translateX(-50%); background: #8957ff; color: #fff; border: none; padding: 6px 14px; border-radius: 6px; font-size: 13px; font-weight: 500; opacity: 0; visibility: hidden; transition: 0.2s ease; z-index: 99 !important; cursor: pointer !important; box-shadow: 0 4px 10px rgba(137, 87, 255, 0.4); }",
        ".product-card-enhanced:hover .quick-view-btn { opacity: 1; visibility: visible; }",
        ".card-actions { position: absolute !important; top: 100% !important; left: -1px !important; right: -1px !important; background: #ffffff !important; border: 1px solid #eee !important; border-top: none !important; border-radius: 0 0 12px 12px !important; padding: 8px 12px 14px !important; height: auto !important; min-height: 0 !important; display: flex !important; flex-direction: column !important; align-items: center !important; gap: 8px !important; opacity: 0; visibility: hidden; transition: 0.2s ease; z-index: 99 !important; box-shadow: 0 10px 20px rgba(0,0,0,0.08) !important; }",
        ".product-card-enhanced:hover .card-actions { opacity: 1; visibility: visible; }",
        ".add-cart-btn { background: #8957ff; color: white; border: none; padding: 7px 18px; border-radius: 20px; font-size: 13px; font-weight: 500; cursor: pointer !important; width: 75%; }",
        ".add-cart-btn:hover { background: #6f3ce8; }",
        ".wishlist-btn { background: transparent; border: none; color: #444; font-size: 13px; display: flex; align-items: center; gap: 5px; cursor: pointer !important; padding: 2px 0; }",
        ".wishlist-btn.active { color: #e63946; font-weight: 600; }",
        ".nav-badge { background: #8957ff; color: white; font-size: 11px; padding: 2px 6px; border-radius: 50%; position: relative; top: -8px; left: -4px; }",
        "#cartDrawer { position: fixed !important; top: 0 !important; right: -460px !important; width: 420px !important; max-width: 94vw !important; height: 100vh !important; background: #f7f7f9 !important; box-shadow: -4px 0 20px rgba(0,0,0,0.15) !important; z-index: 9999 !important; transition: right 0.3s ease !important; display: flex !important; flex-direction: column !important; padding: 0 !important; }",
        "#cartDrawer.open { right: 0 !important; }",
        "#drawerOverlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 9990 !important; display: none; }",
        "#drawerOverlay.show { display: block; }",
        "#quickViewModal { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: #fff; padding: 24px; border-radius: 12px; width: 650px; max-width: 92vw; z-index: 10000 !important; display: none; box-shadow: 0 10px 30px rgba(0,0,0,0.25); }",
        "#quickViewModal.show { display: block; }"
    ].join("\n");
    document.head.appendChild(style);
}
function createPopups() {
    const overlay = document.createElement("div");
    overlay.id = "drawerOverlay";
    overlay.onclick = closeAllPopups;
    document.body.appendChild(overlay);

    const drawer = document.createElement("div");
    drawer.id = "cartDrawer";
    drawer.style.cssText = "position:fixed;top:0;right:-460px;width:420px;max-width:94vw;height:100vh;background:#f7f7f9;box-shadow:-4px 0 20px rgba(0,0,0,0.15);z-index:9999;transition:right 0.3s ease;display:flex;flex-direction:column;padding:0;";

    drawer.innerHTML = [
        '<div class="d-flex justify-content-between align-items-center bg-white border-bottom px-4 py-3">',
        '  <div class="d-flex align-items-center gap-2">',
        '    <i class="bi bi-bag fs-5"></i>',
        '    <h6 class="m-0 fw-semibold" style="font-size:17px;">Your Cart</h6>',
        '    <span id="drawerCartCount" class="badge rounded-pill" style="background:#0e1222;color:#fff;font-size:12px;padding:4px 9px;">0</span>',
        '  </div>',
        '  <button type="button" class="btn-close" id="closeCartDrawerBtn"></button>',
        '</div>',
        '<div id="cartItemsContainer" class="flex-grow-1 overflow-auto p-3" style="overscroll-behavior:contain;"></div>',
        '<div id="cartDrawerFooter" class="bg-white border-top p-3"></div>'
    ].join("");

    document.body.appendChild(drawer);
    document.getElementById("closeCartDrawerBtn").onclick = closeAllPopups;

    const qvModal = document.createElement("div");
    qvModal.id = "quickViewModal";
    const closeQvBtn = document.createElement("button");
    closeQvBtn.type = "button";
    closeQvBtn.id = "closeQvBtn";
    closeQvBtn.className = "btn-close";
    closeQvBtn.style.cssText = "position:absolute;top:16px;right:18px;z-index:10;";
    closeQvBtn.onclick = closeAllPopups;

    const qvContent = document.createElement("div");
    qvContent.className = "row g-0";
    qvContent.id = "quickViewContent";

    qvModal.appendChild(closeQvBtn);
    qvModal.appendChild(qvContent);
    document.body.appendChild(qvModal);
}

/* Part 3 */
function setupProductCards() {
    const cards = document.querySelectorAll(".image > div, .popular > div, .shope > div");

    cards.forEach(function (card) {
        card.classList.add("product-card-enhanced");
        const pTags = card.querySelectorAll("p");
        if (pTags.length < 2) return;

        const rawName = pTags[0].innerText.trim();
        const rawPrice = parseFloat(pTags[1].innerText.replace("$", "").trim()) || 0;
        const imgEl = card.querySelector("img");
        const imgSrc = imgEl ? imgEl.getAttribute("src") : "";

        let product = productsData.find(function (p) {
            return p.name.toLowerCase() === rawName.toLowerCase();
        });

        if (!product) {
            product = { id: Date.now() + Math.random(), name: rawName, price: rawPrice, image: imgSrc, desc: "Premium skincare product." };
        }

        card.dataset.price = product.price;
        card.dataset.name = product.name;

        const qvBtn = document.createElement("button");
        qvBtn.type = "button";
        qvBtn.className = "quick-view-btn";
        qvBtn.innerText = "Quick View";
        qvBtn.onclick = function (e) {
            e.preventDefault();
            e.stopPropagation();
            openQuickView(product);
        };
        card.appendChild(qvBtn);

        const isWishlisted = wishlist.some(function (item) { return item.name === product.name; });
        const actionsDiv = document.createElement("div");
        actionsDiv.className = "card-actions";

        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "add-cart-btn";
        addBtn.innerText = "Add to cart";
        addBtn.onclick = function (e) {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product, 1);
            addBtn.innerText = "Added";
            setTimeout(function () { addBtn.innerText = "Add to cart"; }, 1200);
        };

        const wishBtn = document.createElement("button");
        wishBtn.type = "button";
        wishBtn.className = isWishlisted ? "wishlist-btn active" : "wishlist-btn";
        wishBtn.innerText = isWishlisted ? "♥ Added" : "♡ Wishlist";
        wishBtn.onclick = function (e) {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product, wishBtn);
        };
        actionsDiv.appendChild(addBtn);
        actionsDiv.appendChild(wishBtn);
        card.appendChild(actionsDiv);
    });
}

function addToCart(product, qty) {
    const existing = cart.find(function (item) { return item.name === product.name; });
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: qty });
    }
    saveAndRefreshCart();
    openCartDrawer();
}

function updateQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveAndRefreshCart();
}

function saveAndRefreshCart() {
    localStorage.setItem("mania_cart", JSON.stringify(cart));
    updateNavbarBadges();
    renderCartItems();
}
/*  Part 4*/

       let appliedDiscount = 0;
function renderCartItems() {
    const container = document.getElementById("cartItemsContainer");
    const footer = document.getElementById("cartDrawerFooter");
    const countBadge = document.getElementById("drawerCartCount");
    if (!container || !footer) return;

    const totalQty = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
    if (countBadge) countBadge.innerText = totalQty;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = '<div class="text-center text-muted py-5 mt-5"><i class="bi bi-bag-x fs-1 d-block mb-2"></i><p>Your cart is currently empty.</p></div>';
        footer.innerHTML = "";
        return;
    }

    let subtotal = 0;

    // 1. Cart Product Cards
    cart.forEach(function (item, idx) {
        subtotal += item.price * item.qty;
        const card = document.createElement("div");
        card.className = "bg-white rounded-4 p-3 mb-3 d-flex align-items-center justify-content-between shadow-sm";
        card.style.border = "1px solid #efefef";

        card.innerHTML = [
            '<div class="d-flex align-items-center gap-3">',
            '  <div class="rounded-3 d-flex align-items-center justify-content-center" style="width:68px;height:68px;background:#f8f8f8;padding:6px;">',
            '    <img src="' + item.image + '" style="max-width:100%;max-height:100%;object-fit:contain;">',
            '  </div>',
            '  <div>',
            '    <h6 class="m-0 fw-semibold" style="font-size:15px;color:#111;">' + item.name + '</h6>',
            '    <div class="d-inline-flex align-items-center rounded-pill mt-2 px-2 py-1" style="background:#f4f4f6;">',
            '      <button type="button" class="btn btn-sm border-0 py-0 px-2 fw-bold" id="cDec-' + idx + '">−</button>',
            '      <span class="px-2 fw-semibold" style="font-size:13px;">' + item.qty + '</span>',
            '      <button type="button" class="btn btn-sm border-0 py-0 px-2 fw-bold" id="cInc-' + idx + '">+</button>',
            '    </div>',
            '  </div>',
            '</div>',
            '<div class="text-end">',
            '  <span class="fw-bold" style="font-size:15px;color:#111;">$' + (item.price * item.qty).toFixed(2) + '</span>',
            '</div>'
        ].join("");

        container.appendChild(card);
        document.getElementById("cDec-" + idx).onclick = function () { updateQty(idx, -1); };
        document.getElementById("cInc-" + idx).onclick = function () { updateQty(idx, 1); };
    });

    
    const suggestion = productsData.find(function (p) {
        return !cart.some(function (c) { return c.name === p.name; });
    }) || productsData[0];

    const likeBanner = document.createElement("div");
    likeBanner.className = "text-center fw-semibold py-2 px-3 rounded-3 mb-3";
    likeBanner.style.cssText = "background:#f2efe4;color:#222;font-size:14px;";
    likeBanner.innerText = "Products you may like";
    container.appendChild(likeBanner);

    const recCard = document.createElement("div");
    recCard.className = "bg-white rounded-4 p-3 mb-3 d-flex align-items-center justify-content-between shadow-sm";
    recCard.style.border = "1px solid #efefef";
    recCard.innerHTML = [
        '<div class="d-flex align-items-center gap-3">',
        '  <div class="rounded-3 d-flex align-items-center justify-content-center" style="width:68px;height:68px;background:#f8f8f8;padding:6px;">',
        '    <img src="' + suggestion.image + '" style="max-width:100%;max-height:100%;object-fit:contain;">',
        '  </div>',
        '  <div>',
        '    <h6 class="m-0 fw-semibold" style="font-size:15px;color:#111;">' + suggestion.name + '</h6>',
        '    <p class="m-0 fw-bold mt-1" style="font-size:15px;color:#111;">$' + suggestion.price.toFixed(2) + '</p>',
        '  </div>',
        '</div>',
        '<button type="button" id="addRecBtn" class="btn text-white d-flex align-items-center justify-content-center" style="background:#0e1222;width:32px;height:32px;border-radius:6px;font-size:18px;padding:0;">+</button>'
    ].join("");
    container.appendChild(recCard);
    document.getElementById("addRecBtn").onclick = function () {
        addToCart(suggestion, 1);
    };

   
    const aiBar = document.createElement("div");
    aiBar.className = "rounded-3 px-3 py-2 mb-3 text-white fw-semibold d-flex align-items-center gap-2";
    aiBar.style.cssText = "background:linear-gradient(90deg, #5c7cfa 0%, #845ef7 100%);font-size:14px;cursor:pointer;";
    aiBar.innerHTML = '<span>✨</span><span>AI Product Suggestions</span>';
    aiBar.onclick = function () {
        const randomProd = productsData[Math.floor(Math.random() * productsData.length)];
        addToCart(randomProd, 1);
    };
    container.appendChild(aiBar);

    
    const finalTotal = Math.max(0, subtotal - appliedDiscount);
    const payBox = document.createElement("div");
    payBox.className = "bg-white rounded-3 p-3";
    payBox.innerHTML = [
        '<h6 class="text-center fw-bold mb-3" style="font-size:15px;color:#111;">Payment Details</h6>',
        '<div class="d-flex justify-content-between align-items-center" style="font-size:14px;">',
        '  <span class="text-muted">Sub Total</span>',
        '  <span class="fw-bold" style="font-size:16px;color:#111;">$' + finalTotal.toFixed(2) + '</span>',
        '</div>'
    ].join("");
    container.appendChild(payBox);

   
    footer.innerHTML = [
        '<div class="d-flex gap-2 mb-3">',
        '  <input type="text" id="promoCodeInput" class="form-control" placeholder="Enter your Promo Code" style="background:#f7f7f9;border:1px solid #ececec;font-size:13px;height:40px;border-radius:8px;">',
        '  <button type="button" id="applyPromoBtn" class="btn fw-semibold px-3" style="background:#f0f0f2;color:#222;font-size:12px;border-radius:8px;">APPLY</button>',
        '</div>',
        '<div class="d-flex gap-2">',
        '  <button type="button" id="viewCartBtn" class="btn border flex-fill fw-semibold" style="height:44px;border-radius:10px;font-size:14px;background:#fff;">View cart</button>',
        '  <button type="button" id="drawerCheckoutBtn" class="btn text-white flex-fill fw-semibold" style="height:44px;border-radius:10px;font-size:14px;background:#0e1222;">Checkout - $' + finalTotal.toFixed(2) + '</button>',
        '</div>'
    ].join("");

    document.getElementById("applyPromoBtn").onclick = function () {
        const code = document.getElementById("promoCodeInput").value.trim();
        if (code) {
            appliedDiscount = 20;
            alert("Promo code applied! $20.00 discount added.");
            renderCartItems();
        }
    };
       
document.addEventListener("click", function (e) {
    if (e.target.closest("#viewCartBtn")) {
        e.preventDefault();
        closeAllPopups();
        openFullCartPage();
    }
    if (e.target.closest("#drawerCheckoutBtn")) {
        e.preventDefault();
        closeAllPopups();
        openFullCheckoutPage();
    }
});


}


function toggleWishlist(product, btnElement) {
    const idx = wishlist.findIndex(function (item) { return item.name === product.name; });
    if (idx > -1) {
        wishlist.splice(idx, 1);
        btnElement.classList.remove("active");
        btnElement.innerText = "♡ Wishlist";
    } else {
        wishlist.push(product);
        btnElement.classList.add("active");
        btnElement.innerText = "♥ Added";
    }
    localStorage.setItem("mania_wishlist", JSON.stringify(wishlist));
    updateNavbarBadges();
}

function openQuickView(product) {
    const modal = document.getElementById("quickViewModal");
    modal.style.width = "1080px";
    modal.style.padding = "0";
    modal.style.overflow = "hidden";

    const content = document.getElementById("quickViewContent");
    content.className = "row g-0";
    content.innerHTML = "";

    
    const colImg = document.createElement("div");
    colImg.className = "col-md-6 d-flex align-items-center justify-content-center position-relative";
    colImg.style.background = "#f6f6f6";
    colImg.style.minHeight = "560px";
    colImg.style.padding = "30px";

    const prevArrow = document.createElement("button");
    prevArrow.type = "button";
    prevArrow.innerHTML = "&#8249;";
    prevArrow.style.cssText = "position:absolute;left:15px;top:50%;transform:translateY(-50%);width:32px;height:32px;border-radius:50%;border:none;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,0.1);font-size:18px;cursor:pointer;";

    const nextArrow = document.createElement("button");
    nextArrow.type = "button";
    nextArrow.innerHTML = "&#8250;";
    nextArrow.style.cssText = "position:absolute;right:15px;top:50%;transform:translateY(-50%);width:32px;height:32px;border-radius:50%;border:none;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,0.1);font-size:18px;cursor:pointer;";

    const img = document.createElement("img");
    img.src = product.image;
    img.className = "img-fluid";
    img.style.maxHeight = "400px";
    img.style.objectFit = "contain";

    
    const currentIndex = productsData.findIndex(function (p) { return p.name === product.name; });
    prevArrow.onclick = function () {
        if (currentIndex > -1) {
            const prevIdx = (currentIndex - 1 + productsData.length) % productsData.length;
            openQuickView(productsData[prevIdx]);
        }
    };
    nextArrow.onclick = function () {
        if (currentIndex > -1) {
            const nextIdx = (currentIndex + 1) % productsData.length;
            openQuickView(productsData[nextIdx]);
        }
    };

    colImg.appendChild(prevArrow);
    colImg.appendChild(img);
    colImg.appendChild(nextArrow);

   
    const colInfo = document.createElement("div");
    colInfo.className = "col-md-6 p-4 d-flex flex-column justify-content-between";
    colInfo.style.maxHeight = "88vh";
    colInfo.style.overflowY = "auto";

    const detailsTop = document.createElement("div");

    const brand = document.createElement("p");
    brand.className = "text-uppercase text-muted mb-1";
    brand.style.cssText = "font-size:11px;letter-spacing:1px;font-weight:600;";
    brand.innerText = product.brand || "AURA COSMETICS";

    const title = document.createElement("h3");
    title.className = "fw-normal mb-2";
    title.style.fontSize = "24px";
    title.innerText = product.name;

    const price = document.createElement("h5");
    price.className = "fw-bold mb-3";
    price.style.color = "#111";
    price.innerText = "$" + product.price.toFixed(2);

    const metaDiv = document.createElement("div");
    metaDiv.style.cssText = "font-size:13px;color:#555;line-height:1.9;margin-bottom:16px;";
    metaDiv.innerHTML = [
        '<div><strong style="color:#222;">SKU:</strong> ' + (product.sku || "skn-101") + '</div>',
        '<div><strong style="color:#222;">Categories:</strong> ' + (product.category || "Skincare, Beauty") + '</div>',
        '<div class="d-flex align-items-center gap-2 mt-1"><strong style="color:#222;">Share:</strong> ',
        '<i class="bi bi-facebook mx-1" style="cursor:pointer;"></i>',
        '<i class="bi bi-twitter-x mx-1" style="cursor:pointer;"></i>',
        '<i class="bi bi-pinterest mx-1" style="cursor:pointer;"></i>',
        '<i class="bi bi-linkedin mx-1" style="cursor:pointer;"></i>',
        '<i class="bi bi-link-45deg mx-1" style="cursor:pointer;"></i></div>'
    ].join("");

    
    const shortDescBox = document.createElement("div");
    shortDescBox.className = "border-top border-bottom py-2 mb-2";
    const shortHeader = document.createElement("div");
    shortHeader.className = "d-flex justify-content-between align-items-center fw-semibold";
    shortHeader.style.cssText = "font-size:14px;cursor:pointer;";
    shortHeader.innerHTML = '<span>Short Description</span><span id="shortToggleIcon">−</span>';

    const shortBody = document.createElement("p");
    shortBody.className = "text-muted mt-2 mb-1";
    shortBody.style.fontSize = "13px";
    shortBody.innerText = product.desc;

    shortHeader.onclick = function () {
        const isHidden = shortBody.style.display === "none";
        shortBody.style.display = isHidden ? "block" : "none";
        document.getElementById("shortToggleIcon").innerText = isHidden ? "−" : "+";
    };
    shortDescBox.appendChild(shortHeader);
    shortDescBox.appendChild(shortBody);

   
    const fullDescBox = document.createElement("div");
    fullDescBox.className = "border-bottom py-2 mb-3";
    const fullHeader = document.createElement("div");
    fullHeader.className = "d-flex justify-content-between align-items-center fw-semibold";
    fullHeader.style.cssText = "font-size:14px;cursor:pointer;";
    fullHeader.innerHTML = '<span>Description</span><span id="fullToggleIcon">+</span>';

    const fullBody = document.createElement("p");
    fullBody.className = "text-muted mt-2 mb-1";
    fullBody.style.cssText = "font-size:13px;display:none;";
    fullBody.innerText = "Dermatologically tested, cruelty-free formula suitable for daily morning and evening skincare routines.";

    fullHeader.onclick = function () {
        const isHidden = fullBody.style.display === "none";
        fullBody.style.display = isHidden ? "block" : "none";
        document.getElementById("fullToggleIcon").innerText = isHidden ? "−" : "+";
    };
    fullDescBox.appendChild(fullHeader);
    fullDescBox.appendChild(fullBody);

    detailsTop.appendChild(brand);
    detailsTop.appendChild(title);
    detailsTop.appendChild(price);
    detailsTop.appendChild(metaDiv);
    detailsTop.appendChild(shortDescBox);
    detailsTop.appendChild(fullDescBox);

    // Bottom Action Bar: (- 1 +)  [ ADD TO CART ]  (Heart)
    const bottomBar = document.createElement("div");
    bottomBar.className = "d-flex align-items-center gap-2 pt-2";

    const qtyWrap = document.createElement("div");
    qtyWrap.className = "d-flex align-items-center border rounded";
    qtyWrap.style.height = "42px";

    let currentQty = 1;
    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "btn btn-sm border-0 px-2";
    minusBtn.innerText = "−";

    const qtyDisplay = document.createElement("span");
    qtyDisplay.className = "px-2 fw-semibold";
    qtyDisplay.style.fontSize = "14px";
    qtyDisplay.innerText = currentQty;

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "btn btn-sm border-0 px-2";
    plusBtn.innerText = "+";

    minusBtn.onclick = function () {
        if (currentQty > 1) { currentQty--; qtyDisplay.innerText = currentQty; }
    };
    plusBtn.onclick = function () {
        currentQty++; qtyDisplay.innerText = currentQty;
    };

    qtyWrap.appendChild(minusBtn);
    qtyWrap.appendChild(qtyDisplay);
    qtyWrap.appendChild(plusBtn);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn text-white flex-grow-1 fw-semibold d-flex align-items-center justify-content-center gap-2";
    addBtn.style.cssText = "background:#0e1222;height:42px;font-size:13px;letter-spacing:0.5px;border-radius:6px;";
    addBtn.innerHTML = '<i class="bi bi-bag"></i> ADD TO CART';
    addBtn.onclick = function () {
        closeAllPopups();
        addToCart(product, currentQty);
    };

    const isWishlisted = wishlist.some(function (item) { return item.name === product.name; });
    const wishIconBtn = document.createElement("button");
    wishIconBtn.type = "button";
    wishIconBtn.className = "btn border d-flex align-items-center justify-content-center";
    wishIconBtn.style.cssText = "width:42px;height:42px;border-radius:6px;color:" + (isWishlisted ? "#222" : "#222") + ";";
    wishIconBtn.style.color = "#0000";
    wishIconBtn.innerHTML = isWishlisted ? '<i class="bi bi-heart-fill"></i>' : '<i class="bi bi-heart"></i>';
    wishIconBtn.onclick = function () {
        const idx = wishlist.findIndex(function (item) { return item.name === product.name; });
        if (idx > -1) {
            wishlist.splice(idx, 1);
            wishIconBtn.style.color = "#222";
            wishIconBtn.innerHTML = '<i class="bi bi-heart"></i>';
        } else {
            wishlist.push(product);
            wishIconBtn.style.color = "black";
            wishIconBtn.innerHTML = '<i class="bi bi-heart-fill"></i>';
        }
        localStorage.setItem("mania_wishlist", JSON.stringify(wishlist));
        updateNavbarBadges();
    };

    bottomBar.appendChild(qtyWrap);
    bottomBar.appendChild(addBtn);
    bottomBar.appendChild(wishIconBtn);
    colInfo.appendChild(detailsTop);
    colInfo.appendChild(bottomBar);

    // Close button top-right float
    const closeBtn = modal.querySelector("#closeQvBtn");
    if (closeBtn) {
        closeBtn.style.cssText = "position:absolute;top:14px;right:16px;z-index:10;";
    }

    content.appendChild(colImg);
    content.appendChild(colInfo);

    modal.classList.add("show");
    document.getElementById("drawerOverlay").classList.add("show");
}
/* Navbar update */

function updateNavbarBadges() {
    const bagLink = document.querySelector('a[aria-label="Add to Cart"]');
    const heartLink = document.querySelector('a[aria-label="Wishlist"]');
    const personIcon = document.querySelector('.bi-person, .bi-person-fill, .bi-person-circle');
    const accountLink = personIcon ? personIcon.closest('a') : document.querySelector('a[aria-label="Account"], a[aria-label="My Account"]');

    if (bagLink) {
        const totalItems = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
        bagLink.innerHTML = '<i class="bi bi-bag"></i><span class="nav-badge">' + totalItems + '</span>';
        bagLink.onclick = function (e) { e.preventDefault(); openCartDrawer(); };
    }
    if (heartLink) {
        heartLink.innerHTML = '<i class="bi bi-heart"></i><span class="nav-badge">' + wishlist.length + '</span>';
        heartLink.onclick = function (e) { e.preventDefault(); openWishlistPage(); };
    }
    if (accountLink) {
        accountLink.onclick = function (e) { e.preventDefault(); openAccountPage(); };
    }
}



function openCartDrawer() {
    renderCartItems();
    document.getElementById("cartDrawer").classList.add("open");
    document.getElementById("drawerOverlay").classList.add("show");
}

function closeAllPopups() {
    document.getElementById("cartDrawer").classList.remove("open");
    document.getElementById("quickViewModal").classList.remove("show");
    document.getElementById("drawerOverlay").classList.remove("show");
}

function setupSorting() {
    const sortSelect = document.getElementById("sort");
    const container = document.querySelector(".shope");
    if (!sortSelect || !container) return;

    sortSelect.addEventListener("change", function () {
        const cards = Array.from(container.children);
        if (sortSelect.value === "low-high") {
            cards.sort(function (a, b) { return parseFloat(a.dataset.price) - parseFloat(b.dataset.price); });
        } else if (sortSelect.value === "high-low") {
            cards.sort(function (a, b) { return parseFloat(b.dataset.price) - parseFloat(a.dataset.price); });
        }
        cards.forEach(function (card) { container.appendChild(card); });
    });
}
function openWishlistPage() {
    let wishOverlay = document.getElementById("wishlistPageView");
    if (!wishOverlay) {
        wishOverlay = document.createElement("div");
        wishOverlay.id = "wishlistPageView";
        wishOverlay.style.cssText = "position:fixed;top:75px;left:0;right:0;bottom:0;background:#ffffff;z-index:9980;overflow-y:auto;padding:40px 6%;";
        document.body.appendChild(wishOverlay);
    }
    renderWishlistTable();
    wishOverlay.style.display = "block";
    document.body.style.overflow = "hidden";
}

function closeWishlistPage() {
    const wishOverlay = document.getElementById("wishlistPageView");
    if (wishOverlay) {
        wishOverlay.style.display = "none";
    }
    document.body.style.overflow = "auto";
}

function renderWishlistTable() {
    const wishOverlay = document.getElementById("wishlistPageView");
    if (!wishOverlay) return;
    wishOverlay.innerHTML = "";

    const container = document.createElement("div");
    container.style.maxWidth = "1200px";
    container.style.margin = "0 auto";

    // Heading & Breadcrumb (Home / Wishlist)
    const heading = document.createElement("h2");
    heading.className = "fw-normal mb-1";
    heading.style.fontSize = "32px";
    heading.innerText = "Wishlist";

    const breadcrumb = document.createElement("p");
    breadcrumb.className = "text-muted mb-4";
    breadcrumb.style.fontSize = "14px";
    breadcrumb.innerHTML = '<span id="wishHomeLink" style="cursor:pointer;color:#222;">Home</span> &nbsp;/&nbsp; Wishlist';

    container.appendChild(heading);
    container.appendChild(breadcrumb);

    if (wishlist.length === 0) {
        const emptyMsg = document.createElement("div");
        emptyMsg.className = "text-center py-5 border rounded";
        emptyMsg.innerHTML = '<p class="text-muted mb-3">Your wishlist is currently empty.</p><button type="button" class="btn text-white px-4" style="background:#8957ff;" id="wishBackShop">Return to Shop</button>';
        container.appendChild(emptyMsg);
        wishOverlay.appendChild(container);

        document.getElementById("wishHomeLink").onclick = closeWishlistPage;
        document.getElementById("wishBackShop").onclick = closeWishlistPage;
        return;
    }

    // Responsive Table Wrapper
    const tableWrap = document.createElement("div");
    tableWrap.className = "table-responsive";

    const table = document.createElement("table");
    table.className = "table table-bordered align-middle mb-0";
    table.style.borderColor = "#e5e5e5";

    const thead = document.createElement("thead");
    thead.innerHTML = [
        '<tr style="background:#fff;color:#222;font-size:15px;">',
        '  <th style="width:14%;padding:14px 18px;font-weight:500;">Image</th>',
        '  <th style="width:28%;padding:14px 18px;font-weight:500;">Product</th>',
        '  <th style="width:20%;padding:14px 18px;font-weight:500;">Price</th>',
        '  <th style="width:20%;padding:14px 18px;font-weight:500;">Stock Status</th>',
        '  <th style="width:18%;padding:14px 18px;font-weight:500;">Button</th>',
        '</tr>'
    ].join("");
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    wishlist.forEach(function (item, idx) {
        const tr = document.createElement("tr");

        
        const tdImg = document.createElement("td");
        tdImg.style.padding = "14px 18px";
        const img = document.createElement("img");
        img.src = item.image;
        img.style.cssText = "width:48px;height:48px;object-fit:contain;";
        tdImg.appendChild(img);

        
        const tdName = document.createElement("td");
        tdName.style.cssText = "padding:14px 18px;font-size:14px;color:#333;";
        tdName.innerText = item.name;

       
        const tdPrice = document.createElement("td");
        tdPrice.style.cssText = "padding:14px 18px;font-size:14px;color:#333;";
        tdPrice.innerText = "$" + item.price.toFixed(2);

        
        const tdStock = document.createElement("td");
        tdStock.style.cssText = "padding:14px 18px;font-size:14px;color:#2e8b57;font-weight:500;";
        tdStock.innerText = "In Stock";

       
        const tdBtn = document.createElement("td");
        tdBtn.style.padding = "14px 18px";

        const btnWrap = document.createElement("div");
        btnWrap.className = "d-flex align-items-center justify-content-between gap-2";

        const addCartBtn = document.createElement("button");
        addCartBtn.type = "button";
        addCartBtn.className = "btn btn-sm fw-semibold";
        addCartBtn.style.cssText = "background:#e9e9ec;color:#333;padding:7px 16px;border-radius:4px;font-size:13px;";
        addCartBtn.innerText = "Add to cart";
        addCartBtn.onclick = function () {
            addToCart(item, 1);
            addCartBtn.innerText = "Added ✓";
            setTimeout(function () { addCartBtn.innerText = "Add to cart"; }, 1200);
        };

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn btn-sm text-muted border-0";
        removeBtn.style.fontSize = "18px";
        removeBtn.title = "Remove";
        removeBtn.innerHTML = "&times;";
        removeBtn.onclick = function () {
            wishlist.splice(idx, 1);
            localStorage.setItem("mania_wishlist", JSON.stringify(wishlist));
            updateNavbarBadges();
            renderWishlistTable();
        };

        btnWrap.appendChild(addCartBtn);
        btnWrap.appendChild(removeBtn);
        tdBtn.appendChild(btnWrap);

        tr.appendChild(tdImg);
        tr.appendChild(tdName);
        tr.appendChild(tdPrice);
        tr.appendChild(tdStock);
        tr.appendChild(tdBtn);
        tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    tableWrap.appendChild(table);
    container.appendChild(tableWrap);
    wishOverlay.appendChild(container);

    document.getElementById("wishHomeLink").onclick = closeWishlistPage;
}

/*switch to Home*/
function setupBreadcrumbHome() {
    const allElements = document.querySelectorAll("p, span, div, h6, h5, li");
    allElements.forEach(function (el) {
        const text = el.textContent.trim();
        if (/^Home\s*\//i.test(text) && el.querySelectorAll("p, div").length === 0) {
            el.innerHTML = el.innerHTML.replace(/Home/i, '<a href="HOME.html" style="text-decoration:none;color:inherit;cursor:pointer;">Home</a>');
        }
    });
}
setupBreadcrumbHome();


/* User Account */
function openAccountPage() {
    if (typeof closeWishlistPage === "function") closeWishlistPage();

    let accOverlay = document.getElementById("accountPageView");
    if (!accOverlay) {
        accOverlay = document.createElement("div");
        accOverlay.id = "accountPageView";
        accOverlay.style.cssText = "position:fixed;top:72px;left:0;right:0;bottom:0;background:#ffffff;z-index:9985;overflow-y:auto;overscroll-behavior:contain;padding:45px 7%;";
        document.body.appendChild(accOverlay);
    }
    renderAccountForm();
    accOverlay.style.display = "block";
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
}

function closeAccountPage() {
    const accOverlay = document.getElementById("accountPageView");
    if (accOverlay) accOverlay.style.display = "none";
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
}

function renderAccountForm() {
    const accOverlay = document.getElementById("accountPageView");
    if (!accOverlay) return;

    const savedUser = localStorage.getItem("mania_logged_user");

    if (savedUser) {
        accOverlay.innerHTML = [
            '<div style="max-width:1280px;margin:0 auto;">',
            '  <h1 class="fw-normal mb-2" style="font-size:40px;color:#111;line-height:1.2;">My account</h1>',
            '  <p class="text-muted mb-5" style="font-size:16px;"><span id="accHomeLink" style="cursor:pointer;color:#222;">Home</span> &nbsp;/&nbsp; My account</p>',
            '  <div class="p-4 border rounded" style="max-width:650px;font-size:16px;">',
            '    <p class="mb-4">Hello <strong>' + savedUser + '</strong>! You are logged into your account.</p>',
            '    <button type="button" id="accLogoutBtn" class="btn text-white fw-semibold" style="background:#8957ff;padding:12px 36px;font-size:16px;">Log out</button>',
            '  </div>',
            '</div>'
        ].join("");

        document.getElementById("accHomeLink").onclick = closeAccountPage;
        document.getElementById("accLogoutBtn").onclick = function () {
            localStorage.removeItem("mania_logged_user");
            renderAccountForm();
        };
        return;
    }

    accOverlay.innerHTML = [
        '<div style="max-width:1280px;margin:0 auto;">',
        '  <h1 class="fw-normal mb-2" style="font-size:40px;color:#111;line-height:1.2;">My account</h1>',
        '  <p class="text-muted mb-5" style="font-size:16px;"><span id="accHomeLink" style="cursor:pointer;color:#222;">Home</span> &nbsp;/&nbsp; My account</p>',
        '  <h3 class="fw-normal mb-4" style="font-size:28px;color:#222;">Login</h3>',
        '  <form id="maniaLoginForm" style="max-width:650px;">',
        '    <div class="mb-4">',
        '      <label class="form-label mb-2" style="font-size:16px;color:#333;">Username or email address <span style="color:#e63946;">*</span></label>',
        '      <input type="text" id="loginUserInput" class="form-control" required style="height:48px;font-size:16px;border-radius:4px;border-color:#dcdcdc;">',
        '    </div>',
        '    <div class="mb-4">',
        '      <label class="form-label mb-2" style="font-size:16px;color:#333;">Password <span style="color:#e63946;">*</span></label>',
        '      <div class="position-relative">',
        '        <input type="password" id="loginPassInput" class="form-control" required style="height:48px;font-size:16px;border-radius:4px;border-color:#dcdcdc;padding-right:44px;">',
        '        <i class="bi bi-eye-slash" id="toggleLoginPass" style="position:absolute;right:15px;top:50%;transform:translateY(-50%);cursor:pointer;color:#333;font-size:18px;"></i>',
        '      </div>',
        '    </div>',
        '    <div class="d-flex align-items-center gap-4 mt-4 mb-4">',
        '      <button type="submit" class="btn text-white fw-semibold" style="background:#8957ff;padding:12px 42px;border-radius:4px;font-size:16px;">Log in</button>',
        '      <label class="d-flex align-items-center gap-2 m-0" style="font-size:16px;color:#333;cursor:pointer;">',
        '        <input type="checkbox" id="rememberMeCheck" style="width:16px;height:16px;"> Remember me',
        '      </label>',
        '    </div>',
        '    <div>',
        '      <a href="#" id="lostPassLink" style="font-size:16px;color:#3b5998;text-decoration:underline;">Lost your password?</a>',
        '    </div>',
        '  </form>',
        '</div>'
    ].join("");

    document.getElementById("accHomeLink").onclick = closeAccountPage;

    document.getElementById("toggleLoginPass").onclick = function () {
        const passInput = document.getElementById("loginPassInput");
        if (passInput.type === "password") {
            passInput.type = "text";
            this.className = "bi bi-eye";
        } else {
            passInput.type = "password";
            this.className = "bi bi-eye-slash";
        }
    };

    document.getElementById("maniaLoginForm").onsubmit = function (e) {
        e.preventDefault();
        const userVal = document.getElementById("loginUserInput").value.trim();
        if (userVal) {
            localStorage.setItem("mania_logged_user", userVal);
            renderAccountForm();
        }
    };

    document.getElementById("lostPassLink").onclick = function (e) {
        e.preventDefault();
        alert("Password reset link has been sent to your registered email address.");
    };
}

/* Email login*/
function setupNewsletter() {
    const forms = document.querySelectorAll(".newsletter-form");

    forms.forEach(function (formBox) {
        const input = formBox.querySelector('input[type="email"]');
        const btn = formBox.querySelector(".submit, button");
        if (!input || !btn) return;

        btn.type = "button";
        btn.onclick = function (e) {
            e.preventDefault();
            const emailVal = input.value.trim();

            if (!emailVal || !emailVal.includes("@") || !emailVal.includes(".")) {
                input.focus();
                alert("Please enter a valid email address.");
                return;
            }

            let msgBox = formBox.parentElement.querySelector(".newsletter-thankyou");
            if (!msgBox) {
                msgBox = document.createElement("div");
                msgBox.className = "newsletter-thankyou d-flex align-items-center justify-content-between mt-3 px-3 py-2";
                msgBox.style.cssText = "background:#daf0c2;color:#2f6617;font-size:14px;border-radius:4px;";
                formBox.parentElement.appendChild(msgBox);
            }

            msgBox.innerHTML = '<span></span><span style="flex:1;text-align:center;">Thank You ...</span><i class="bi bi-check-lg fw-bold" style="color:#2f6617;font-size:16px;"></i>';
        };
    });
}

/* Contact */
function setupContactForm() {
    const contactBox = document.querySelector(".contact-form");
    if (!contactBox) return;

    const form = contactBox.querySelector("form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nameInput = form.querySelector('input[type="text"]');
        const emailInput = form.querySelector('input[type="email"]');
        const phoneInput = form.querySelector('input[type="tel"]');
        const msgInput = form.querySelector("textarea");

        if (!nameInput.value.trim() || !emailInput.value.trim() || !msgInput.value.trim()) {
            alert("Please fill in your Name, Email, and Message.");
            return;
        }

        // Form ko hide karke exact photo jaisa green Thank You banner dikhayein
        form.style.display = "none";

        const thankYouBanner = document.createElement("div");
        thankYouBanner.className = "d-flex align-items-center justify-content-between mt-3 px-4 py-3";
        thankYouBanner.style.cssText = "background:#daf0c2;color:#2f6617;font-size:15px;border-radius:4px;";
        thankYouBanner.innerHTML = '<span></span><span style="flex:1;text-align:center;">Thank You ...</span><i class="bi bi-check-lg fw-bold" style="color:#2f6617;font-size:18px;"></i>';

        contactBox.appendChild(thankYouBanner);
    });
}

function setupVideoCartButtons() {
    document.querySelectorAll(".video-cart-btn").forEach(function (btn) {
        btn.onclick = function (e) {
            e.preventDefault();
            const prodName = btn.getAttribute("data-product");
            const product = productsData.find(function (p) {
                return p.name.toLowerCase() === prodName.toLowerCase();
            });
            if (product) {
                addToCart(product, 1);
                btn.innerHTML = '<i class="bi bi-check-lg"></i>';
                setTimeout(function () {
                    btn.innerHTML = '<i class="bi bi-cart"></i>';
                }, 1500);
            }
        };
    });
}
/* Shope now*/
function setupShopNowTop() {
    document.querySelectorAll("a, button").forEach(function (el) {
        if (/shop\s*now|explore/i.test(el.textContent.trim())) {
            el.addEventListener("click", function (e) {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            });
        }
    });
}




function openFullCartPage() {
    let page = document.getElementById("fullCartPageView");
    if (!page) {
        page = document.createElement("div");
        page.id = "fullCartPageView";
        page.style.cssText = "position:fixed;inset:0;top:72px;background:#fff;z-index:10020;overflow-y:auto;padding-bottom:60px;";
        document.body.appendChild(page);
    }
    const checkoutView = document.getElementById("fullCheckoutPageView");
    if (checkoutView) checkoutView.style.display = "none";

    page.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });

    let subtotal = 0;
    const rowsHtml = cart.length === 0
        ? '<p class="text-center text-muted py-5">Your cart is empty.</p>'
        : cart.map(function (item, idx) {
            const lineTotal = item.price * item.qty;
            subtotal += lineTotal;
            return [
                '<div class="d-flex align-items-center justify-content-between py-4 border-bottom">',
                '  <div class="d-flex align-items-center gap-3">',
                '    <img src="' + item.image + '" style="width:65px;height:65px;object-fit:contain;background:#f8f8f8;padding:6px;border-radius:8px;">',
                '    <div>',
                '      <div class="fw-medium" style="font-size:15px;color:#111;">' + item.name + '</div>',
                '      <div class="text-muted mt-1" style="font-size:14px;">$' + item.price.toFixed(2) + '</div>',
                '      <div class="d-flex align-items-center gap-3 mt-2">',
                '        <div class="d-inline-flex align-items-center border rounded px-2 py-1">',
                '          <button type="button" class="btn btn-sm border-0 py-0 px-2" onclick="changeFullCartQty(' + idx + ', -1)">−</button>',
                '          <span class="px-2" style="font-size:14px;">' + item.qty + '</span>',
                '          <button type="button" class="btn btn-sm border-0 py-0 px-2" onclick="changeFullCartQty(' + idx + ', 1)">+</button>',
                '        </div>',
                '        <button type="button" class="btn btn-sm border-0 text-muted p-0" onclick="removeFullCartItem(' + idx + ')"><i class="bi bi-trash"></i></button>',
                '      </div>',
                '    </div>',
                '  </div>',
                '  <div class="fw-semibold" style="font-size:15px;color:#111;">$' + lineTotal.toFixed(2) + '</div>',
                '</div>'
            ].join("");
        }).join("");

    const finalTotal = Math.max(0, subtotal - (typeof appliedDiscount !== "undefined" ? appliedDiscount : 0));

    page.innerHTML = [
        '<div class="container py-4" style="max-width:1180px;">',
        '  <div class="d-flex justify-content-between align-items-center mb-2">',
        '    <div></div>',
        '    <h2 class="fw-bold m-0 text-center">Cart</h2>',
        '    <button type="button" class="btn-close" onclick="document.getElementById(\'fullCartPageView\').style.display=\'none\'"></button>',
        '  </div>',
        '  <p class="text-muted mb-4" style="font-size:14px;"><span style="cursor:pointer;" onclick="document.getElementById(\'fullCartPageView\').style.display=\'none\'">Home</span> / Cart</p>',
        '  <div class="row g-4">',
        '    <div class="col-lg-8">',
        '      <div class="d-flex justify-content-between border-bottom pb-2 text-uppercase fw-semibold" style="font-size:13px;">',
        '        <span>PRODUCT</span><span>TOTAL</span>',
        '      </div>',
        rowsHtml,
        '    </div>',
        '    <div class="col-lg-4">',
        '      <div class="p-4 rounded-3" style="background:#f5f5f5;">',
        '        <h6 class="text-center fw-semibold mb-4" style="font-size:14px;">CART TOTALS</h6>',
        '        <div class="d-flex justify-content-between align-items-center mb-4 pt-3 border-top">',
        '          <span style="font-size:15px;">Estimated total</span>',
        '          <span class="fw-bold" style="font-size:19px;">$' + finalTotal.toFixed(2) + '</span>',
        '        </div>',
        '        <button type="button" class="btn text-white w-100 py-3 fw-medium" style="background:#8957ff;border-radius:6px;font-size:15px;" onclick="openFullCheckoutPage()">Proceed to Checkout</button>',
        '      </div>',
        '    </div>',
        '  </div>',
        '</div>'
    ].join("");
}

function changeFullCartQty(idx, delta) {
    updateQty(idx, delta);
    closeAllPopups();
    openFullCartPage();
}

function removeFullCartItem(idx) {
    cart.splice(idx, 1);
    saveAndRefreshCart();
    closeAllPopups();
    openFullCartPage();
}

function openFullCheckoutPage() {
    let page = document.getElementById("fullCheckoutPageView");
    if (!page) {
        page = document.createElement("div");
        page.id = "fullCheckoutPageView";
        page.style.cssText = "position:fixed;inset:0;top:72px;background:#fff;z-index:10020;overflow-y:auto;padding-bottom:60px;";
        document.body.appendChild(page);
    }
    const cartView = document.getElementById("fullCartPageView");
    if (cartView) cartView.style.display = "none";

    page.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });

    let subtotal = 0;
    const summaryItemsHtml = cart.map(function (item) {
        const lineTotal = item.price * item.qty;
        subtotal += lineTotal;
        return [
            '<div class="d-flex align-items-start justify-content-between py-3 border-bottom">',
            '  <div class="d-flex align-items-start gap-3">',
            '    <div class="position-relative">',
            '      <img src="' + item.image + '" style="width:52px;height:52px;object-fit:contain;background:#f8f8f8;padding:4px;border-radius:6px;">',
            '      <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark" style="font-size:11px;">' + item.qty + '</span>',
            '    </div>',
            '    <div>',
            '      <div class="fw-medium" style="font-size:14px;">' + item.name + '</div>',
            '      <div class="text-muted" style="font-size:13px;">$' + item.price.toFixed(2) + '</div>',
            '    </div>',
            '  </div>',
            '  <div class="fw-medium" style="font-size:14px;">$' + lineTotal.toFixed(2) + '</div>',
            '</div>'
        ].join("");
    }).join("");

    const finalTotal = Math.max(0, subtotal - (typeof appliedDiscount !== "undefined" ? appliedDiscount : 0));

    page.innerHTML = [
        '<div class="container py-4" style="max-width:1180px;">',
        '  <div class="d-flex justify-content-between align-items-center mb-1">',
        '    <div></div>',
        '    <h2 class="fw-bold m-0 text-center">Checkout</h2>',
        '    <button type="button" class="btn-close" onclick="document.getElementById(\'fullCheckoutPageView\').style.display=\'none\'"></button>',
        '  </div>',
        '  <p class="text-center text-muted mb-5" style="font-size:14px;"><span style="cursor:pointer;" onclick="document.getElementById(\'fullCheckoutPageView\').style.display=\'none\'">Home</span> / Checkout</p>',
        '  <div class="row g-5">',
        '    <div class="col-lg-7">',
        '      <h5 class="fw-semibold mb-3">Contact information</h5>',
        '      <input type="email" id="chkEmail" class="form-control py-2 mb-3" placeholder="Email address" style="height:48px;">',
        '      <h5 class="fw-semibold mb-3">Billing address</h5>',
        '      <div class="row g-3 mb-3">',
        '        <div class="col-sm-6"><input type="text" id="chkFirst" class="form-control" placeholder="First name" style="height:48px;"></div>',
        '        <div class="col-sm-6"><input type="text" id="chkLast" class="form-control" placeholder="Last name" style="height:48px;"></div>',
        '      </div>',
        '      <input type="text" id="chkAddr" class="form-control mb-3" placeholder="Address" style="height:48px;">',
        '      <div class="row g-3 mb-3">',
        '        <div class="col-sm-6"><input type="text" id="chkCity" class="form-control" placeholder="City" style="height:48px;"></div>',
        '        <div class="col-sm-6"><select class="form-select" style="height:48px;"><option selected>Madhya Pradesh</option><option>Maharashtra</option><option>Delhi</option></select></div>',
        '      </div>',
        '      <div class="row g-3 mb-4">',
        '        <div class="col-sm-6"><input type="text" class="form-control" placeholder="PIN Code" style="height:48px;"></div>',
        '        <div class="col-sm-6"><input type="text" class="form-control" placeholder="Phone (optional)" style="height:48px;"></div>',
        '      </div>',
        '      <h5 class="fw-semibold mb-3">Payment options</h5>',
        '      <div class="border border-danger rounded-3 p-3 mb-3 d-flex align-items-center gap-2" style="background:#fff8f8;font-size:14px;">',
        '        <i class="bi bi-exclamation-circle-fill text-danger"></i>',
        '        <span>There are no payment methods available. Please contact us for help placing your order.</span>',
        '      </div>',
        '      <button type="button" class="btn text-white w-100 py-3 fw-semibold" style="background:#8957ff;border-radius:6px;font-size:15px;" onclick="submitFullOrder()">Place Order</button>',
        '    </div>',
        '    <div class="col-lg-5">',
        '      <div class="border rounded-3 p-4">',
        '        <h5 class="fw-semibold mb-3">Order summary</h5>',
        summaryItemsHtml,
        '        <div class="d-flex justify-content-between py-3 border-bottom" style="font-size:14px;">',
        '          <span class="text-muted">Subtotal</span><span class="fw-semibold">$' + subtotal.toFixed(2) + '</span>',
        '        </div>',
        '        <div class="d-flex justify-content-between pt-3 align-items-center">',

'          Total$' + finalTotal.toFixed(2) + '',
'        ',
'      ',
'    ',
'  ',
''
].join("");
}
function submitFullOrder() {
const email = document.getElementById("chkEmail").value.trim();
const first = document.getElementById("chkFirst").value.trim();
if (!email || !first) {
alert("Please enter your Email address and First name.");
return;
}
alert("Thank you " + first + "! Your order has been placed successfully.");
cart = [];
if (typeof appliedDiscount !== "undefined") appliedDiscount = 0;
saveAndRefreshCart();
document.getElementById("fullCheckoutPageView").style.display = "none";
}
document.addEventListener("click", function (e) {
const btn = e.target.closest("button");
if (!btn) return;
const txt = btn.innerText.trim().toLowerCase();
if (btn.id === "viewCartBtn" || txt === "view cart") {
e.preventDefault();
closeAllPopups();
openFullCartPage();
} else if (btn.id === "drawerCheckoutBtn" || txt.startsWith("checkout")) {
e.preventDefault();
closeAllPopups();
openFullCheckoutPage();
}
});