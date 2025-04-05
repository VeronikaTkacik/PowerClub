document.getElementById("languageMenu").addEventListener("click", function() {
    let dropdown = document.getElementById("languageDrop");
    dropdown.style.display = (dropdown.style.display === "block") ? "none" : "block";

    // Додаємо або забираємо клас "active" для повороту стрілки
    this.classList.toggle("active");
});

// Додаємо обробник для вибору мови
document.querySelectorAll(".language li").forEach(item => {
    item.addEventListener("click", function() {
        let selectedLang = this.getAttribute("data-lang"); // Отримуємо код мови
        document.getElementById("selectedLanguage").innerText = selectedLang; // Змінюємо текст
        document.getElementById("languageDrop").style.display = "none"; // Ховаємо список
        document.getElementById("languageMenu").classList.remove("active"); // Повертаємо стрілку
    });
});



