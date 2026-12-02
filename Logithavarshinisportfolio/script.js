
// =============================
// DARK / LIGHT MODE TOGGLE
// =============================

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "☾";
    } else {
        themeButton.textContent = "☀";
    }

});


// =============================
// BACK TO TOP BUTTON
// =============================

const backToTop = document.getElementById("back-to-top");

// Show button when scrolling down

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

// Scroll to top when clicked

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
