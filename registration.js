const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
})

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
})


window.addEventListener('DOMContentLoaded', () => {
  if (window.location.hash === '#register') {
    document.querySelector('.container').classList.add('active'); // якщо це перемикає на форму реєстрації
  }
});
