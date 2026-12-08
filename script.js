(function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var form = document.getElementById('order-form');
  if (!form) return;
  var ok = document.getElementById('form-ok');
  var waSend = document.getElementById('wa-send');
  var SHOP_WA = '966500000000';

  function setError(name, msg) {
    var el = form.querySelector('[data-err="' + name + '"]');
    if (el) el.textContent = msg || '';
    var input = form.querySelector('[name="' + name + '"]');
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate() {
    var okAll = true;
    var name = form.name.value.trim();
    var phone = form.phone.value.replace(/[\s-]/g, '');
    var type = form.type.value;
    var when = form.when.value.trim();

    if (name.length < 2) { setError('name', 'اكتب اسمك عشان نعرف نناديك'); okAll = false; } else setError('name', '');
    if (!/^(?:\+?966|0)?5\d{8}$/.test(phone)) { setError('phone', 'رقم جوال سعودي: 05XXXXXXXX'); okAll = false; } else setError('phone', '');
    if (!type) { setError('type', 'اختر نوع الطلب'); okAll = false; } else setError('type', '');
    if (when.length < 2) { setError('when', 'اكتب وقت الاستلام المطلوب'); okAll = false; } else setError('when', '');
    return okAll;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      var firstErr = form.querySelector('[aria-invalid="true"]');
      if (firstErr) firstErr.focus();
      return;
    }
    var lines = [
      'طلب جديد من موقع مخبز العائلة',
      'الاسم: ' + form.name.value.trim(),
      'الجوال: ' + form.phone.value.trim(),
      'نوع الطلب: ' + form.type.value,
      'وقت الاستلام: ' + form.when.value.trim()
    ];
    if (form.details.value.trim()) lines.push('التفاصيل: ' + form.details.value.trim());

    var url = 'https://wa.me/' + SHOP_WA + '?text=' + encodeURIComponent(lines.join('\n'));
    waSend.href = url;
    ok.hidden = false;
    window.open(url, '_blank', 'noopener');
    ok.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });

  ['name', 'phone', 'type', 'when'].forEach(function (n) {
    var el = form.querySelector('[name="' + n + '"]');
    if (el) el.addEventListener('input', function () { setError(n, ''); });
  });
})();
