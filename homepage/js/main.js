/* 
 * Main JavaScript File
 * ITAcademy E-Commerce Site
 */

const CART_STORAGE_KEY = 'itacademy_cart';
const COUPON_STORAGE_KEY = 'itacademy_coupon';
const VALID_COUPONS = ['SAVE10', 'SAVE15', 'FREESHIP'];
const COUPON_DISCOUNT_RATES = {
    SAVE10: 0.1,
    SAVE15: 0.15,
    FREESHIP: 0
};
const COUPON_MESSAGES = {
    SAVE10: 'Vaš kupon donosi 10% popusta.',
    SAVE15: 'Vaš kupon donosi 15% popusta.',
    FREESHIP: 'Vaš kupon donosi besplatnu dostavu.'
};

/* ===== Zadatak 1: Obavezne konstante i varijable ===== */
const PRODUCT1_NAME = 'Classic Denim Jacket';
const PRODUCT1_PRICE = 10499; // RSD
let PRODUCT1_QTY = 1;

const PRODUCT2_NAME = 'Sport Running Shoes';
const PRODUCT2_PRICE = 14099; // RSD
let PRODUCT2_QTY = 0;

const VAT_RATE = 0.2;
const CURRENCY = 'USD';
const USD_PER_EUR = 1.16;

console.log('typeof PRODUCT1_NAME:', typeof PRODUCT1_NAME);
console.log('typeof PRODUCT1_PRICE:', typeof PRODUCT1_PRICE);
console.log('typeof PRODUCT1_QTY:', typeof PRODUCT1_QTY);
console.log('typeof VAT_RATE:', typeof VAT_RATE);
console.log('typeof CURRENCY:', typeof CURRENCY);

let iznos = 0; // u $

function dodajNaIznos(cena) {
    const numericCena = Number(cena);

    if (isNaN(numericCena) || numericCena <= 0) {
        console.log('Neispravna cena:', cena);
        return iznos;
    }

    iznos += numericCena;
    console.log('Trenutni ukupni iznos: $' + iznos.toFixed(2));
    return iznos;
}

/* ===== Assignment 2: normalizeCoupon(code) ===== */
function normalizeCoupon(code) {
    // Normalizuje unos kupona (trim + velika slova) radi lakše validacije.
    return String(code).trim().toUpperCase();
}

function isValidCoupon(code) {
    // Proverava da li kupon postoji u nizu važećih kupona koristeći for petlju.
    for (let i = 0; i < VALID_COUPONS.length; i += 1) {
        if (VALID_COUPONS[i] === code) {
            return true;
        }
    }

    return false;
}

function getCouponDiscountRate(code) {
    return COUPON_DISCOUNT_RATES[code] || 0;
}

function getCouponMessage(code) {
    return COUPON_MESSAGES[code] || 'Uneti kupon je važeći.';
}

/* ===== Assignment: Inventory Management ===== */
// Asocijativni niz proizvoda: svaki proizvod ima name, price i qty.
const allProducts = {
    classicDenimJacket: {
        name: 'Classic Denim Jacket',
        price: 89.99,
        qty: 12
    },
    cottonWhiteTShirt: {
        name: 'Cotton White T-Shirt',
        price: 24.99,
        qty: 8
    },
    leatherSneakers: {
        name: 'Leather Sneakers',
        price: 129.99,
        qty: 6
    },
    woolWinterCoat: {
        name: 'Wool Winter Coat',
        price: 199.99,
        qty: 4
    },
    summerFloralDress: {
        name: 'Summer Floral Dress',
        price: 69.99,
        qty: 16
    },
    slimFitJeans: {
        name: 'Slim Fit Jeans',
        price: 79.99,
        qty: 14
    },
    cashmereSweater: {
        name: 'Cashmere Sweater',
        price: 149.99,
        qty: 7
    },
    sportRunningShoes: {
        name: 'Sport Running Shoes',
        price: 119.99,
        qty: 9
    },
    silkEveningGown: {
        name: 'Silk Evening Gown',
        price: 259.99,
        qty: 3
    },
    baseballCap: {
        name: 'Baseball Cap',
        price: 19.99,
        qty: 22
    },
    leatherBelt: {
        name: 'Leather Belt',
        price: 39.99,
        qty: 11
    },
    canvasBackpack: {
        name: 'Canvas Backpack',
        price: 59.99,
        qty: 8
    }
};

