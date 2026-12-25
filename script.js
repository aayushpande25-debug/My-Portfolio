
// Theme Toggle
const themeToggle = document.getElementById("themeToggle");

// Load previously selected theme
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌙";
} else {
    themeToggle.textContent = "☀️";
}

// Change theme on button click
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("portfolioTheme", "light");
        themeToggle.textContent = "🌙";
    } else {
        localStorage.setItem("portfolioTheme", "dark");
        themeToggle.textContent = "☀️";
    }

});
