/* ══════════════════════════════════════
   script.js — Bootstrap + jQuery + ScrollReveal
══════════════════════════════════════ */

$(document).ready(function () {

  /* ── Bootstrap: Initialize Tooltips ── */
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
    new bootstrap.Tooltip(el);
  });

  /* ── Bootstrap: Initialize Popovers ── */
  document.querySelectorAll('[data-bs-toggle="popover"]').forEach(function (el) {
    new bootstrap.Popover(el, { html: true });
  });

  /* ── jQuery: Click → open modal dynamically ── */
  $('#jqModalBtn').on('click', function () {
    var modal = new bootstrap.Modal(document.getElementById('jqModal'));
    modal.show();
    $(this)
      .html("<i class='bx bx-check me-1'></i>Opened!")
      .css('background', '#28a745');
    setTimeout(function () {
      $('#jqModalBtn')
        .html("<i class='bx bx-magic-wand me-1'></i>jQuery Demo")
        .css('background', 'var(--cyan)');
    }, 2000);
  });

  /* ── jQuery: Hover on portfolio boxes ── */
  $('.portfolio-box').hover(
    function () { $(this).find('.portfolio-layer h4').css('letter-spacing', '3px'); },
    function () { $(this).find('.portfolio-layer h4').css('letter-spacing', 'normal'); }
  );

  /* ── jQuery: Services box hover glow ── */
  $('.services-box').hover(
    function () { $(this).css('box-shadow', '0 0 3rem rgba(76,205,214,0.25)'); },
    function () { $(this).css('box-shadow', ''); }
  );

  /* ── jQuery: Scroll → navbar active link + back-to-top button ── */
  $(window).on('scroll', function () {
    /* Back to top visibility */
    if ($(this).scrollTop() > 400) {
      $('#backToTop').addClass('show');
    } else {
      $('#backToTop').removeClass('show');
    }

    /* Navbar shrink */
    if ($(this).scrollTop() > 80) {
      $('#mainNav').css('padding', '1rem 9%');
    } else {
      $('#mainNav').css('padding', '1.8rem 9%');
    }

    /* Active nav link highlight */
    var current = '';
    $('section[id]').each(function () {
      if ($(window).scrollTop() >= $(this).offset().top - 130) {
        current = $(this).attr('id');
      }
    });
    $('.navbar-custom .nav-link').removeClass('active');
    $('.navbar-custom .nav-link[href="#' + current + '"]').addClass('active');
  });

  /* ── jQuery: Back to top smooth scroll ── */
  $('#backToTop').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });

  /* ── jQuery: Alert banner dismiss ── */
  $('#alertClose').on('click', function () {
    $(this).closest('.alert-banner').parent().fadeOut(300);
  });

  /* ── jQuery: Gallery thumbnail click → go to carousel slide ── */
  $('#gallery .thumb-img').on('click', function () {
    var idx = $(this).data('index');
    var carouselEl = document.getElementById('galleryCarousel');
    var carousel = bootstrap.Carousel.getInstance(carouselEl)
                   || new bootstrap.Carousel(carouselEl);
    carousel.to(idx);
    $('html, body').animate({ scrollTop: $('#gallery').offset().top - 100 }, 400);
  });

  /* ── jQuery: Contact form validation & submit ── */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    var valid = true;

    function validateField(inputId, errId, checkFn) {
      var el = document.getElementById(inputId);
      var err = document.getElementById(errId);
      if (checkFn(el.value)) {
        el.classList.add('is-valid');
        el.classList.remove('is-invalid');
        err.style.display = 'none';
      } else {
        el.classList.add('is-invalid');
        el.classList.remove('is-valid');
        err.style.display = 'block';
        valid = false;
      }
    }

    validateField('nameInput',    'nameErr',    function (v) { return v.trim().length >= 2; });
    validateField('emailInput',   'emailErr',   function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); });
    validateField('subjectInput', 'subjectErr', function (v) { return v.trim().length >= 2; });
    validateField('msgInput',     'msgErr',     function (v) { return v.trim().length >= 10; });

    if (valid) {
      /* jQuery: fadeIn success alert */
      $('#successAlert').fadeIn(400);
      document.getElementById('contactForm').reset();
      document.querySelectorAll('.is-valid').forEach(function (el) {
        el.classList.remove('is-valid');
      });
      setTimeout(function () {
        $('#successAlert').fadeOut(400);
      }, 5000);
    }
  });

  /* ── jQuery: Clear form button ── */
  $('#clearBtn').on('click', function () {
    document.getElementById('contactForm').reset();
    document.querySelectorAll('.is-valid, .is-invalid').forEach(function (el) {
      el.classList.remove('is-valid', 'is-invalid');
    });
    document.querySelectorAll('.invalid-msg').forEach(function (el) {
      el.style.display = 'none';
    });
    $('#successAlert').hide();
    $(this).html("<i class='bx bx-check me-2'></i>Cleared!");
    setTimeout(function () {
      $('#clearBtn').html("<i class='bx bx-x me-2'></i>Clear");
    }, 1500);
  });

  /* ── ScrollReveal (matches your original script.js) ── */
  ScrollReveal({
    reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
  });
  ScrollReveal().reveal('.home-content, .heading',                              { origin: 'top' });
  ScrollReveal().reveal('.home-img, .services-box, .portfolio-box, #contactForm', { origin: 'bottom' });
  ScrollReveal().reveal('.home-content h1, .about-img',                         { origin: 'left' });
  ScrollReveal().reveal('.home-content p, .about-content',                      { origin: 'right' });

});