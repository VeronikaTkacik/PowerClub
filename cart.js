document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('cart-container');
  const cartCountElement = document.getElementById('cart-count'); // Елемент для відображення кількості товарів

  // Оновлена функція для рендерингу кошика
  function renderCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    container.innerHTML = '';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.alignItems = 'center';
    container.style.justifyContent = 'center';
    container.style.minHeight = '70vh';

    if (cart.length === 0) {
      container.innerHTML = `
        <p style="font-size: 22px; color: #333;">Ваш кошик порожній 🛒</p>
      `;
      updateCartCount(); // Оновлюємо кількість товарів
      return;
    }

    let total = 0;

    cart.forEach((item, index) => {
      const priceValue = parseFloat(item.price.replace(',', '.'));
      total += priceValue * item.quantity;

      const itemElement = document.createElement('div');
      itemElement.className = 'cart-item';
      itemElement.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p>${item.price}</p>
          <input type="number" value="${item.quantity}" min="1" class="quantity" data-index="${index}" />
        </div>
        <button class="remove-btn" data-index="${index}">Видалити</button>
      `;
      container.appendChild(itemElement);
    });

    const totalBlock = document.createElement('div');
    totalBlock.className = 'cart-total';
    totalBlock.innerHTML = `
      <h2>Загальна сума: <span id="total-price">${total.toFixed(2)} грн</span></h2>
      <button class="checkout-btn">Оформити замовлення</button>
    `;
    container.appendChild(totalBlock);

    // Обробник кнопок видалення
    document.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        const index = e.target.dataset.index;
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart(); // Перерисовуємо кошик
      });
    });

    // Обробник зміни кількості товару
    document.querySelectorAll('.quantity').forEach(input => {
      input.addEventListener('change', e => {
        const index = e.target.dataset.index;
        cart[index].quantity = parseInt(e.target.value);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart(); // Перерисовуємо кошик
      });
    });

    updateCartCount(); // Оновлюємо кількість товарів
  }

  // Функція для оновлення кількості товарів у кошику
  function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0); // Підрахунок загальної кількості товарів
    cartCountElement.textContent = totalItems; // Оновлення ярлика
  }

  renderCart(); // Викликаємо функцію для рендерингу кошика

  // Зберігання кошика у localStorage (для прикладу)

  localStorage.setItem('cart', JSON.stringify(cart)); // Зберігаємо кошик у localStorage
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







