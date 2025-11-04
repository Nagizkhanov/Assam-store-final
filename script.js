$(document).ready(function() {
  console.log('jQuery is ready!');

  // ========== ПОИСК ПО ТОВАРАМ ==========
  $('#search-bar').on('keyup', function() {
    let value = $(this).val().toLowerCase();
    $('.product-card').each(function() {
      let text = ($(this).data('title') || '') + ' ' + 
                 $(this).find('h2,h5,.card-title').text() + ' ' + 
                 $(this).find('p').text();
      $(this).toggle(text.toLowerCase().indexOf(value) > -1);
    });
  });

  // ========== РЕЙТИНГ ЗВЕЗДАМИ ==========
  $('.product-rating .star').on('mouseenter', function() {
    let idx = $(this).data('value');
    $(this).parent().children().each(function(i, el){
      $(el).toggleClass('selected', i < idx);
    });
  }).on('mouseleave', function() {
    let parent = $(this).parent();
    let currentRating = parent.data('current-rating') || 0;
    parent.children().each(function(i, el){
      $(el).toggleClass('selected', i < currentRating);
    });
  }).on('click', function() {
    let idx = $(this).data('value');
    let parent = $(this).parent();
    parent.data('current-rating', idx);
    parent.children().each(function(i, el){
      $(el).toggleClass('selected', i < idx);
    });
    showNotification('Спасибо за вашу оценку: ' + idx + ' звезд!');
  });

  // ========== АНИМИРОВАННЫЙ СЧЕТЧИК ==========
  function animateCounter(id, end, speed) {
    var el = $("#" + id);
    var curr = 0;
    var step = Math.ceil(end / 50);
    var interval = setInterval(function() {
      curr += step;
      if (curr >= end) {
        curr = end;
        clearInterval(interval);
      }
      el.text(curr);
    }, speed);
  }

  // Запуск счетчика при прокрутке (только один раз)
  let isCounterRun = false;
  $(window).on("scroll", function(){
    if (!isCounterRun && $("#userCount").length && $("#userCount").is(":visible")) {
      animateCounter("userCount", 1000, 15);
      isCounterRun = true;
    }
  });

  // ========== ПРОГРЕСС БАР ПРОКРУТКИ ==========
  $(window).on('scroll', function() {
    var winH = $(window).height();
    var docH = $(document).height();
    var scrolled = $(window).scrollTop();
    var width = (scrolled / (docH - winH)) * 100;
    $('#scroll-bar').css('width', width + '%');
  });

  // ========== БЫСТРЫЙ ПРОСМОТР ТОВАРА ==========
  $('.info-btn').on('click', function() {
    const card = $(this).closest('.product-card');
    const title = card.find('h2').text() || 'Товар';
    const desc = card.find('p').first().text() || 'Описание отсутствует';
    
    $('#quickView .modal-title').text(title);
    $('#quickViewDesc').text(desc);
  });
});