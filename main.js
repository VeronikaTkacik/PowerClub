const products = [
  { name: 'Serious Mass - Optimum Nutrition' },
  { name: 'Протеїн Yum Yum - BeastPink' },
  { name: 'Протеїновий батончик Glow Bar- BeastPink' },
  { name: 'Передтренувальний стимулятор Thor Fuel' },
  { name: 'Міцелярний казеїновий протеїн' },
  { name: 'Shaker Transparent Black 700 мл' },
  { name: 'Boxing Gloves Contender Black/Black - Venum' },
  { name: 'Mutant Mass - PVL' },
  { name: 'Енергетичний напій MOXY Power' },
  { name: 'Рушник для спорту із мікрофібри Large Black - GymBeam' },
  { name: 'Спортивна сумка Ultimate Duffle Black - STRIX' },
  { name: 'Energy + Tea - GymBeam' },
  { name: 'Протеїнова вафля MoiMüv - GymBeam' },
  { name: 'Протеїновий батончик - Barebells' },
  { name: 'Батончик Bounty High Protein - Mars' },
  { name: 'Шоколадний ZERO SIRUP - GymBeam' }
];

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const suggestionsList = document.getElementById('suggestions');
  const cartCountElement = document.getElementById('cart-count');
  const preloader = document.getElementById('preloader');

  // 🔍 Пошук і підказки
  function searchProducts() {
    const query = searchInput.value.toLowerCase();
    suggestionsList.innerHTML = '';

    if (query.length > 0) {
      const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query)
      );

      if (filteredProducts.length > 0) {
        suggestionsList.style.display = 'block';
        filteredProducts.forEach((product, index) => {
          const listItem = document.createElement('li');
          listItem.textContent = product.name;
          listItem.onclick = () => {
            // Встановлюємо значення, очищаємо підказки та переходимо
            searchInput.value = '';
            suggestionsList.style.display = 'none';
            const productIndex = products.findIndex(p => p.name === product.name);
            if (productIndex !== -1) {
              const productId = productIndex + 1;
              window.location.href = `description.html?id=${productId}`;
            }
          };
          suggestionsList.appendChild(listItem);
        });
      } else {
        suggestionsList.style.display = 'none';
      }
    } else {
      suggestionsList.style.display = 'none';
    }
  }

  // Подія вводу в поле пошуку
  searchInput.addEventListener('input', searchProducts);

  // Enter для переходу
  searchInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      const query = searchInput.value.trim().toLowerCase();
      const productIndex = products.findIndex(product =>
        product.name.toLowerCase() === query
      );

      if (productIndex !== -1) {
        const productId = productIndex + 1;
        searchInput.value = '';
        suggestionsList.style.display = 'none';
        window.location.href = `description.html?id=${productId}`;
      } else {
        alert('Товар не знайдено');
      }
    }
  });

  // 🛒 Лічильник кошика
  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
  }

  updateCartCount();

  // ⏳ Прелоадер
  if (preloader) {
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }

  // Анімація переходу
  const links = document.querySelectorAll(
    'a[href*="description.html"], a[href="cart.html"], a[href="registration.html#register"]'
  );

  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      preloader.style.display = 'flex';
      setTimeout(() => {
        window.location.href = link.getAttribute('href');
      }, 800);
    });
  });
});



document.addEventListener('DOMContentLoaded', () => {
  const languageMenu = document.getElementById('languageMenu');
  const selectedLanguage = document.getElementById('selectedLanguage');
  const languageDrop = document.getElementById('languageDrop');

  // Відкриваємо / закриваємо список при натисканні
  languageMenu.addEventListener('click', () => {
    languageMenu.classList.toggle('active');
    languageDrop.style.display = languageDrop.style.display === 'block' ? 'none' : 'block';
  });

  // Вибір мови
  languageDrop.addEventListener('click', (event) => {
    const selectedLang = event.target.getAttribute('data-lang');
    if (selectedLang) {
      // Оновлюємо текст на кнопці відповідно до абревіатури
      let langAbbr = '';
      if (selectedLang === 'EN') {
        langAbbr = 'EN'; // Англійська
      } else if (selectedLang === 'UA') {
        langAbbr = 'UA'; // Українська
      } else if (selectedLang === 'FR') {
        langAbbr = 'FR'; // Французька
      }

      selectedLanguage.textContent = langAbbr;
      languageDrop.style.display = 'none';
      languageMenu.classList.remove('active');
    }
  });
});
