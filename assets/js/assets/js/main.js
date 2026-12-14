/* David Wasfy — portfolio v2. No dependencies. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Reveal on scroll: fade-up blocks plus the masked headline lines */
  var animated = Array.prototype.slice.call(
    document.querySelectorAll('.reveal, .display, .contact-title')
  );

  if (!('IntersectionObserver' in window) || reduceMotion) {
    animated.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    animated.forEach(function (el) { observer.observe(el); });
  }

  /* Active section in the rail */
  var links = Array.prototype.slice.call(document.querySelectorAll('.rail-nav a[href^="#"]'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-40% 0px -52% 0px', threshold: 0 });
    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* Mobile menu */
  var toggle = document.getElementById('railToggle');
  var nav = document.getElementById('railNav');

  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  /* Contact form: hand the message to WhatsApp */
  var form = document.getElementById('contactForm');

  if (form) {
    var waNumber = form.getAttribute('data-wa') || '201280033574';
    var status = document.getElementById('cf-status');
    var fields = {
      name: { input: document.getElementById('cf-name'), error: document.getElementById('cf-name-error') },
      email: { input: document.getElementById('cf-email'), error: document.getElementById('cf-email-error') },
      message: { input: document.getElementById('cf-message'), error: document.getElementById('cf-message-error') }
    };

    var setFieldError = function (field, on) {
      var wrap = field.input.closest('.field');
      if (on) {
        if (wrap) wrap.classList.add('has-error');
        field.input.setAttribute('aria-invalid', 'true');
        field.error.hidden = false;
      } else {
        if (wrap) wrap.classList.remove('has-error');
        field.input.removeAttribute('aria-invalid');
        field.error.hidden = true;
      }
    };

    var looksLikeEmail = function (value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    };

    /* Name, optional email, blank line, then the message. WhatsApp receives it
       as plain text, newlines included. */
    var composeText = function (name, email, message) {
      var lines = ['Name: ' + name];
      if (email) lines.push('Email: ' + email);
      lines.push('', message);
      return lines.join('\n');
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = fields.name.input.value.trim();
      var email = fields.email.input.value.trim();
      var message = fields.message.input.value.trim();
      var firstInvalid = null;

      setFieldError(fields.name, !name);
      if (!name) firstInvalid = fields.name.input;

      var emailInvalid = email !== '' && !looksLikeEmail(email);
      setFieldError(fields.email, emailInvalid);
      if (emailInvalid && !firstInvalid) firstInvalid = fields.email.input;

      setFieldError(fields.message, !message);
      if (!message && !firstInvalid) firstInvalid = fields.message.input;

      if (status) {
        status.classList.remove('is-ok', 'is-error');
        status.textContent = '';
      }

      if (firstInvalid) {
        if (status) {
          status.textContent = 'Check the highlighted fields.';
          status.classList.add('is-error');
        }
        firstInvalid.focus();
        return;
      }

      var url = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(composeText(name, email, message));
      var opened = window.open(url, '_blank');

      if (opened) {
        opened.opener = null;
      } else {
        window.location.href = url;
      }

      if (status) {
        status.textContent = 'WhatsApp opened with your message ready to send.';
        status.classList.add('is-ok');
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
