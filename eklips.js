// Переключение темы
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');
const themeText = themeToggle.querySelector('.theme-toggle__text');

// Проверяем сохраненную тему
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeIcon.className = 'fas fa-sun';
    themeText.textContent = 'Светлая тема';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    
    if (document.body.classList.contains('dark-theme')) {
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Светлая тема';
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.className = 'fas fa-moon';
        themeText.textContent = 'Темная тема';
        localStorage.setItem('theme', 'light');
    }
});

// Модальное окно для записи
const openModalBtns = document.querySelectorAll('#openModalBtn, #openModalBtnHero');
const modalOverlay = document.getElementById('modalOverlay');
const closeModalBtn = document.getElementById('closeModalBtn');
const bookingForm = document.getElementById('bookingForm');
const successNotification = document.getElementById('successNotification');
const closeNotificationBtn = document.getElementById('closeNotificationBtn');

// Открытие модального окна
openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modalOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
});

// Закрытие модального окна
closeModalBtn.addEventListener('click', () => {
    modalOverlay.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Закрытие при клике вне модального окна
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Закрытие по Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.style.display === 'flex') {
        modalOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Обработка формы
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // В реальном проекте здесь был бы AJAX-запрос к серверу
    console.log('Данные формы:', {
        name: document.getElementById('clientName').value,
        phone: document.getElementById('clientPhone').value,
        service: document.getElementById('service').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        master: document.getElementById('master').value,
        comment: document.getElementById('comment').value
    });
    
    // Закрываем модальное окно
    modalOverlay.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Показываем уведомление об успехе
    successNotification.style.display = 'flex';
    
    // Автоматически скрываем уведомление через 5 секунд
    setTimeout(() => {
        successNotification.style.display = 'none';
    }, 5000);
    
    // Сбрасываем форму
    bookingForm.reset();
});

// Закрытие уведомления
closeNotificationBtn.addEventListener('click', () => {
    successNotification.style.display = 'none';
});

// Устанавливаем минимальную дату (сегодня)
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

// Добавляем маску для телефона
const phoneInput = document.getElementById('clientPhone');
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        value = '+7 (' + value;
        
        if (value.length > 7) {
            value = value.slice(0, 7) + ') ' + value.slice(7);
        }
        if (value.length > 12) {
            value = value.slice(0, 12) + '-' + value.slice(12);
        }
        if (value.length > 15) {
            value = value.slice(0, 15) + '-' + value.slice(15);
        }
    }
    
    e.target.value = value;
});

// Плавная прокрутка для всех якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Для ссылки #top (в начало страницы)
        if (this.getAttribute('href') === '#top') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        }
        
        // Для других якорных ссылок
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Учитываем высоту фиксированного хедера
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
            
            window.scrollTo({
                top: targetPosition - headerHeight - 20,
                behavior: 'smooth'
            });
        }
    });
});

// Кнопка "Наверх"
const scrollToTopBtn = document.getElementById('scrollToTopBtn');

// Показываем/скрываем кнопку "Наверх" при прокрутке
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.style.display = 'none';
        scrollToTopBtn.classList.remove('show');
    }
});

// Функция для кнопки "Наверх"
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Функционал для кнопки "Показать все цены"
const showAllPricesBtn = document.getElementById('showAllPrices');
const priceTables = document.querySelector('.prices__tables');

if (showAllPricesBtn && priceTables) {
    // Сначала ограничиваем высоту блока с ценами
    priceTables.style.maxHeight = '600px';
    priceTables.style.overflowY = 'hidden';
    priceTables.style.transition = 'max-height 0.5s ease';
    
    let isExpanded = false;
    
    showAllPricesBtn.addEventListener('click', () => {
        if (!isExpanded) {
            priceTables.style.maxHeight = priceTables.scrollHeight + 'px';
            showAllPricesBtn.innerHTML = `
                <i class="fas fa-chevron-up"></i>
                Скрыть цены
                <i class="fas fa-chevron-up"></i>
            `;
            showAllPricesBtn.classList.add('btn--primary');
            showAllPricesBtn.classList.remove('btn--outline');
        } else {
            priceTables.style.maxHeight = '600px';
            showAllPricesBtn.innerHTML = `
                <i class="fas fa-chevron-down"></i>
                Показать все цены
                <i class="fas fa-chevron-down"></i>
            `;
            showAllPricesBtn.classList.remove('btn--primary');
            showAllPricesBtn.classList.add('btn--outline');
        }
        
        isExpanded = !isExpanded;
    });
}

// Обновляем опции в выпадающем списке услуг в модальном окне
const serviceSelect = document.getElementById('service');