function calculateTotalStockValue(productsByKey) {
    // Računa ukupnu vrednost lagera kao sumu (price * qty) za sve proizvode.
    let totalValue = 0;

    for (const productKey in productsByKey) {
        const product = productsByKey[productKey];
        totalValue += product.price * product.qty;
    }

    console.log('Ukupna vrednost lagera: ' + totalValue.toFixed(2) + ' USD');
    return totalValue;
}

function getLowStockProducts(productsByKey) {
    // Vraća proizvode koji imaju manje od 10 komada na stanju.
    const lowItems = [];

    for (const productKey in productsByKey) {
        const product = productsByKey[productKey];
        if (product.qty < 10) {
            lowItems.push(product);
        }
    }

    return lowItems;
}

const lowStock = getLowStockProducts(allProducts);

console.log('lowStock:', lowStock);

function normalizeSimpleText(value) {
    // Jednostavna normalizacija: sklanjamo razlike u velikim/malim slovima i spoljne razmake.
    return String(value).toLowerCase().trim();
}

function findProductByName(productsByKey, searchName) {
    // Traži proizvod po nazivu koristeći petlju.
    const normalizedSearch = normalizeSimpleText(searchName);

    for (const productKey in productsByKey) {
        const product = productsByKey[productKey];
        const normalizedName = normalizeSimpleText(product.name);

        if (normalizedName === normalizedSearch) {
            return product;
        }

        if (normalizedName.indexOf(normalizedSearch) !== -1 || normalizedSearch.indexOf(normalizedName) !== -1) {
            return product;
        }
    }

    return null;
}

function renderInventoryDebugPanel() {
    const inventoryPanel = document.getElementById('inventory-debug');
    if (!inventoryPanel) {
        return;
    }

    const totalValueElement = document.getElementById('stock-total-value');
    const lowListElement = document.getElementById('stock-low-list');
    const searchInputElement = document.getElementById('stock-search-input');
    const searchButtonElement = document.getElementById('stock-search-btn');
    const searchResultElement = document.getElementById('stock-search-result');

    function updateSearchResult(searchName) {
        const foundProduct = findProductByName(allProducts, searchName);

        if (!searchResultElement) {
            return;
        }

        searchResultElement.textContent = foundProduct
            ? 'Pretraga proizvoda: pronađen je ' + foundProduct.name + ' (price: $' + foundProduct.price.toFixed(2) + ', qty: ' + foundProduct.qty + ').'
            : 'Pretraga proizvoda: nije pronađen nijedan proizvod.';
    }

    const totalStockValue = calculateTotalStockValue(allProducts);
    if (totalValueElement) {
        totalValueElement.textContent = 'Ukupna vrednost lagera: ' + totalStockValue.toFixed(2) + ' USD';
    }

    if (lowListElement) {
        if (lowStock.length === 0) {
            lowListElement.innerHTML = '<li>Nema proizvoda sa niskim stanjem.</li>';
        } else {
            let lowStockHtml = '';

            for (let i = 0; i < lowStock.length; i += 1) {
                lowStockHtml += '<li>' + lowStock[i].name + ' (qty: ' + lowStock[i].qty + ')</li>';
            }

            lowListElement.innerHTML = lowStockHtml;
        }
    }

    updateSearchResult('cotton white t-shirt');

    if (searchButtonElement && searchInputElement) {
        searchButtonElement.addEventListener('click', function () {
            updateSearchResult(searchInputElement.value);
        });

        searchInputElement.addEventListener('keydown', function (event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                updateSearchResult(searchInputElement.value);
            }
        });
    }
}

