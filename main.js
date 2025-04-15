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

function searchProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const suggestionsList = document.getElementById('suggestions');
  suggestionsList.innerHTML = ''; // Очищаємо список перед кожним новим запитом

  if (query.length > 0) {
    const filteredProducts = products.filter(product => product.name.toLowerCase().includes(query));
    
    if (filteredProducts.length > 0) {
      suggestionsList.style.display = 'block'; // Показуємо список підказок
      filteredProducts.forEach(product => {
        const listItem = document.createElement('li');
        listItem.textContent = product.name;
        listItem.onclick = () => {
          document.getElementById('searchInput').value = product.name; // Заповнюємо поле пошуку
          suggestionsList.style.display = 'none'; // Сховуємо підказки після вибору
        };
        suggestionsList.appendChild(listItem);
      });
    } else {
      suggestionsList.style.display = 'none'; // Якщо нічого не знайдено, ховаємо список підказок
    }
  } else {
    suggestionsList.style.display = 'none'; // Ховаємо список підказок, якщо поле порожнє
  }
}


// Отримуємо елемент пошукового поля
const searchInput = document.getElementById('searchInput');

// Додаємо обробник події для натискання клавіші Enter
searchInput.addEventListener('keydown', function(event) {
    // Перевіряємо, чи була натиснута клавіша Enter
    if (event.key === 'Enter') {
        // Отримуємо значення пошукового запиту
        const query = searchInput.value.trim();

        // Якщо запит не порожній, переходимо на сторінку з описом товару
        if (query) {
            // Тут можна додати логіку для формування URL на основі запиту
            // Наприклад, передати запит як параметр у URL
            window.location.href = `/description.html?search=${encodeURIComponent(query)}`;
        }
    }
});
function searchProducts() {
  const query = searchInput.value.toLowerCase();
  const suggestionsList = document.getElementById('suggestions');
  suggestionsList.innerHTML = ''; // Очищаємо список перед кожним новим запитом

  if (query.length > 0) {
    const filteredProducts = products.filter(product => product.name.toLowerCase().includes(query));
    
    if (filteredProducts.length > 0) {
      suggestionsList.style.display = 'block'; // Показуємо список підказок
      filteredProducts.forEach(product => {
        const listItem = document.createElement('li');
        listItem.textContent = product.name;
        listItem.onclick = () => {
          searchInput.value = product.name; // Заповнюємо поле пошуку
          suggestionsList.style.display = 'none'; // Сховуємо підказки після вибору
        };
        suggestionsList.appendChild(listItem);
      });
    } else {
      suggestionsList.style.display = 'none'; // Якщо нічого не знайдено, ховаємо список підказок
    }
  } else {
    suggestionsList.style.display = 'none'; // Ховаємо список підказок, якщо поле порожнє
  }
}
document.addEventListener('DOMContentLoaded', () => {
  const cartCountElement = document.getElementById('cart-count');

  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
  }

  updateCartCount();
});


document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');

  // Сховати прелоадер після завантаження
  if (preloader) {
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500); // можна збільшити до 1000
  }

  // Додаємо анімацію при переході на сторінки товару / кошика / реєстрації
  const links = document.querySelectorAll('a[href*="description.html"], a[href="cart.html"], a[href="registration.html#register"]');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      preloader.style.display = 'flex';
      setTimeout(() => {
        window.location.href = link.getAttribute('href');
      }, 800); // затримка перед переходом
    });
  });
});


