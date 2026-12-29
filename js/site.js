// RODAR — menu, FAQ i formularz kontaktowy. Bez zewnętrznych bibliotek.
(function () {
  'use strict';

  // ── Menu mobilne ────────────────────────────────────────────
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    var setMenu = function (open) {
      links.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function () {
      setMenu(!links.classList.contains('open'));
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  // ── FAQ (jedno pytanie otwarte naraz) ───────────────────────
  var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  items.forEach(function (item) {
    var q = item.querySelector('.faq-item-q');
    q.addEventListener('click', function () {
      var willOpen = !item.classList.contains('open');
      items.forEach(function (other) {
        var isThis = other === item && willOpen;
        other.classList.toggle('open', isThis);
        other.querySelector('.faq-item-q').setAttribute('aria-expanded', isThis ? 'true' : 'false');
      });
    });
  });
  // Link do pytania od razu rozwija odpowiedź
  Array.prototype.forEach.call(document.querySelectorAll('a[href^="#faq-q-"]'), function (link) {
    link.addEventListener('click', function () {
      var target = document.getElementById(link.getAttribute('href').slice(1));
      if (target && target.getAttribute('aria-expanded') !== 'true') target.click();
    });
  });

  // ── Przycisk „na górę”: widoczny, gdy nagłówek strony zniknie z ekranu ──
  var toTop = document.querySelector('.to-top');
  var hero = document.querySelector('.hero');
  if (toTop && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      toTop.classList.toggle('visible', !entries[entries.length - 1].isIntersecting);
    }).observe(hero);
  }

  // ── Godziny otwarcia: wyróżnij dzisiejszy dzień (czas polski) ──
  var DAYS = { Sun: '0', Mon: '1', Tue: '2', Wed: '3', Thu: '4', Fri: '5', Sat: '6' };
  var today;
  try {
    today = DAYS[new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Europe/Warsaw' }).format(new Date())];
  } catch (err) {
    today = String(new Date().getDay());
  }
  Array.prototype.forEach.call(document.querySelectorAll('.hours tr[data-days]'), function (row) {
    if (row.getAttribute('data-days').split(' ').indexOf(today) !== -1) row.classList.add('is-today');
  });

  // ── Formularz kontaktowy ────────────────────────────────────
  // Jeśli formularz ma atrybut data-endpoint (adres usługi przyjmującej
  // zgłoszenia), wiadomość jest wysyłana w tle. Bez niego otwiera się
  // program pocztowy odwiedzającego z gotową wiadomością.
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var EMAIL = 'rodar@rodar.com.pl';

  function say(msg, isError) {
    status.textContent = msg;
    status.hidden = false;
    status.classList.toggle('error', !!isError);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.website && form.website.value) return; // pułapka na boty
    if (!form.checkValidity()) { form.reportValidity(); return; }

    var data = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      topic: form.topic.value,
      message: form.message.value.trim()
    };
    var endpoint = form.getAttribute('data-endpoint');

    if (endpoint) {
      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      say('Wysyłamy…');
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        say('Dziękujemy za wiadomość. Oddzwonimy w godzinach otwarcia.');
      }).catch(function () {
        say('Nie udało się wysłać wiadomości. Prosimy o telefon pod numer +48 602 190 366 lub e-mail na adres ' + EMAIL + '.', true);
      }).then(function () { button.disabled = false; });
      return;
    }

    var body = [
      'Imię i nazwisko: ' + data.name,
      'Telefon: ' + data.phone,
      'E-mail: ' + (data.email || '—'),
      'Temat: ' + data.topic,
      '',
      data.message
    ].join('\n');
    window.location.href = 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent('Zapytanie ze strony: ' + data.topic) +
      '&body=' + encodeURIComponent(body);
    say('Gotowa wiadomość powinna otworzyć się w programie pocztowym, wystarczy kliknąć „Wyślij”. Jeśli nic się nie otworzyło, prosimy o e-mail na adres ' + EMAIL + ' lub telefon pod numer +48 602 190 366.');
  });
})();