function getCartFromStorage() {
    const rawCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!rawCart) {
        return [];
    }

    try {
        const parsedCart = JSON.parse(rawCart);
        return Array.isArray(parsedCart) ? parsedCart : [];
    } catch (error) {
        return [];
    }
}

function saveCartToStorage(cartItems) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
}

function formatPrice(value) {
    return '$' + Number(value).toFixed(2);
}

function addProductToCart(product) {
    const cartItems = getCartFromStorage();
    let existingItem = null;

    for (let i = 0; i < cartItems.length; i += 1) {
        if (cartItems[i].name === product.name) {
            existingItem = cartItems[i];
            break;
        }
    }

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCartToStorage(cartItems);
}

function dodajProizvodUKorpu(naziv, cena, slika) {
    addProductToCart({
        name: naziv,
        price: Number(cena),
        image: slika
    });

    dodajNaIznos(cena);
    alert(naziv + ' added to cart.');
}

function getSubtotal(cartItems) {
    // Sabira cenu svih stavki u korpi koristeći for petlju.
    let subtotal = 0;

    for (let i = 0; i < cartItems.length; i += 1) {
        subtotal += cartItems[i].price * cartItems[i].quantity;
    }

    return subtotal;
}

function removeCartItemByIndex(itemIndex) {
    const cartItems = getCartFromStorage();

    if (isNaN(itemIndex) || itemIndex < 0 || itemIndex >= cartItems.length || itemIndex !== Math.floor(itemIndex)) {
        return;
    }

    cartItems.splice(itemIndex, 1);
    saveCartToStorage(cartItems);
    renderCartItems();
}

function renderCartItems() {
    const cartContainer = document.getElementById('cart-items');
    if (!cartContainer) {
        return;
    }

    const cartItems = getCartFromStorage();
    const cartCountElement = document.getElementById('cart-count');
    const subtotalElement = document.getElementById('cart-subtotal');
    const discountElement = document.getElementById('cart-discount');
    const totalElement = document.getElementById('cart-total');
    const savedCoupon = localStorage.getItem(COUPON_STORAGE_KEY);

    // Brojimo ukupnu količinu artikala u korpi.
    let totalQuantity = 0;
    for (let i = 0; i < cartItems.length; i += 1) {
        totalQuantity += cartItems[i].quantity;
    }

    if (cartCountElement) {
        cartCountElement.textContent = totalQuantity + (totalQuantity === 1 ? ' item' : ' items');
    }

    if (cartItems.length === 0) {
        cartContainer.innerHTML = '<div class="list-group-item"><span class="text-muted">Your cart is empty.</span></div>';
    } else {
        let cartHtml = '';

        for (let index = 0; index < cartItems.length; index += 1) {
            const item = cartItems[index];

            cartHtml += '<div class="list-group-item d-flex gap-3">' +
                '<img class="rounded" src="' + item.image + '" alt="' + item.name + '">' +
                '<div class="flex-grow-1">' +
                    '<div class="d-flex justify-content-between">' +
                        '<span class="fw-semibold">' + item.name + '</span>' +
                        '<span class="fw-semibold">' + formatPrice(item.price * item.quantity) + '</span>' +
                    '</div>' +
                    '<div class="d-flex justify-content-between align-items-center mt-2">' +
                        '<small class="text-muted">Quantity: ' + item.quantity + '</small>' +
                        '<button type="button" class="btn btn-sm btn-outline-secondary js-remove-item" data-item-index="' + index + '">Remove</button>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }

        cartContainer.innerHTML = cartHtml;
    }

    const subtotal = getSubtotal(cartItems);
    const normalizedSavedCoupon = normalizeCoupon(savedCoupon);
    const hasValidCoupon = isValidCoupon(normalizedSavedCoupon);
    const couponDiscountRate = hasValidCoupon ? getCouponDiscountRate(normalizedSavedCoupon) : 0;
    const discountAmount = subtotal * couponDiscountRate;
    const totalAmount = subtotal - discountAmount;

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(subtotal);
    }

    if (discountElement) {
        discountElement.textContent = '- ' + formatPrice(discountAmount);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(totalAmount);
    }
}