// Расширяем список услуг
const services = [
    { value: 'haircut', text: 'Парикмахерские услуги' },
    { value: 'nails', text: 'Ногтевой сервис' },
    { value: 'cosmetology', text: 'Косметология' },
    { value: 'epilation', text: 'Эпиляция' },
    { value: 'makeup', text: 'Визаж' },
    { value: 'spa', text: 'SPA-процедуры' }
];

// Очищаем существующие опции (кроме первой)
while (serviceSelect.options.length > 1) {
    serviceSelect.remove(1);
}

// Добавляем все услуги
services.forEach(service => {
    const option = document.createElement('option');
    option.value = service.value;
    option.textContent = service.text;
    serviceSelect.appendChild(option);
});

// При выборе услуги можно добавить логику для фильтрации мастеров
serviceSelect.addEventListener('change', function() {
    const masterSelect = document.getElementById('master');
    
    // В реальном проекте здесь была бы логика фильтрации мастеров по услуге
    console.log(`Выбрана услуга: ${this.value}`);
});
// Reviews functionality
const reviewForm = document.getElementById('reviewForm');
const reviewsGrid = document.getElementById('reviewsGrid');

// Create review notification
const reviewNotification = document.createElement('div');
reviewNotification.className = 'review-notification';
reviewNotification.innerHTML = `
    <i class="fas fa-check-circle review-notification__icon"></i>
    <div class="review-notification__content">
        <h4>Спасибо за отзыв!</h4>
        <p>Ваш отзыв успешно отправлен и будет опубликован после проверки.</p>
    </div>
    <button class="review-notification__close">
        <i class="fas fa-times"></i>
    </button>
`;
document.body.appendChild(reviewNotification);

// Handle review form submission
reviewForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('reviewName').value;
    const service = document.getElementById('reviewService').value;
    const rating = document.querySelector('input[name="rating"]:checked');
    const text = document.getElementById('reviewText').value;
    
    if (!rating) {
        alert('Пожалуйста, поставьте оценку');
        return;
    }
    
    // Create new review card
    const reviewCard = document.createElement('div');
    reviewCard.className = 'review-card';
    
    // Generate stars HTML
    const starsCount = parseInt(rating.value);
    let starsHTML = '';
    for (let i = 0; i < 5; i++) {
        if (i < starsCount) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    
    // Get current date
    const now = new Date();
    const dateString = now.toLocaleDateString('ru-RU');
    
    // Service icon mapping
    const serviceIcons = {
        'Парикмахерские услуги': 'fas fa-cut',
        'Ногтевой сервис': 'fas fa-hand-sparkles',
        'Косметология': 'fas fa-spa',
        'Эпиляция': 'fas fa-feather-alt',
        'Визаж': 'fas fa-paint-brush',
        'SPA-процедуры': 'fas fa-hot-tub'
    };
    
    reviewCard.innerHTML = `
        <div class="review-card__header">
            <div class="review-card__avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="review-card__info">
                <h4 class="review-card__name">${name}</h4>
                <div class="review-card__rating">
                    ${starsHTML}
                    <span class="review-card__date">${dateString}</span>
                </div>
            </div>
        </div>
        <div class="review-card__content">
            <p>${text}</p>
        </div>
        <div class="review-card__service">
            <i class="${serviceIcons[service] || 'fas fa-star'}"></i> ${service}
        </div>
    `;
    
    // Add to the beginning of reviews grid
    reviewsGrid.insertBefore(reviewCard, reviewsGrid.firstChild);
    
    // Show notification
    reviewNotification.style.display = 'flex';
    
    // Auto-hide notification after 5 seconds
    setTimeout(() => {
        reviewNotification.style.display = 'none';
    }, 5000);
    
    // Reset form
    reviewForm.reset();
    
    // Reset stars
    document.querySelectorAll('input[name="rating"]').forEach(radio => {
        radio.checked = false;
    });
});

// Close notification
reviewNotification.querySelector('.review-notification__close').addEventListener('click', () => {
    reviewNotification.style.display = 'none';
});

// Make stars clickable
document.querySelectorAll('.rating-stars label').forEach(label => {
    label.addEventListener('click', function() {
        const starId = this.getAttribute('for');
        const starValue = document.getElementById(starId).value;
        
        // Update all labels
        document.querySelectorAll('.rating-stars label').forEach(l => {
            const lStarId = l.getAttribute('for');
            const lStarValue = document.getElementById(lStarId).value;
            
            if (lStarValue <= starValue) {
                l.innerHTML = '<i class="fas fa-star"></i>';
            } else {
                l.innerHTML = '<i class="far fa-star"></i>';
            }
        });
    });
});