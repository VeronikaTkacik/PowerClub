const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

const products = [
  {
    id: '1',
    name: 'Serious Mass - Optimum Nutrition',
    description: "Serious Mass це якісний гейнер для побудови м'язової маси, її обсягу і сили. Кожна порція Serious Mass містить 1260 калорій, 250 г комплексних вуглеводів, 50 г якісних білків - сироватковий протеїновий концентрат, казеїнат кальцію і яєчний альбумін. Продукт також збагачений глютаміном, креатином, інозитол і комплексом 25 вітамінів і мінералів.",
    price: '1989,00 грн/кг',
    image: 'ser.webp'
  },
  {
    id: '2',
    name: 'Протеїн Yum Yum - BeastPink',
    description: "Протеїн Yum Yum - це унікальний сироватковий концентрат, розроблений спеціально для всіх активних жінок. Окрім чудового смаку, ви оціните, що він збагачений необхідними вітамінами та мінералами. Завдяки високому вмісту білка, сприяє росту та підтримці м'язової маси, що неодмінно оцінять жінки, які працюють над собою.",
    price: '1299,00 грн/кг',
    image: 'yum_yum_white_chocolate_coconut_1000_g_beastpink_wb.webp'
  },
  {
    id: '3',
    name: 'Протеїновий батончик Glow Bar- BeastPink',
    description: 'Смачний протеїн з додаванням білка.',
    price: '69,00 грн',
    image: '_oko.webp'
  },
];

const product = products.find(p => p.id === productId);

if (product) {
  const [titleOrange, titleBlack] = product.name.split(' - ');
  const descriptionParts = product.description.split(' ');
  const firstTwoWords = descriptionParts.slice(0, 2).join(' ');
  const remainingDescription = descriptionParts.slice(2).join(' ');

  document.getElementById('product-details').innerHTML = `
    <div class="image-card">
        <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="product-info">
      <h3>
        <span class="orange-title">${titleOrange}</span>
        <span class="black-title"> - ${titleBlack}</span>
      </h3>
      <p class="product-description">
        <span class="orange-word">${firstTwoWords}</span> ${remainingDescription}
      </p>
      <p class="manufacturer">Виробництво: EU</p>
      <p class="availability">В наявності</p>
      <div class="price-info">
        <p class="price-main">${product.price.split('/')[0]}</p>
        <p class="price-per-kg">${product.price.includes('/кг') ? product.price : ''}</p>
        <p class="delivery">Доставка: Від 89,00 грн</p>
        <p class="free-shipping">БЕЗКОШТОВНА доставка замовлень від 2250,00 грн</p>
      </div>
      <button class="buy-btn">ДОДАТИ В КОШИК</button>
    </div>
  `;

  document.querySelector(".buy-btn").addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ ...product, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.href = 'cart.html';
  });
} else {
  document.getElementById('product-details').innerHTML = '<p>Товар не знайдено</p>';
}











