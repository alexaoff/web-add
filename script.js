// ================================================================
// 1. АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ
// ================================================================

// Наблюдатель за появлением элементов
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15, // Элемент появится, когда 15% его видно
});

// Следим за карточками залов, элементами галереи, карточками преимуществ
document.querySelectorAll('.hall-card, .gallery-item, .feature-card, .stat-item, .stat-item-bar, .about-text-block, .about-image-block').forEach(el => {
    el.classList.add('hidden');
    observer.observe(el);
});

// ================================================================
// 2. СЧЁТЧИКИ ДЛЯ СТАТИСТИКИ (НА СТРАНИЦЕ "О НАС")
// ================================================================

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number-bar');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent); // 3, 100, 5, 24
        const duration = 2000; // 2 секунды на анимацию
        const stepTime = 20; // обновление каждые 20 мс
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;
        
        // Если уже есть плюс, убираем его для счёта
        const hasPlus = target.toString().includes('+');
        const cleanTarget = parseInt(target.toString().replace('+', ''));
        
        // Определяем, что показывать после цифры
        let suffix = '';
        if (counter.textContent.includes('+')) suffix = '+';
        if (counter.textContent.includes('%')) suffix = '%';
        
        const interval = setInterval(() => {
            current += increment;
            if (current >= cleanTarget) {
                current = cleanTarget;
                clearInterval(interval);
            }
            // Показываем целое число + суффикс
            counter.textContent = Math.floor(current) + suffix;
        }, stepTime);
    });
}

// Запускаем счётчики, когда они появляются на экране
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target); // Анимация только 1 раз
        }
    });
}, { threshold: 0.3 });

// Находим контейнер со статистикой
const statsContainer = document.querySelector('.stats-bar-content');
if (statsContainer) {
    statsObserver.observe(statsContainer);
}

// ================================================================
// 3. ЗАПУСК СЧЁТЧИКОВ СРАЗУ, ЕСЛИ ОНИ УЖЕ ВИДНЫ (ПРИ ЗАГРУЗКЕ)
// ================================================================

// Проверяем, видна ли статистика сразу при загрузке
window.addEventListener('load', function() {
    const statsContainer = document.querySelector('.stats-bar-content');
    if (statsContainer) {
        const rect = statsContainer.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        if (isVisible) {
            animateCounters();
        }
    }
});
