
// GODSGIFT DIGITAL STUDIO
// Website JavaScript


// 1. MOBILE MENU

const menuToggle = document.getElementById("menuToggle");

const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("open");

    if (navigation.classList.contains("open")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});


// Close menu after clicking a navigation link

document.querySelectorAll("#navigation a").forEach(function(link) {

    link.addEventListener("click", function() {

        navigation.classList.remove("open");

        menuToggle.textContent = "☰";

    });

});


// 2. DIGITAL PRODUCT FILTER

const filterButtons = document.querySelectorAll(".filter");

const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        productCards.forEach(function(product) {

            if (
                category === "all" ||
                product.dataset.category === category
            ) {

                product.hidden = false;

            } else {

                product.hidden = true;

            }

        });

    });

});


// 3. WHATSAPP CONTACT FORM

const projectForm = document.getElementById("projectForm");

const whatsappNumber = "2347042839145";


projectForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const service = document.getElementById("service").value;

    const message = document.getElementById("message").value;


    if (whatsappNumber.includes("X")) {

        alert("Please add your WhatsApp number inside script.js first.");

        return;

    }


    const whatsappMessage =

        "Hello Godsgift Digital Studio!" +

        "\n\nI would like to make an enquiry." +

        "\n\nName: " + name +

        "\nEmail: " + email +

        "\nService: " + service +

        "\nProject Details: " + message;


    const whatsappURL =

        "https://wa.me/" +

        whatsappNumber +

        "?text=" +

        encodeURIComponent(whatsappMessage);


    window.open(whatsappURL, "_blank");

});


// 4. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
