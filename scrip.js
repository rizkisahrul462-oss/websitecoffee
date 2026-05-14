// NAVBAR ACTIVE
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        navLinks.forEach(l => l.classList.remove("active"));
        this.classList.add("active");
    });
});


// FORM KONTAK
const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.querySelector("input[type='text']").value;

    alert("Makasih " + nama + "! Pesan lu udah masuk (walau cuma bohongan 😏)");

    form.reset();
});


// ANIMASI SCROLL
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function() {
    const trigger = window.innerHeight * 0.8;

    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;

        if(top < trigger) {
            sec.style.opacity = 1;
            sec.style.transform = "translateY(0)";
        }
    });
});


// SET AWAL ANIMASI
sections.forEach(sec => {
    sec.style.opacity = 0;
    sec.style.transform = "translateY(50px)";
    sec.style.transition = "0.6s";
});
window.addEventListener("load", function() {
    document.getElementById("loader").style.display = "none";
});
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.querySelector("input[type='text']").value;
    const email = document.querySelector("input[type='email']").value;

    if(nama === "" || email === "") {
        alert("Isi dulu yang bener, jangan kosong doang.");
        return;
    }

    alert("Pesan terkirim!");
    form.reset();
});
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
const search = document.getElementById("search");

search.addEventListener("keyup", function() {
    const value = search.value.toLowerCase();
    const items = document.querySelectorAll(".menu-item");

    items.forEach(item => {
        const text = item.innerText.toLowerCase();
        item.style.display = text.includes(value) ? "block" : "none";
    });
});
function orderMenu(menu) {
    alert("Lu pesen " + menu + ". Santai, ini masih simulasi 😌");
}
localStorage.setItem("namaUser", "Rizki");

let nama = localStorage.getItem("namaUser");
console.log(nama);
const menus = [
    { nama: "Espresso", harga: 15000 },
    { nama: "Cappuccino", harga: 20000 },
    { nama: "Roti Bakar", harga: 18000 }
];

const container = document.querySelector(".menu-container");

menus.forEach(m => {
    container.innerHTML += `
        <div class="menu-item">
            <h3>${m.nama}</h3>
            <p>Rp ${m.harga}</p>
            <button onclick="orderMenu('${m.nama}')">Pesan</button>
        </div>
    `;
});
fetch("menu.json")
.then(res => res.json())
.then(data => {
    console.log(data);
});
document.addEventListener("DOMContentLoaded", function() {
    console.log("Web siap dipake");
});
const kopi = menus.filter(m => m.nama.includes("Espresso"));
console.log(kopi);
const totalHarga = menus.reduce((total, m) => total + m.harga, 0);
console.log("Total harga semua menu: Rp " + totalHarga);
setTimeout(() => {
    alert("Data menu berhasil dimuat");
}, 2000);
const express = require("express");
const app = express();

app.use(express.json());

app.post("/kontak", (req, res) => {
    console.log(req.body);
    res.send("Pesan diterima");
});

app.listen(3000, () => console.log("Server jalan"));
fetch("http://localhost:3000/kontak", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        nama: "Rizki",
        pesan: "Halo"
    })
});