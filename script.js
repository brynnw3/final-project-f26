// DARK MODE
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("game-theme");
if(savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// update button text and accessible label
function updateThemeButton() {
    if(!themeToggle) return;
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}
updateThemeButton();

if(themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        const currentTheme = document.body.classList.contains("dark-mode") ? "dark" : "light";
        localStorage.setItem("game-theme", currentTheme);
        updateThemeButton();
    });
}