// دیتای محصولات
const products = [
    { id: 1, name: "Nike Air Max", category: "running", price: "$120", img: "https://ramshoess.com/wp-content/uploads/2026/11/photo-output_0-9-300x300.jpeg" },
    { id: 2, name: "Jordan Retro", category: "lifestyle", price: "$180", img: "https://ramshoess.com/wp-content/uploads/2026/11/photo-output_1-10-300x300.jpeg" },
    { id: 3, name: "Nike Zoom", category: "running", price: "$140", img: "https://ramshoess.com/wp-content/uploads/2026/11/photo_2026-10-25_16-30-15-300x300.jpg" },
    { id: 4, name: "Air Force 1", category: "lifestyle", price: "$110", img: "https://ramshoess.com/wp-content/uploads/2026/11/photo-output_2-15-300x300.jpeg" },
    { id: 5, name: "Nike Pegasus", category: "running", price: "$130", img: "https://ramshoess.com/wp-content/uploads/2026/10/photo_2026-08-26_14-02-13-300x300.jpg" },
    { id: 6, name: "Dunk Low", category: "lifestyle", price: "$100", img: "https://ramshoess.com/wp-content/uploads/2026/10/photo_2026-07-23_14-36-25-300x300.jpg" },
];

const productGrid = document.getElementById('productGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

// تابع نمایش محصولات
function displayProducts(filter = 'all') {
    productGrid.innerHTML = ""; // پاک کردن محصولات قبلی

    const filtered = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    filtered.forEach(product => {
        const card = `
            <div class="product-card">
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.category.toUpperCase()} | ${product.price}</p>
            </div>
        `;
        productGrid.innerHTML += card;
    });
}

// مدیریت کلیک روی دکمه‌های فیلتر
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // تغییر کلاس فعال
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');

        // اعمال فیلتر
        const filterValue = btn.getAttribute('data-filter');
        displayProducts(filterValue);
    });
});

// اجرای اولیه
displayProducts();
