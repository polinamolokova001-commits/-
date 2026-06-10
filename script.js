const themeButton = document.getElementById('themeButton');
const moreButton = document.getElementById('moreButton');
const moreText = document.getElementById('moreText');
const skillsList = document.getElementById('skillsList');
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('nameInput');
const formResult = document.getElementById('formResult');

themeButton.addEventListener('click', function () {
    document.body.classList.toggle('dark-theme');
});

moreButton.addEventListener('click', function () {
    moreText.classList.toggle('hidden');

    if (moreText.classList.contains('hidden')) {
        moreButton.textContent = 'Показать больше';
    } else {
        moreButton.textContent = 'Скрыть';
    }
});

skillsList.addEventListener('click', function (event) {
    if (event.target.tagName === 'LI') {
        event.target.classList.toggle('active-skill');
    }
});

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const userName = nameInput.value.trim();

    if (userName === '') {
        formResult.textContent = 'Сначала введите имя.';
    } else {
        formResult.textContent = userName + ', спасибо! Это пример работы формы на JavaScript.';
        nameInput.value = '';
    }
});
