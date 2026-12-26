
function changeTheme() {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    localStorage.setItem("websiteTheme", isLight ? "light" : "dark");

    updateThemeButton();
}

function updateThemeButton() {
    const button = document.getElementById("themeToggle");

    if (button) {
        button.innerText =
            document.body.classList.contains("light-mode")
            ? "Dark Mode"
            : "Light Mode";
    }
}

// Save ki hui theme load karo
const savedTheme = localStorage.getItem("websiteTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

updateThemeButton();

const themeButton = document.getElementById("themeToggle");

if (themeButton) {
    themeButton.addEventListener("click", changeTheme);
}
// SCROLL TO TOP BUTTON

const topButton = document.getElementById("topButton");

if (topButton) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}