function validateAndNotify() {
    // Uzima kupon iz input polja, validira ga i prikazuje korisniku odgovarajuću poruku.
    const couponInput = document.getElementById('promo-input');
    if (!couponInput) {
        return false;
    }

    const normalized = normalizeCoupon(couponInput.value);

    if (isValidCoupon(normalized)) {
        localStorage.setItem(COUPON_STORAGE_KEY, normalized);
        alert(getCouponMessage(normalized));
        renderCartItems();
        return true;
    }

    localStorage.removeItem(COUPON_STORAGE_KEY);
    alert('Entered code is not valid.');
    renderCartItems();
    return false;
}

function setupCouponButton() {
    const couponButton = document.getElementById('promo-apply-btn');
    if (!couponButton) {
        return;
    }

    couponButton.addEventListener('click', validateAndNotify);
}

function setupCartRemoveButtons() {
    const cartContainer = document.getElementById('cart-items');
    if (!cartContainer) {
        return;
    }

    cartContainer.addEventListener('click', function (event) {
        let removeButton = event.target;

        while (removeButton && removeButton !== cartContainer && !removeButton.classList.contains('js-remove-item')) {
            removeButton = removeButton.parentElement;
        }

        if (removeButton === cartContainer) {
            removeButton = null;
        }

        if (!removeButton) {
            return;
        }

        const itemIndex = parseInt(removeButton.getAttribute('data-item-index'), 10);
        removeCartItemByIndex(itemIndex);
    });
}

function izracunajTrenutniIznos() {
    const cartItems = getCartFromStorage();
    const subtotal = getSubtotal(cartItems);

    if (subtotal > 0) {
        iznos = subtotal;
    }

    return iznos;
}

function prikaziIznosKorpe() {
    const trenutniIznos = izracunajTrenutniIznos();
    alert('Total amount: $' + trenutniIznos.toFixed(2));
}

function setupCartIconAlert() {
    const cartIconLink = document.querySelector('a[title="View shopping cart"]');
    if (!cartIconLink) {
        return;
    }

    cartIconLink.addEventListener('click', function () {
        prikaziIznosKorpe();
    });
}

function login(email, password) {
    let emailValue = email;
    let passwordValue = password;

    if (typeof emailValue === 'undefined' || typeof passwordValue === 'undefined') {
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');

        emailValue = emailInput ? emailInput.value : '';
        passwordValue = passwordInput ? passwordInput.value : '';
    }

    const normalizedEmail = String(emailValue).trim();
    const normalizedPassword = String(passwordValue).trim();

    return normalizedEmail === 'admin' && normalizedPassword === 'admin';
}

function handleLoginSubmit(event) {
    event.preventDefault();

    const isValidLogin = login();
    const loginResult = document.getElementById('login-result');

    if (loginResult) {
        loginResult.textContent = isValidLogin ? 'Login successful.' : 'Invalid email or password.';
        loginResult.classList.toggle('text-success', isValidLogin);
        loginResult.classList.toggle('text-danger', !isValidLogin);
    }
}

function setupLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (!loginForm) {
        return;
    }

    loginForm.addEventListener('submit', handleLoginSubmit);

    console.log('login("admin", "admin") =>', login('admin', 'admin'));
    console.log('login(" admin ", "admin") =>', login(' admin ', 'admin'));
    console.log('login("Admin", "admin") =>', login('Admin', 'admin'));
    console.log('login("admin", " ADMIN ") =>', login('admin', ' ADMIN '));
    console.log('login("", "") =>', login('', ''));
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Application initialized');

    const currentPage = window.location.pathname.toLowerCase();
    if (currentPage.indexOf('shop.html') !== -1) {
        dodajNaIznos(25);
        dodajNaIznos(40);
        dodajNaIznos(12.5);

        iznos = 0;
        console.log('Demo zavrsen. Pocetni iznos resetovan na: $' + iznos.toFixed(2));
    }

    setupCouponButton();
    setupCartRemoveButtons();
    setupLoginForm();
    setupCartIconAlert();
    renderCartItems();
});
