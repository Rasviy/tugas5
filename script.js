// Array data produk
const produk = [
    {
        nama: "Laptop ASUS",
        harga: 7500000,
        deskripsi: "Laptop untuk belajar dan bekerja.",
        gambar: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
        kategori: "Elektronik"
    },

    {
        nama: "Headphone",
        harga: 350000,
        deskripsi: "Headphone dengan kualitas suara yang jernih.",
        gambar: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        kategori: "Elektronik"
    },

    {
        nama: "Kaos Hitam",
        harga: 120000,
        deskripsi: "Kaos casual berbahan cotton.",
        gambar: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
        kategori: "Fashion"
    },

    {
        nama: "Sepatu Sneakers",
        harga: 450000,
        deskripsi: "Sepatu sneakers untuk aktivitas sehari-hari.",
        gambar: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
        kategori: "Fashion"
    },

    {
        nama: "Burger",
        harga: 35000,
        deskripsi: "Burger dengan daging sapi dan sayuran segar.",
        gambar: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
        kategori: "Makanan"
    },

    {
        nama: "Pizza",
        harga: 75000,
        deskripsi: "Pizza dengan topping keju dan daging.",
        gambar: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
        kategori: "Makanan"
    }
];


// Fungsi untuk menampilkan produk
function tampilkanProduk(dataProduk) {

    const productList = document.getElementById("product-list");

    // Kosongkan daftar produk terlebih dahulu
    productList.innerHTML = "";

    // Looping menggunakan forEach
    dataProduk.forEach(function(produk) {

        const productCard = `
            <div class="product-card">

                <img 
                    src="${produk.gambar}" 
                    alt="${produk.nama}"
                >

                <div class="product-info">

                    <h3>${produk.nama}</h3>

                    <p>
                        ${produk.deskripsi}
                    </p>

                    <p class="price">
                        Rp ${produk.harga.toLocaleString("id-ID")}
                    </p>

                    <span class="category">
                        ${produk.kategori}
                    </span>

                </div>

            </div>
        `;

        productList.innerHTML += productCard;
    });
}


// Fungsi filter kategori
function filterProduk(kategori) {

    if (kategori === "Semua") {

        // Tampilkan semua produk
        tampilkanProduk(produk);

    } else {

        // Filter berdasarkan kategori
        const hasilFilter = produk.filter(function(item) {
            return item.kategori === kategori;
        });

        tampilkanProduk(hasilFilter);
    }
}


// Tampilkan semua produk ketika halaman pertama dibuka
tampilkanProduk(produk);