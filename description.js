const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

const products = [
  {
    id: '1',
    name: 'Serious Mass - Optimum Nutrition',
    description: 'Serious Mass — це якісний гейнер для побудови м’язової маси...',
    price: '1989,00 грн/кг',
    image: 'ser.webp'
  },
  {
    id: '2',
    name: 'Протеїн Yum Yum - BeastPink',
    description: "Serious Mass це якісний гейнер для побудови м'язової маси, її обсягу і сили. Кожна порція Serious Mass містить 1260 калорій, 250 г комплексних вуглеводів, 50 г якісних білків - сироватковий протеїновий концентрат, казеїнат кальцію і яєчний альбумін. Продукт також збагачений глютаміном, креатином, інозитол і комплексом 25 вітамінів і мінералів.",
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

const product = products.find(p => p.id === productId);  // Використовуйте тільки один раз!

if (product) {
  const [titleOrange, titleBlack] = product.name.split(' - ');

  // Поділ опису на перші два слова та решту тексту
  const descriptionParts = product.description.split(' ');
  const firstTwoWords = descriptionParts.slice(0, 2).join(' '); // Перші два слова
  const remainingDescription = descriptionParts.slice(2).join(' '); // Решта опису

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
      <p class="price">${product.price}</p>
      <button class="buy-btn">ДОДАТИ В КОШИК</button>
    </div>
  `;
} else {
  document.getElementById('product-details').innerHTML = '<p>Товар не знайдено</p>';
}







