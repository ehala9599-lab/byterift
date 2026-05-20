document.addEventListener('DOMContentLoaded', function() {
    // Главные вкладки
    const mainTabs = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.tab-content');

    function activateMainTab(tabId) {
        tabContents.forEach(content => {
            content.classList.remove('active');
        });
        const activeContent = document.getElementById(tabId);
        if (activeContent) {
            activeContent.classList.add('active');
        }
        mainTabs.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-tab') === tabId) {
                btn.classList.add('active');
            }
        });
    }

    mainTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-tab');
            if (targetId) activateMainTab(targetId);
        });
    });

    // Активируем ГЛАВНУЮ (tab-home) при запуске
    activateMainTab('tab-home');

    // Подвкладки внутри "Наша команда"
    const subTabs = document.querySelectorAll('.sub-tab');
    const subContents = document.querySelectorAll('.sub-content');

    function activateSubTab(subId) {
        subContents.forEach(content => {
            content.classList.remove('active');
        });
        const targetSub = document.getElementById(subId);
        if (targetSub) targetSub.classList.add('active');
        
        subTabs.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-sub') === subId) {
                btn.classList.add('active');
            }
        });
    }

    subTabs.forEach(sub => {
        sub.addEventListener('click', () => {
            const subTarget = sub.getAttribute('data-sub');
            if (subTarget) activateSubTab(subTarget);
        });
    });

    // Активируем первую подвкладку если нет активной
    if (!document.querySelector('.sub-content.active')) {
        activateSubTab('sub-ddos');
    }

    // Эффект печатной машинки для названия
    const logo = document.querySelector('.logo h1');
    if (logo && !logo.hasAttribute('data-animated')) {
        logo.setAttribute('data-animated', 'true');
        const originalText = logo.innerText;
        logo.innerText = '';
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                logo.innerText += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 80);
            }
        }
        typeWriter();
    }

    // БОЛЕЕ ВИДИМЫЕ ЧАСТИЦЫ - больше, ярче, крупнее
    function createParticles() {
        const particlesContainer = document.querySelector('.particles');
        if (!particlesContainer) return;
        
        // Очищаем старые частицы
        particlesContainer.innerHTML = '';
        
        // Создаём 120 частиц (было 50)
        for (let i = 0; i < 120; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 6 + 3; // 3-9px (было 2-6px)
            particle.style.position = 'absolute';
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            // Яркие цвета: красный, оранжевый, белый, золотой
            const colors = [
                `rgba(255, ${Math.floor(Math.random() * 80 + 50)}, 50, ${Math.random() * 0.6 + 0.4})`,
                `rgba(255, ${Math.floor(Math.random() * 100 + 100)}, 50, ${Math.random() * 0.5 + 0.3})`,
                `rgba(255, 50, 50, ${Math.random() * 0.7 + 0.3})`,
                `rgba(255, 200, 50, ${Math.random() * 0.5 + 0.3})`
            ];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animation = `float ${Math.random() * 15 + 12}s linear infinite`;
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.pointerEvents = 'none';
            particle.style.boxShadow = '0 0 8px rgba(255,50,50,0.5)';
            particlesContainer.appendChild(particle);
        }
    }
    createParticles();
    
    // Обновляем частицы каждые 30 секунд для динамики
    setInterval(createParticles, 30000);
});