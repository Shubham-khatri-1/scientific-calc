// ===========================
// Theme Elements
// ===========================

const themeButton = document.getElementById("theme-btn");


// ===========================
// Load Saved Theme
// ===========================

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

    themeButton.textContent = "☀️";

}

themeButton.addEventListener("click", toggleTheme);

function toggleTheme() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeButton.textContent = "☀️";

        localStorage.setItem("theme", "light");

    }

    else {

        themeButton.textContent = "🌙";

        localStorage.setItem("theme", "dark");

    }

}