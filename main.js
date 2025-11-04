document.addEventListener('DOMContentLoaded', function() {
  // --- DARK/LIGHT MODE С LOCAL STORAGE ---
  const themeToggle = document.getElementById('theme-toggle');
  
  // Загрузка сохраненной темы при загрузке страницы
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    if (themeToggle) themeToggle.textContent = 'Светлая тема';
  } else {
    if (themeToggle) themeToggle.textContent = 'Темная тема';
  }
  
  // Переключение темы с сохранением в Local Storage
  if (themeToggle) {
    themeToggle.onclick = function() {
      document.body.classList.toggle('dark-theme');
      
      if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = 'Светлая тема';
      } else {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = 'Темная тема';
      }
    };
  }

  // --- Форма контактов: улучшенная валидация ---
  const form = document.getElementById('contactForm');
  if (form) {
    form.onsubmit = function(e) {
      e.preventDefault();
      let error = "";
      const name = form.querySelector('#name').value.trim();
      const email = form.querySelector('#email').value.trim();
      const message = form.querySelector('#message').value.trim();
      
      if (!name) {
        error = "Пожалуйста, введите ваше имя";
      } else if (name.length < 2) {
        error = "Имя должно содержать минимум 2 символа";
      } else if (!email) {
        error = "Пожалуйста, введите email";
      } else if (!/^\S+@\S+\.\S+$/.test(email)) {
        error = "Некорректный формат Email";
      } else if (!message) {
        error = "Пожалуйста, введите сообщение";
      } else if (message.length < 10) {
        error = "Сообщение должно содержать минимум 10 символов";
      }
      
      if (error) {
        document.getElementById('error-message').textContent = error;
        document.getElementById('error-message').style.display = 'block';
      } else {
        document.getElementById('error-message').style.display = 'none';
        showNotification('Сообщение успешно отправлено!');
        form.reset();
      }
    };
  }

  // --- Кнопка смены фона ---
  const bgBtn = document.getElementById('bg-btn');
  const colors = ['#e3f2fd', '#ffe0b2', '#dcedc8', '#fff59d'];
  let idx = 0;
  if (bgBtn) {
    bgBtn.onclick = function() {
      document.body.style.background = colors[idx++ % colors.length];
      showNotification('Фон изменен!');
    };
  }

  // --- Popup "Subscribe" с валидацией ---
  const popupBtn = document.getElementById('open-popup');
  const popup = document.getElementById('popup');
  if (popupBtn && popup) {
    const modal = new bootstrap.Modal(popup);
    popupBtn.onclick = () => modal.show();
    
    // Валидация email в модальном окне
    const subscribeBtn = popup.querySelector('.btn-primary');
    if (subscribeBtn) {
      subscribeBtn.onclick = function() {
        const emailInput = popup.querySelector('input[type="email"]');
        if (emailInput) {
          const email = emailInput.value.trim();
          if (!email) {
            showNotification('Введите email адрес');
          } else if (!/^\S+@\S+\.\S+$/.test(email)) {
            showNotification('Некорректный формат email');
          } else {
            showNotification('Спасибо за подписку!');
            emailInput.value = '';
            modal.hide();
          }
        }
      };
    }
  }

  // --- Дата и время ---
  const dateBlock = document.getElementById('date-time');
  if (dateBlock) {
    function updateDateTime() {
      const now = new Date();
      dateBlock.textContent = now.toLocaleString('ru-RU', { 
        dateStyle: 'long', 
        timeStyle: 'short' 
      });
    }
    updateDateTime();
    setInterval(updateDateTime, 1000);
  }

  // --- SCROLL BAR ---
  window.addEventListener("scroll", function() {
    const scrollBar = document.getElementById("scroll-bar");
    if (scrollBar) {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var scrolled = window.scrollY;
      var percent = (scrolled / docH) * 100;
      scrollBar.style.width = percent + "%";
    }
  });

  // --- READ MORE для страницы "О нас" ---
  var readMoreBtn = document.getElementById("read-more");
  if (readMoreBtn) {
    readMoreBtn.onclick = () => {
      var more = document.getElementById("about-more");
      var dots = document.getElementById("dots");
      if (more && dots) {
        if (more.style.display === "none" || more.style.display === "") {
          more.style.display = "inline";
          readMoreBtn.textContent = "Скрыть";
          dots.style.display = "none";
        } else {
          more.style.display = "none";
          readMoreBtn.textContent = "Подробнее";
          dots.style.display = "inline";
        }
      }
    };
  }

  // --- Звук при клике на кнопку покупки ---
  document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.onclick = function() {
      const sound = document.getElementById('btn-sound');
      if (sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log('Audio play failed:', e));
      }
    };
  });
});


// --- Рейтинг звёздами ---
document.querySelectorAll('.product-rating').forEach(function(container) {
  const stars = container.querySelectorAll('.star');
  let selectedRating = 0;
  
  stars.forEach((star, index) => {
    star.addEventListener('click', function() {
      selectedRating = +star.dataset.value;
      stars.forEach((s, i) => {
        s.textContent = i < selectedRating ? '★' : '☆';
      });
      showNotification(`Спасибо за оценку: ${selectedRating} звезд!`);
    });
    
    star.addEventListener('mouseenter', function() {
      const hoverValue = +star.dataset.value;
      stars.forEach((s, i) => {
        s.textContent = i < hoverValue ? '★' : '☆';
      });
    });
  });
  
  container.addEventListener('mouseleave', function() {
    stars.forEach((s, i) => { 
      s.textContent = i < selectedRating ? '★' : '☆';
    });
  });
});

// --- Функция уведомлений ---
function showNotification(text) {
  let el = document.getElementById("notification");

  // если блока нет — создаём
  if (!el) {
    el = document.createElement("div");
    el.id = "notification";
    el.className = "notification";
    document.body.appendChild(el);
  }

  // меняем текст и показываем
  el.textContent = text;
  el.classList.add("show");

  // исчезает через 2.5 секунды
  setTimeout(() => el.classList.remove("show"), 2500);
}

// === добавляем событие на все кнопки "Купить" ===
document.addEventListener("DOMContentLoaded", () => {
  const buyButtons = document.querySelectorAll(".buy-btn");
  buyButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      showNotification("Товар добавлен в корзину!");
    });
  });
});